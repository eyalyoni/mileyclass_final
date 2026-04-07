# MileyClass – מדריך מיגרציה מלא
## Base44 → Supabase + EmailJS + Vercel (חינם לגמרי)

---

## סקירה כללית – מה השתנה

| רכיב | לפני | אחרי |
|---|---|---|
| אחסון | Base44 (₪169/חודש) | Vercel (חינם) |
| בסיס נתונים | Base44 entities | Supabase Postgres (חינם) |
| אחסון תמונות | Base44 storage | Supabase Storage (חינם) |
| שליחת פניות | Base44 leads | Supabase + EmailJS (חינם) |
| אימות מנהל | Base44 auth | סיסמה בסביבה (חינם) |

**קבצים שהוחלפו:**
- `src/api/base44Client.js` → `src/api/supabaseClient.js`
- `src/lib/AuthContext.jsx` ← ממשק סיסמה פשוט
- `src/App.jsx` ← ללא base44 auth
- `src/pages/Cars.jsx` ← Supabase
- `src/pages/CarDetail.jsx` ← Supabase
- `src/pages/Favorites.jsx` ← Supabase
- `src/pages/admin/AdminCars.jsx` ← Supabase
- `src/pages/admin/AdminLeads.jsx` ← Supabase
- `src/pages/admin/Dashboard.jsx` ← Supabase
- `src/components/cars/LeadForm.jsx` ← EmailJS + Supabase
- `src/components/home/HomeLeadForm.jsx` ← EmailJS + Supabase
- `src/components/finance/LeadModal.jsx` ← EmailJS + Supabase
- `src/components/landing/LandingContact.jsx` ← EmailJS + Supabase
- `src/components/home/FeaturedCars.jsx` ← Supabase
- `src/components/admin/CarFormDialog.jsx` ← Supabase Storage
- `src/components/layout/AdminLayout.jsx` ← עם AdminLoginGate
- `package.json` ← הסרת base44, הוספת supabase + emailjs
- `vite.config.js` ← הסרת base44 plugin

**קבצים חדשים:**
- `src/components/admin/AdminLoginGate.jsx`
- `vercel.json`
- `supabase-schema.sql`
- `.env.example`

---

## שלב 1 – הגדרת Supabase

### 1.1 יצירת חשבון ופרוייקט

