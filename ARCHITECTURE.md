# 📰 News Website - Hướng dẫn Setup

Đây là một Web Tin Tức production-ready được xây dựng với **Next.js + API Routes + React Query + PostgreSQL + Supabase**.

## 🏗️ Kiến trúc (Architecture)

```
📁 Project Structure
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── articles/            # Article CRUD endpoints
│   │   ├── categories/          # Category endpoints
│   │   ├── comments/            # Comment endpoints
│   │   └── likes/               # Like endpoints
│   ├── admin/                    # Admin pages
│   │   ├── articles/            # Manage articles
│   │   ├── categories/          # Manage categories
│   │   └── comments/            # Manage comments
│   ├── articles/                # Public article pages
│   │   └── [slug]/              # Single article detail
│   ├── category/                # Category pages
│   │   └── [slug]/              # Articles by category
│   ├── search/                  # Search results
│   └── page.tsx                 # Homepage
│
├── components/                   # React components
│   ├── Article/                 # Article components
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleDetail.tsx
│   │   ├── ArticleList.tsx
│   │   ├── CommentForm.tsx
│   │   ├── CommentList.tsx
│   │   ├── CommentSection.tsx
│   │   ├── FeaturedArticles.tsx
│   │   └── LikeButton.tsx
│   ├── Category/                # Category components
│   │   └── CategoryList.tsx
│   └── Common/                  # Shared components
│       ├── Footer.tsx
│       ├── Header.tsx
│       ├── Pagination.tsx
│       └── SearchBox.tsx
│
├── hooks/                        # React Query hooks
│   ├── useArticles.ts           # Article queries/mutations
│   ├── useCategories.ts         # Category queries/mutations
│   ├── useComments.ts           # Comment queries/mutations
│   └── useLikes.ts              # Like queries/mutations
│
├── services/                     # Business logic
│   ├── articleService.ts        # Article operations
│   ├── categoryService.ts       # Category operations
│   ├── commentService.ts        # Comment operations
│   └── likeService.ts           # Like operations
│
├── lib/                          # Utilities
│   ├── supabase.ts              # Supabase client
│   ├── queryClient.ts           # React Query config
│   └── utils.ts                 # Helper functions
│
└── types/                        # TypeScript definitions
    ├── article.ts
    ├── category.ts
    ├── comment.ts
    ├── like.ts
    ├── tag.ts
    └── api.ts
```

## 🚀 Quick Start

### 1. Setup Supabase

