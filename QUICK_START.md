# ⚡ Quick Setup Guide (5 phút)

## 1️⃣ Chuẩn bị (2 phút)

### Tạo Supabase Project
1. Vào [supabase.com](https://supabase.com) → Sign up
2. Tạo new project
3. Chờ project initialize

## 2️⃣ Setup Database (1 phút)

1. Mở **SQL Editor** trong Supabase dashboard
2. Copy tất cả SQL từ file `DATABASE_SETUP.sql`
3. Paste vào SQL Editor
4. Click **RUN** (hoặc Cmd+Enter)
5. ✅ Wait for success message

## 3️⃣ Lấy Credentials (30 giây)

1. Vào **Settings** → **API** (trong Supabase)
2. Copy `Project URL` (NEXT_PUBLIC_SUPABASE_URL)
3. Copy `anon public` key (NEXT_PUBLIC_SUPABASE_ANON_KEY)

## 4️⃣ Configure App (1 phút)

### Create `.env.local`

```bash
# Windows Command Prompt
echo NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co >> .env.local
echo NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx >> .env.local
```

Hoặc tạo file `.env.local` bằng text editor:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
```

## 5️⃣ Run App (30 giây)

```bash
npm install
npm run dev
```

Visit: **http://localhost:3000** ✅

## 6️⃣ Create First Article (2 phút)

1. Go to `/admin/categories`
2. Click **+ Tạo danh mục**
3. Create sample category
4. Go to `/admin/articles`
5. Click **+ Tạo bài viết**
6. Fill form and click **Lưu**
7. Go to homepage to see article

## ✅ Done!

Bạn có một News Website hoàn toàn functional!

### Tiếp theo:
- Tùy chỉnh giao diện (colors, fonts)
- Thêm authentication
- Deploy to production

---

**Cần chi tiết hơn? Xem ARCHITECTURE.md**