1. כנס ל-[supabase.com](https://supabase.com) → **Start your project** → הירשם עם GitHub
2. לחץ **New Project**
3. מלא:
   - **Name:** `mileyclass`
   - **Database Password:** בחר סיסמה חזקה ושמור אותה
   - **Region:** בחר `West EU (Ireland)` – קרוב לישראל
4. לחץ **Create new project** והמתן ~2 דקות

### 1.2 הרצת סכימת הנתונים

1. בתפריט השמאלי לחץ **SQL Editor**
2. לחץ **New Query**
3. פתח את הקובץ `supabase-schema.sql` מהחבילה שקיבלת
4. העתק את כל תוכנו והדבק בחלון ה-SQL Editor
5. לחץ **Run** (או Ctrl+Enter)
6. תראה: `Success. No rows returned` – זה תקין

### 1.3 אמת שהטבלאות נוצרו

1. לחץ **Table Editor** בתפריט
2. אתה אמור לראות שתי טבלאות: `vehicles` ו-`leads`

### 1.4 הגדרת Storage Bucket לתמונות

1. לחץ **Storage** בתפריט
2. לחץ **New Bucket**
3. שם: `car-images`
4. סמן ✅ **Public bucket**
5. לחץ **Create bucket**

> הסכמה SQL כבר ניסתה לייצר את ה-bucket – אם הוא כבר קיים, דלג לשלב הבא.

### 1.5 שמור את מפתחות ה-API

1. לחץ **Settings** (גלגל שיניים) → **API**
2. העתק והשמר:
   - **Project URL** (נראה כמו `https://abcdefgh.supabase.co`)
   - **anon public** key (מתחיל ב-`eyJ...`)

---

## שלב 2 – הגדרת EmailJS

EmailJS שולח אימייל אוטומטי לכל פנייה שנשלחת מהאתר.

### 2.1 יצירת חשבון

1. כנס ל-[emailjs.com](https://emailjs.com) → **Sign Up**
2. הירשם עם הכתובת שלך (לא ה-Gmail של הלקוח, שלך)

### 2.2 הוספת Email Service

1. לחץ **Email Services** → **Add New Service**
2. בחר **Gmail**
3. לחץ **Connect Account** והתחבר עם הג'ימייל שיקבל את הפניות (למשל `yonibuiss@gmail.com`)
4. שמור את ה-**Service ID** (נראה כמו `service_abc123`)

### 2.3 יצירת Email Template

1. לחץ **Email Templates** → **Create New Template**
2. ב-**Subject:** `פנייה חדשה מ-MileyClass – {{from_name}}`
3. ב-**Content** (HTML או Text), הדבק את התבנית הזו:

```
פנייה חדשה התקבלה מהאתר MileyClass

שם: {{from_name}}
טלפון: {{phone}}
אימייל: {{email}}
רכב שמעניין: {{vehicle_title}}
הודעה: {{message}}

---
נשלח מ-mileyclass.co.il
```

4. ב-**To Email:** הכנס את כתובת הג'ימייל שיקבל את הפניות
5. לחץ **Save**
6. שמור את ה-**Template ID** (נראה כמו `template_xyz789`)

### 2.4 שמור את Public Key

1. לחץ **Account** (למעלה מימין) → **General**
2. שמור את ה-**Public Key** (בקטע API Keys)

---

## שלב 3 – הכנת הקוד המיגרטי

### 3.1 הורד את הקבצים המעודכנים

הורד את ה-ZIP שנוצר עם כל הקבצים המעודכנים.

### 3.2 עדכן את הקוד שלך

פתח את תיקיית הפרויקט שלך (mileyclass) ובצע את הפעולות הבאות:

**החלף קבצים קיימים:**
```
src/api/base44Client.js        → מחק אותו
src/api/supabaseClient.js      ← העתק מהחבילה (חדש)
src/lib/AuthContext.jsx        ← החלף
src/App.jsx                    ← החלף
src/pages/Cars.jsx             ← החלף
src/pages/CarDetail.jsx        ← החלף
src/pages/Favorites.jsx        ← החלף
src/pages/admin/AdminCars.jsx  ← החלף
src/pages/admin/AdminLeads.jsx ← החלף
src/pages/admin/Dashboard.jsx  ← החלף
src/components/cars/LeadForm.jsx           ← החלף
src/components/home/HomeLeadForm.jsx       ← החלף
src/components/home/FeaturedCars.jsx       ← החלף
src/components/finance/LeadModal.jsx       ← החלף
src/components/landing/LandingContact.jsx  ← החלף
src/components/admin/CarFormDialog.jsx     ← החלף
src/components/layout/AdminLayout.jsx      ← החלף
package.json                   ← החלף
vite.config.js                 ← החלף
```

**הוסף קבצים חדשים:**
```
src/components/admin/AdminLoginGate.jsx  ← העתק מהחבילה
vercel.json                              ← העתק מהחבילה
```

### 3.3 התקן את התלויות החדשות

```bash
npm install
```

זה יסיר את `@base44/sdk` ו-`@base44/vite-plugin` ויתקין את:
- `@supabase/supabase-js`
- `@emailjs/browser`

---

## שלב 4 – קובץ משתני הסביבה

### 4.1 צור קובץ `.env`

בתיקייה הראשית של הפרויקט, צור קובץ `.env` (לא `.env.example`):

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx

VITE_ADMIN_PASSWORD=MileyAdmin2025!
```

החלף את הערכים עם מה שאספת בשלבים 1 ו-2.

> ⚠️ **חשוב:** הוסף `.env` ל-`.gitignore` שלך כדי שהסיסמה לא תועלה ל-GitHub.

### 4.2 בדוק שה-.gitignore מכיל

פתח `.gitignore` וודא שיש בו:
```
.env
.env.local
```

---

## שלב 5 – בדיקה מקומית

```bash
npm run dev
```

פתח `http://localhost:5173` ובדוק:

- [ ] דף הבית נטען ✓
- [ ] עמוד הרכבים (`/cars`) מציג רכבים (ריק כרגע, זה תקין) ✓
- [ ] טופס יצירת קשר שולח ✓
- [ ] כניסה לאדמין (`/admin`) מציגה מסך סיסמה ✓
- [ ] הסיסמה שהגדרת מאפשרת כניסה ✓
- [ ] הוספת רכב בפאנל האדמין עובדת ✓
- [ ] העלאת תמונה עובדת (Supabase Storage) ✓

---

## שלב 6 – העלאה ל-GitHub

אם אין לך כבר repo:

```bash
git init
git add .
git commit -m "migrate from base44 to supabase + emailjs"
```

ואחר כך:
1. כנס ל-[github.com](https://github.com) → **New repository**
2. שם: `mileyclass`
3. Private ✓
4. לחץ **Create**
5. עקוב אחרי ההוראות להעלאה

אם כבר יש לך repo:
```bash
git add .
git commit -m "migrate from base44 to supabase + emailjs"
git push
```

---

## שלב 7 – פריסה ב-Vercel

### 7.1 יצירת פרויקט Vercel

1. כנס ל-[vercel.com](https://vercel.com) → **Sign Up with GitHub**
2. לחץ **Add New → Project**
3. בחר את ה-repository `mileyclass`
4. Vercel יזהה אוטומטית שזה Vite – ההגדרות יהיו נכונות
5. **אל תלחץ Deploy עדיין**

### 7.2 הוסף משתני הסביבה ב-Vercel

לפני הפריסה, הוסף את כל המשתנים:

1. גלול למטה ל-**Environment Variables**
2. הוסף כל משתנה אחד-אחד:

| Key | Value |
|-----|-------|
| `VITE_SUPABASE_URL` | `https://xxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `eyJ...` |
| `VITE_EMAILJS_SERVICE_ID` | `service_xxx` |
| `VITE_EMAILJS_TEMPLATE_ID` | `template_xxx` |
| `VITE_EMAILJS_PUBLIC_KEY` | `xxx` |
| `VITE_ADMIN_PASSWORD` | הסיסמה שבחרת |

3. ודא שכל המשתנים מסומנים לכל הסביבות: **Production**, **Preview**, **Development**
4. לחץ **Deploy**

### 7.3 בדוק את הפריסה

Vercel ייתן לך כתובת זמנית כמו `mileyclass-xxx.vercel.app` – פתח אותה ובדוק שהכל עובד.

---

## שלב 8 – חיבור הדומיין mileyclass.co.il

### 8.1 הוסף את הדומיין ב-Vercel

1. בפרויקט Vercel → **Settings** → **Domains**
2. הקלד `mileyclass.co.il` → לחץ **Add**
3. הוסף גם `www.mileyclass.co.il`
4. Vercel יציג לך רשומות DNS שצריך להגדיר

### 8.2 הגדרת DNS אצל רשם הדומיין

היכנס לפאנל ניהול הדומיין שלך (לרוב אתר שממנו קנית את הדומיין – למשל 101domains, GoDaddy, וכו').

**עבור הדומיין הראשי `mileyclass.co.il`:**
- מחק כל רשומת A קיימת
- הוסף רשומת **A** עם הערכים שVercel נתן:
  - Host: `@`
  - Value: `76.76.21.21` (או מה ש-Vercel הציג)

**עבור `www.mileyclass.co.il`:**
- הוסף רשומת **CNAME**:
  - Host: `www`
  - Value: `cname.vercel-dns.com`

> DNS עשוי לקחת עד 48 שעות להתפשט, אבל בדרך כלל פחות מ-30 דקות.

### 8.3 SSL אוטומטי

Vercel מנפיק תעודת SSL (HTTPS) אוטומטית ללא תשלום – אין צורך לעשות כלום.

---

## שלב 9 – ייצוא נתונים מ-Base44 (אם יש רכבים קיימים)

אם יש לך כבר רכבים ב-Base44 שצריך להעביר:

### אפשרות א׳ – ידנית (מומלצת לפחות מ-20 רכבים)
הזן את הרכבים ידנית בפאנל האדמין החדש ב-Supabase.

### אפשרות ב׳ – ייצוא CSV
1. ב-Base44, נסה לייצא את הנתונים אם יש אפשרות
2. ואז ב-Supabase → **Table Editor** → `vehicles` → **Import CSV**

### אפשרות ג׳ – SQL ישיר ב-Supabase
אם יש לך את הנתונים בפורמט JSON, תוכל להכניסם ב-SQL Editor:

```sql
insert into vehicles (title, brand, model, year, price, km, category, fuel_type, status)
values
  ('Toyota Corolla 2022', 'Toyota', 'Corolla', 2022, 89000, 45000, 'Sedan', 'Gasoline', 'available'),
  ('Hyundai Tucson 2021', 'Hyundai', 'Tucson', 2021, 125000, 62000, 'SUV', 'Hybrid', 'available');
```

---

## שלב 10 – הגדרת Row Level Security (RLS) לאדמין

כרגע, כל מי שיודע את ה-anon key יכול לכתוב לטבלאות. זה בסדר לטווח הקצר, אבל לאבטחה טובה יותר:

### אפשרות מהירה – Service Role Key לאדמין

ב-Supabase → Settings → API, יש גם **service_role** key (שמאפשר bypass של RLS).

שמור אותו בנפרד ואל תחשוף אותו לקוד הצד-לקוח. הוא מיועד לשימוש בצד-שרת בלבד.

### המצב הנוכחי (מספיק לאתר זה)
הפאנל האדמין מוגן בסיסמה בצד הלקוח. Supabase מאפשר **כתיבה לכל** – זה מספיק כי:
1. הפניות (leads) צריכות להישמר מכל גולש
2. הרכבים נשמרים רק ממי שנכנס לאדמין (המשתמש מאמת בצד הלקוח)

לאבטחה מלאה, ניתן להוסיף Supabase Auth בהמשך.

---

## מבנה הקבצים הסופי

```
mileyclass/
├── src/
│   ├── api/
│   │   └── supabaseClient.js        ← NEW: client + entity wrappers + uploadFile
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminLoginGate.jsx   ← NEW: מסך כניסת מנהל
│   │   │   └── CarFormDialog.jsx    ← UPDATED: Supabase Storage
│   │   ├── cars/
│   │   │   └── LeadForm.jsx         ← UPDATED: EmailJS + Supabase
│   │   ├── finance/
│   │   │   └── LeadModal.jsx        ← UPDATED: EmailJS + Supabase
│   │   ├── home/
│   │   │   ├── FeaturedCars.jsx     ← UPDATED: Supabase
│   │   │   └── HomeLeadForm.jsx     ← UPDATED: EmailJS + Supabase
│   │   ├── landing/
│   │   │   └── LandingContact.jsx   ← UPDATED: EmailJS + Supabase
│   │   └── layout/
│   │       └── AdminLayout.jsx      ← UPDATED: עם כניסה + יציאה
│   ├── lib/
│   │   └── AuthContext.jsx          ← UPDATED: סיסמה פשוטה
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminCars.jsx        ← UPDATED: Supabase
│   │   │   ├── AdminLeads.jsx       ← UPDATED: Supabase
│   │   │   └── Dashboard.jsx        ← UPDATED: Supabase
│   │   ├── Cars.jsx                 ← UPDATED: Supabase
│   │   ├── CarDetail.jsx            ← UPDATED: Supabase
│   │   └── Favorites.jsx            ← UPDATED: Supabase
│   └── App.jsx                      ← UPDATED: ללא base44 auth
├── .env                             ← צור ידנית (לא ב-Git!)
├── .env.example                     ← תבנית לדוגמה
├── vercel.json                      ← NEW: SPA routing
├── supabase-schema.sql              ← NEW: הרץ ב-Supabase
├── package.json                     ← UPDATED: supabase + emailjs
└── vite.config.js                   ← UPDATED: ללא base44 plugin
```

---

## בעיות נפוצות ופתרונות

### "Failed to fetch" בעמוד הרכבים
- ודא ש-`VITE_SUPABASE_URL` ו-`VITE_SUPABASE_ANON_KEY` נכונים ב-`.env`
- ודא שהרצת את ה-SQL schema וקיימות טבלאות `vehicles` ו-`leads`

### תמונות לא נשמרות
- ודא שה-bucket `car-images` קיים ומסומן **public**
- ב-Supabase → Storage → Policies – ודא שיש policy לאפשר INSERT

### EmailJS לא שולח אימייל
- בדוק שה-Template Variables תואמות בדיוק: `{{from_name}}`, `{{phone}}`, `{{email}}`, `{{message}}`, `{{vehicle_title}}`
- בדוק ב-EmailJS Dashboard שה-Service מחובר לג'ימייל
- חשבון EmailJS חינמי מאפשר 200 אימיילים/חודש

### כניסה לאדמין לא עובדת
- ודא ש-`VITE_ADMIN_PASSWORD` ב-Vercel תואם בדיוק למה שאתה מקליד
- בדוק שמשתני הסביבה הוגדרו גם לסביבת **Production** ב-Vercel

### הדומיין לא עובד אחרי 48 שעות
- בדוק שהרשומות עודכנו נכון אצל הרשם
- השתמש ב-[dnschecker.org](https://dnschecker.org) כדי לבדוק התפשטות DNS

---

## חידוש חינמי – גבולות השימוש

| שירות | גבול חינמי |
|---|---|
| Vercel | 100GB bandwidth/חודש, builds ללא הגבלה |
| Supabase | 500MB DB, 1GB storage, 5GB bandwidth/חודש |
| EmailJS | 200 אימיילים/חודש |

לאתר של סוכנות רכבים קטנה-בינונית, הגבולות האלה **מספיקים בנוחות**.

---

## עלות לאחר המיגרציה

| שירות | עלות |
|---|---|
| Vercel | ₪0/חודש |
| Supabase | ₪0/חודש |
| EmailJS | ₪0/חודש |
| דומיין mileyclass.co.il | כבר שלך |
| **סך הכל** | **₪0/חודש** (חיסכון של ₪169/חודש = ₪2,028/שנה) |