1. Tạo project mới tại [supabase.com](https://supabase.com)
2. Vào SQL Editor và copy-paste tất cả SQL từ file `DATABASE_SETUP.sql`
3. Chạy tất cả các câu lệnh

### 2. Cấu hình Environment Variables

Tạo file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Install Dependencies

```bash
npm install
# hoặc
pnpm install
```

### 4. Run Development Server

```bash
npm run dev
# hoặc
pnpm dev
```

Truy cập [http://localhost:3000](http://localhost:3000)

## 📚 Database Schema

### Tables

#### **articles**
- `id` (UUID) - Primary key
- `title` (VARCHAR) - Article title
- `slug` (VARCHAR) - URL-friendly slug
- `content` (TEXT) - Article content
- `excerpt` (VARCHAR) - Short summary
- `featured_image` (VARCHAR) - Image URL
- `category_id` (UUID) - Category reference
- `author_id` (UUID) - Author reference
- `is_published` (BOOLEAN) - Publication status
- `is_featured` (BOOLEAN) - Featured status
- `view_count` (INTEGER) - View statistics
- `like_count` (INTEGER) - Like statistics
- `comment_count` (INTEGER) - Comment count
- `seo_*` - SEO fields
- `published_at` - Publication date
- `created_at`, `updated_at` - Timestamps

#### **categories**
- `id`, `name`, `slug`, `description`
- `icon`, `color` - UI properties
- `order_index` - Sorting
- `is_active` - Status flag

#### **comments**
- `id`, `article_id`, `author_name`, `author_email`
- `content` - Comment text
- `is_approved` - Moderation flag
- `parent_id` - For nested replies
- `created_at`, `updated_at`

#### **likes**
- `id`, `article_id`, `user_email`
- Unique constraint on (article_id, user_email)

#### **tags** & **article_tags**
- For tagging articles

### Indexes

Tạo sẵn indexes để optimize queries:
- `articles.category_id`
- `articles.published_at`
- `articles.slug`
- `comments.article_id`
- `likes.article_id`

### RLS Policies

Row-level security đã được setup:
- Public read access cho published articles
- User-based access control

## 🔌 API Endpoints

### Articles

```
GET    /api/articles                    # List articles (with pagination)
POST   /api/articles                    # Create article
GET    /api/articles/:id                # Get article
PUT    /api/articles/:id                # Update article
DELETE /api/articles/:id                # Delete article
GET    /api/articles/featured           # Featured articles
```

Query parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `category` - Filter by category
- `search` - Search query
- `sort` - 'latest', 'popular', 'mostViewed'

### Categories

```
GET    /api/categories                  # List categories
POST   /api/categories                  # Create category
GET    /api/categories/:id              # Get category
PUT    /api/categories/:id              # Update category
DELETE /api/categories/:id              # Delete category
```

### Comments

```
GET    /api/comments                    # List comments (by articleId)
POST   /api/comments                    # Create comment
PUT    /api/comments/:id                # Update comment
DELETE /api/comments/:id                # Delete comment
POST   /api/comments/:id/approve        # Approve comment
```

### Likes

```
GET    /api/likes                       # Check if liked / get count
POST   /api/likes                       # Add like
DELETE /api/likes                       # Remove like
GET    /api/likes/top                   # Top liked articles
```

## 🎨 Component Usage

### ArticleList

```tsx
<ArticleList
  articles={articles}
  total={total}
  page={page}
  limit={10}
  onPageChange={setPage}
  isLoading={isLoading}
/>
```

### ArticleDetail

```tsx
<ArticleDetail article={article} />
```

### CategoryList

```tsx
<CategoryList categories={categories} />
```

## 🪝 Custom Hooks Usage

### useArticles

```tsx
const { data, isLoading, error } = useArticles({
  page: 1,
  limit: 10,
  category_id: 'cat-123',
  search: 'keyword',
  sort: 'latest'
});
```

### useCreateArticle

```tsx
const createMutation = useCreateArticle();

await createMutation.mutateAsync({
  title: 'New Article',
  content: 'Content...',
  category_id: 'cat-123',
  is_published: true,
});
```

### useComments

```tsx
const { data, isLoading } = useComments({
  article_id: 'article-123',
  is_approved: true,
  page: 1,
  limit: 10,
});
```

### useLikes

```tsx
const addLikeMutation = useAddLike();
const removeLikeMutation = useRemoveLike();

// Add like
await addLikeMutation.mutateAsync({
  article_id: 'article-123',
  user_email: 'user@example.com',
});

// Remove like
await removeLikeMutation.mutateAsync({
  articleId: 'article-123',
  userEmail: 'user@example.com',
});
```

## 📱 Pages

### Public Pages

| Route | Purpose |
|-------|---------|
| `/` | Homepage with featured & latest articles |
| `/articles` | All articles with pagination |
| `/articles/:slug` | Article detail page |
| `/category/:slug` | Articles by category |
| `/search?q=keyword` | Search results |

### Admin Pages

| Route | Purpose |
|-------|---------|
| `/admin` | Admin dashboard |
| `/admin/articles` | Manage articles (CRUD) |
| `/admin/categories` | Manage categories |
| `/admin/comments` | Moderate comments |

## 🎯 Features

✅ **Article Management**
- Create, read, update, delete articles
- Featured articles highlighting
- Auto-generated slugs
- SEO meta tags support

✅ **Category Management**
- Organize articles by categories
- Custom colors and icons
- Display article count per category

✅ **Comments System**
- Nested comment replies
- Comment moderation (approval)
- Email-based identification

✅ **Engagement**
- Like articles (tracked by email)
- View count tracking
- Comment counter

✅ **Performance**
- React Query caching strategy
- Optimized database queries with indexes
- Lazy loading for images
- Pagination support

✅ **Admin Dashboard**
- Article CRUD interface
- Category management
- Comment moderation
- View statistics

## 🔒 Security

- Row-Level Security (RLS) enabled
- Input validation with Zod (setup ready)
- CORS configured
- SQL injection prevention via Supabase
- Email-based user identification

## 📈 Performance Tips

1. **Caching**: React Query handles client-side caching
2. **Pagination**: Always use pagination for large datasets
3. **Search**: Use search endpoint with `limit=20` max
4. **Images**: Optimize with Next.js Image component
5. **Database**: Indexes are pre-created for common queries

## 🛠️ Customization

### Styling

Update Tailwind colors in `globals.css`:

```css
:root {
  --color-primary: #6366f1; /* Indigo */
  --color-danger: #ef4444;  /* Red */
  --color-success: #10b981; /* Green */
}
```

### Brand

Change site name in [Header.tsx](components/Common/Header.tsx):

```tsx
<span className="text-2xl font-bold text-indigo-600">📰 Tên Web Của Bạn</span>
```

### Categories

Add default categories in `DATABASE_SETUP.sql`:

```sql
INSERT INTO categories (name, slug, description, color, order_index) VALUES
  ('Tin Tức', 'tin-tuc', 'Tin tức mới nhất', '#FF6B6B', 1),
  -- Add more categories...
```

## 📝 Environment Variables

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx

# Optional
NEXT_PUBLIC_SITE_NAME=TinTức
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 🐛 Troubleshooting

### "Cannot find module '@supabase/supabase-js'"
```bash
npm install @supabase/supabase-js
```

### "Supabase connection failed"
- Check if `.env.local` has correct values
- Verify Supabase project is active
- Check network connectivity

### "Comments not showing"
- Check if comment is approved (`is_approved = true`)
- Verify article_id is correct

### "Image not loading"
- Check if image URL is accessible
- Use full URL (not relative path)

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [React Query Docs](https://tanstack.com/query/latest)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

Nếu có câu hỏi, hãy kiểm tra documentation hoặc tạo issue trong project.

---

**Chúc bạn xây dựng trang web tin tức thành công! 🎉**
