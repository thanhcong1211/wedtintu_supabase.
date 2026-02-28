# 📰 News Website - Next.js + Supabase

Một nền tảng Web Tin Tức hiện đại, production-ready được xây dựng với **Next.js 16**, **React Query**, **PostgreSQL/Supabase**, và **Tailwind CSS**.

## ✨ Features

### 📱 Frontend
- ✅ Responsive design (Mobile-first)
- ✅ Fast page loads with optimized images
- ✅ Real-time search
- ✅ Pagination support
- ✅ Dark mode ready (easily customizable)

### 📚 Content Management
- ✅ CRUD operations for articles
- ✅ Category management
- ✅ Featured articles spotlight
- ✅ SEO optimization (meta tags)
- ✅ Article versioning support

### 💬 Community Features
- ✅ Comment system with nested replies
- ✅ Comment moderation/approval workflow
- ✅ Like/favorite articles
- ✅ View count tracking
- ✅ Email-based user identification

### 🔧 Admin Dashboard
- ✅ Article editor with rich text support
- ✅ Category management interface
- ✅ Comment moderation panel
- ✅ Statistics dashboard (extensible)
- ✅ User activity tracking

### 🚀 Performance & Reliability
- ✅ React Query for intelligent caching
- ✅ Database query optimization (indexes)
- ✅ API request deduplication
- ✅ Error boundaries and fallbacks
- ✅ Loading states and skeletons

### 🔒 Security
- ✅ Row-Level Security (RLS) enabled
- ✅ Input validation ready (Zod)
- ✅ SQL injection prevention
- ✅ CORS configuration
- ✅ Email-based access control

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **State Management** | React Query v5 |
| **Styling** | Tailwind CSS 4 |
| **Backend** | Next.js API Routes |
| **Database** | PostgreSQL (Supabase) |
| **Authentication** | Email-based (extensible) |
| **Validation** | Zod |
| **Deployment** | Vercel, Docker-ready |

## 📁 Project Structure

```
next-supabase-app/
├── app/                              # Next.js App Router
│   ├── api/                          # Backend API Routes
│   │   ├── articles/                 # Article CRUD
│   │   ├── categories/               # Category management
│   │   ├── comments/                 # Comment system
│   │   └── likes/                    # Like system
│   ├── admin/                        # Admin dashboard
│   │   ├── articles/                 # Article management
│   │   ├── categories/               # Category management
│   │   └── comments/                 # Comment moderation
│   ├── articles/[slug]/              # Article detail pages
│   ├── category/[slug]/              # Category pages
│   ├── search/                       # Search results
│   ├── layout.tsx                    # Root layout
│   └── page.tsx                      # Homepage
│
├── components/                       # React components
│   ├── Article/                      # Article UI
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleDetail.tsx
│   │   ├── ArticleList.tsx
│   │   ├── CommentForm.tsx
│   │   ├── CommentList.tsx
│   │   ├── CommentSection.tsx
│   │   ├── FeaturedArticles.tsx
│   │   └── LikeButton.tsx
│   ├── Category/
│   │   └── CategoryList.tsx
│   └── Common/
│       ├── Footer.tsx
│       ├── Header.tsx
│       ├── Pagination.tsx
│       └── SearchBox.tsx
│
├── hooks/                            # React Query custom hooks
│   ├── useArticles.ts
│   ├── useCategories.ts
│   ├── useComments.ts
│   └── useLikes.ts
│
├── services/                         # Business logic layer
│   ├── articleService.ts
│   ├── categoryService.ts
│   ├── commentService.ts
│   └── likeService.ts
│
├── lib/                              # Utilities
│   ├── supabase.ts                   # Supabase client
│   ├── queryClient.ts                # React Query config
│   └── utils.ts                      # Helper functions
│
├── types/                            # TypeScript definitions
│   ├── article.ts
│   ├── category.ts
│   ├── comment.ts
│   ├── like.ts
│   ├── tag.ts
│   └── api.ts
│
├── public/                           # Static assets
├── DATABASE_SETUP.sql                # Database initialization
├── ARCHITECTURE.md                   # Architecture guide
├── DEPLOYMENT.md                     # Deployment guide
└── README.md                         # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Supabase account (free tier)

### 1. Setup Supabase

1. Create project at [supabase.com](https://supabase.com)
2. Open SQL Editor and run all SQL from `DATABASE_SETUP.sql`
3. Get your credentials from Settings → API

### 2. Clone & Install

```bash
# Clone or download this project
cd next-supabase-app

