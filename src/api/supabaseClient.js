import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ─── Generic entity factory ───────────────────────────────────────────────────
// Wraps Supabase so the rest of the codebase keeps the same call pattern:
//   Entity.list(sort, limit)
//   Entity.filter(conditions, sort, limit)
//   Entity.create(data)
//   Entity.update(id, data)
//   Entity.delete(id)

function createEntity(tableName) {
  const parseSortField = (sortStr) => {
    if (!sortStr) return { column: 'created_at', ascending: false };
    const asc = !sortStr.startsWith('-');
    const column = sortStr.replace(/^-/, '');
    // Map base44 field names to Supabase column names
    const fieldMap = { created_date: 'created_at' };
    return { column: fieldMap[column] || column, ascending: asc };
  };

  return {
    async list(sort = '-created_date', limit = 200) {
      const { column, ascending } = parseSortField(sort);
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .order(column, { ascending })
        .limit(limit);
      if (error) throw error;
      return data || [];
    },

    async filter(conditions = {}, sort = '-created_date', limit = 200) {
      const { column, ascending } = parseSortField(sort);
      let query = supabase
        .from(tableName)
        .select('*')
        .order(column, { ascending })
        .limit(limit);

      for (const [key, value] of Object.entries(conditions)) {
        if (value !== undefined && value !== null && value !== '') {
          query = query.eq(key, value);
        }
      }

      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    },

    async create(payload) {
      const { data, error } = await supabase
        .from(tableName)
        .insert([payload])
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async update(id, payload) {
      const { data, error } = await supabase
        .from(tableName)
        .update(payload)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async delete(id) {
      const { error } = await supabase.from(tableName).delete().eq('id', id);
      if (error) throw error;
    },
  };
}

// ─── Entities ─────────────────────────────────────────────────────────────────
export const Vehicle = createEntity('vehicles');
export const Lead = createEntity('leads');

// ─── Storage helpers ──────────────────────────────────────────────────────────
export async function uploadFile(file) {
  const ext = file.name.split('.').pop();
  const path = `cars/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage.from('car-images').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;

  const { data } = supabase.storage.from('car-images').getPublicUrl(path);
  return { file_url: data.publicUrl };
}