# Install dependencies
npm install
```

### 3. Environment Setup

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 5. Create Sample Data

- Navigate to `/admin/categories` to create categories
- Navigate to `/admin/articles` to create articles
- View articles on homepage

## 📚 Database Schema

### Core Tables

**articles**
- Full article content with metadata
- Publishing workflow (draft/published)
- SEO optimization fields
- Statistics (views, likes, comments)

**categories**
- Article organization
- Custom colors and icons
- Ordering system

**comments**
- Nested reply structure
- Moderation workflow
- Email-based tracking

**likes**
- User article preferences
- Unique constraint per user
- Like count maintenance

**tags**
- Article tagging system
- Many-to-many relationship

See `DATABASE_SETUP.sql` for complete schema.

## 🔌 API Documentation

### Articles

```
GET    /api/articles?page=1&limit=10&category=xyz&search=keyword
POST   /api/articles
GET    /api/articles/:id
PUT    /api/articles/:id
DELETE /api/articles/:id
GET    /api/articles/featured?limit=5
```

### Categories

```
GET    /api/categories
POST   /api/categories
GET    /api/categories/:id
PUT    /api/categories/:id
DELETE /api/categories/:id
```

### Comments

```
GET    /api/comments?articleId=xyz&page=1
POST   /api/comments
PUT    /api/comments/:id
DELETE /api/comments/:id
POST   /api/comments/:id/approve
```

### Likes

```
GET    /api/likes?articleId=xyz
GET    /api/likes?articleId=xyz&userEmail=user@example.com
POST   /api/likes
DELETE /api/likes?articleId=xyz&userEmail=user@example.com
GET    /api/likes/top?limit=5
```

## 🎨 Customization

### Update Brand

Edit [components/Common/Header.tsx](components/Common/Header.tsx):

```tsx
<span className="text-2xl font-bold text-indigo-600">📰 Your Site Name</span>
```

### Update Categories

Edit `DATABASE_SETUP.sql` and re-run the seed data section.

### Change Colors

Update Tailwind config in `globals.css` or inline classes.

## 📱 Pages Reference

| Path | Purpose |
|------|---------|
| `/` | Homepage with featured & latest articles |
| `/articles` | All articles with pagination |
| `/articles/:slug` | Article detail page |
| `/category/:slug` | Filter by category |
| `/search?q=keyword` | Search articles |
| `/admin` | Admin dashboard |
| `/admin/articles` | Manage articles |
| `/admin/categories` | Manage categories |
| `/admin/comments` | Moderate comments |

## 🪝 Custom Hooks

### useArticles

```tsx
const { data, isLoading, error } = useArticles({
  page: 1,
  limit: 10,
  category_id: 'abc',
  search: 'keyword',
  sort: 'latest'
});
```

### useCreateArticle

```tsx
const mutation = useCreateArticle();
await mutation.mutateAsync({ title, content, category_id, ... });
```

### useComments

```tsx
const { data } = useComments({ article_id: 'abc' });
```

### useLikes

```tsx
const mutation = useAddLike();
await mutation.mutateAsync({ article_id: 'abc', user_email: 'user@ex.com' });
```

## 🔒 Security

- **RLS Policies**: Row-level security configured
- **Validation**: Zod ready for input validation
- **Error Handling**: Graceful error boundaries
- **API Rate Limiting**: Ready to implement
- **HTTPS**: Auto-configured in production

## 📊 Performance Tips

1. Use pagination for lists (max 20 items)
2. Enable browser caching for images
3. React Query handles API caching
4. Database indexes pre-created
5. Images optimized with Next.js Image

## 🧪 Testing

```bash
# Run linting
npm run lint

# Run type checking
npm run type-check
```

## 📈 Scaling Considerations

- **Database**: Add read replicas as traffic grows
- **Cache**: Implement Redis for frequently accessed data
- **CDN**: Use Vercel's edge network or Cloudflare
- **Search**: Integrate Algolia for advanced search
- **Analytics**: Add Segment or Mixpanel

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

[See DEPLOYMENT.md](DEPLOYMENT.md) for detailed guide.

### Docker

```bash
docker-compose up
```

### Other Platforms

- Netlify
- Railway  
- Render
- AWS Amplify

## 📝 Environment Variables

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx

# Optional
NEXT_PUBLIC_SITE_NAME=News Website
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 🤔 FAQ

**Q: How to add authentication?**
A: Supabase supports Auth. Create auth table and add Supabase Auth integration.

**Q: How to add image uploads?**
A: Use Supabase Storage. Setup bucket in Supabase console.

**Q: How to backup data?**
A: Supabase provides automatic backups. Enable manual backups in settings.

**Q: How to moderate comments?**
A: Visit `/admin/comments` to approve/reject comments before they appear.

**Q: Can I add a newsletter?**
A: Yes, integrate with services like ConvertKit or Mailchimp via API.

## 📖 Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) - Detailed architecture guide
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment instructions
- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [React Query Docs](https://tanstack.com/query/latest)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - see LICENSE file for details

## 🎉 Ready to Launch?

1. ✅ Setup Supabase database
2. ✅ Configure environment variables
3. ✅ Run `npm install && npm run dev`
4. ✅ Create admin account and first article
5. ✅ Deploy to Vercel
6. ✅ Setup custom domain

**Happy blogging! 📝✨**
