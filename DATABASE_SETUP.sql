-- News Website Database Schema for Supabase
-- Copy và chạy tất cả các câu lệnh này trong SQL Editor của Supabase

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  icon VARCHAR(255),
  color VARCHAR(7),
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 3. Create Articles table
CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  content TEXT NOT NULL,
  excerpt VARCHAR(500),
  featured_image VARCHAR(500),
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  is_published BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  comment_count INTEGER DEFAULT 0,
  seo_title VARCHAR(160),
  seo_description VARCHAR(160),
  seo_keywords VARCHAR(255),
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT title_not_empty CHECK (LENGTH(title) > 0),
  CONSTRAINT content_not_empty CHECK (LENGTH(content) > 0)
);

-- 4. Create Comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name VARCHAR(100) NOT NULL,
  author_email VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT FALSE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT content_not_empty CHECK (LENGTH(content) > 0)
);

-- 5. Create Likes table
CREATE TABLE IF NOT EXISTS likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(article_id, user_email)
);

-- 6. Create Article Tags table
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(50) NOT NULL UNIQUE,
  slug VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 7. Create Articles-Tags junction table
CREATE TABLE IF NOT EXISTS article_tags (
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);

-- 8. Create Activity Logs table
CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  action VARCHAR(50) NOT NULL,
  user_email VARCHAR(255),
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create Indexes for better performance
CREATE INDEX idx_articles_category_id ON articles(category_id);
CREATE INDEX idx_articles_author_id ON articles(author_id);
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_is_published ON articles(is_published);
CREATE INDEX idx_articles_is_featured ON articles(is_featured);
CREATE INDEX idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX idx_articles_created_at ON articles(created_at DESC);

CREATE INDEX idx_comments_article_id ON comments(article_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);
CREATE INDEX idx_comments_is_approved ON comments(is_approved);
CREATE INDEX idx_comments_parent_id ON comments(parent_id);

CREATE INDEX idx_likes_article_id ON likes(article_id);
CREATE INDEX idx_likes_user_id ON likes(user_id);
CREATE INDEX idx_likes_user_email ON likes(user_email);

CREATE INDEX idx_tags_slug ON tags(slug);

CREATE INDEX idx_article_tags_tag_id ON article_tags(tag_id);

CREATE INDEX idx_categories_slug ON categories(slug);

-- Enable Row Level Security
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for articles (public can read published articles)
CREATE POLICY "Anyone can read published articles"
  ON articles
  FOR SELECT
  USING (is_published = TRUE);

CREATE POLICY "Authors can update their own articles"
  ON articles
  FOR UPDATE
  USING (auth.uid() = author_id);

CREATE POLICY "Admins can manage all articles"
  ON articles
  FOR ALL
  USING (auth.uid() IS NOT NULL);

-- RLS Policies for comments
CREATE POLICY "Anyone can read approved comments"
  ON comments
  FOR SELECT
  USING (is_approved = TRUE);

CREATE POLICY "Users can create comments"
  ON comments
  FOR INSERT
  WITH CHECK (TRUE);

-- RLS Policies for likes
CREATE POLICY "Anyone can create likes"
  ON likes
  FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Anyone can read likes"
  ON likes
  FOR SELECT
  USING (TRUE);

-- Insert sample categories
INSERT INTO categories (name, slug, description, color, order_index) VALUES
  ('Tin Tức', 'tin-tuc', 'Tin tức mới nhất', '#FF6B6B', 1),
  ('Công Nghệ', 'cong-nghe', 'Tin tức công nghệ', '#4ECDC4', 2),
  ('Kinh Tế', 'kinh-te', 'Tin tức kinh tế', '#FFE66D', 3),
  ('Giáo Dục', 'giao-duc', 'Tin tức giáo dục', '#95E1D3', 4),
  ('Thể Thao', 'the-thao', 'Tin tức thể thao', '#F38181', 5),
  ('Giải Trí', 'giai-tri', 'Tin tức giải trí', '#AA96DA', 6)
ON CONFLICT (slug) DO NOTHING;

-- Insert sample articles
INSERT INTO articles (title, slug, content, excerpt, featured_image, category_id, is_published, is_featured, seo_title, seo_description, published_at) VALUES
  ('AI sẽ thay đổi thế giới', 'ai-sẽ-thay-đổi-thế-giới', 
   'Trí tuệ nhân tạo đang phát triển nhanh chóng và sẽ ảnh hưởng đến nhiều lĩnh vực...', 
   'Trí tuệ nhân tạo đang phát triển nhanh chóng',
   'https://via.placeholder.com/800x400?text=AI',
   (SELECT id FROM categories WHERE slug = 'cong-nghe'),
   TRUE, TRUE, 'AI sẽ thay đổi thế giới', 'Tìm hiểu về tương lai AI', NOW()),

  ('Kinh tế Việt Nam 2024', 'kinh-te-viet-nam-2024',
   'Năm 2024 là năm đặc biệt cho nền kinh tế Việt Nam với nhiều thay đổi lớn...',
   'Kinh tế Việt Nam có những triển vọng tốt',
   'https://via.placeholder.com/800x400?text=Economy',
   (SELECT id FROM categories WHERE slug = 'kinh-te'),
   TRUE, TRUE, 'Kinh tế Việt Nam 2024', 'Phân tích kinh tế Việt Nam năm 2024', NOW()),

  ('Giáo dục trực tuyến là tương lai', 'giao-duc-truc-tuyen-la-tuong-lai',
   'Giáo dục trực tuyến đang trở thành xu hướng chính trong các năm gần đây...',
   'Học trực tuyến ngày càng phổ biến',
   'https://via.placeholder.com/800x400?text=Education',
   (SELECT id FROM categories WHERE slug = 'giao-duc'),
   TRUE, FALSE, 'Giáo dục trực tuyến', 'Tương lai của giáo dục trực tuyến', NOW()),

  ('Đội tuyển bóng đá Việt Nam vô địch', 'doi-tuyen-bong-da-viet-nam-vo-dich',
   'Đội tuyển bóng đá nam Việt Nam đã giành chức vô địch trong giải đấu quốc tế...',
   'Việt Nam đoạt chức vô địch bóng đá',
   'https://via.placeholder.com/800x400?text=Sports',
   (SELECT id FROM categories WHERE slug = 'the-thao'),
   TRUE, FALSE, 'Bóng đá Việt Nam', 'Đội tuyển Việt Nam vô địch', NOW()),

  ('Phim mới từ các đạo diễn nổi tiếng', 'phim-moi-tu-cac-dao-dien-noi-tieng',
   'Các bộ phim mới từ các đạo diễn hàng đầu sẽ ra mắt trong tháng này...',
   'Phim hay sắp chiếu rạp',
   'https://via.placeholder.com/800x400?text=Movies',
   (SELECT id FROM categories WHERE slug = 'giai-tri'),
   TRUE, FALSE, 'Phim mới 2024', 'Danh sách phim mới sắp chiếu', NOW()),

  ('Tin nhanh: Sự kiện lớn diễn ra hôm nay', 'tin-nhanh-su-kien-lon-dien-ra-hom-nay',
   'Một sự kiện lớn đã diễn ra hôm nay tại thủ đô với sự tham gia của hàng ngàn người...',
   'Sự kiện đón chào năm mới',
   'https://via.placeholder.com/800x400?text=News',
   (SELECT id FROM categories WHERE slug = 'tin-tuc'),
   TRUE, TRUE, 'Tin nhanh hôm nay', 'Cập nhật sự kiện mới nhất', NOW())
ON CONFLICT (slug) DO NOTHING;

-- Insert sample comments
INSERT INTO comments (article_id, author_name, author_email, content, is_approved) VALUES
  ((SELECT id FROM articles WHERE slug = 'ai-sẽ-thay-đổi-thế-giới'), 
   'Nguyễn Văn A', 'a@example.com', 'Bài viết rất hay và có ý nghĩa! Mình đồng ý với quan điểm của tác giả.', TRUE),

  ((SELECT id FROM articles WHERE slug = 'ai-sẽ-thay-đổi-thế-giới'),
   'Trần Thị B', 'b@example.com', 'Cảm ơn tác giả đã chia sẻ những thông tin bổ ích này.', TRUE),

  ((SELECT id FROM articles WHERE slug = 'kinh-te-viet-nam-2024'),
   'Lê Văn C', 'c@example.com', 'Phân tích rất chi tiết và chính xác về tình hình kinh tế.', TRUE),

  ((SELECT id FROM articles WHERE slug = 'giao-duc-truc-tuyen-la-tuong-lai'),
   'Phạm Thị D', 'd@example.com', 'Giáo dục trực tuyến thực sự là xu hướng tương lai!', TRUE),

  ((SELECT id FROM articles WHERE slug = 'doi-tuyen-bong-da-viet-nam-vo-dich'),
   'Hoàng Văn E', 'e@example.com', 'Tuyệt vời! Tệ đội tuyển nước mình đã chứng tỏ được khả năng.', TRUE)
ON CONFLICT DO NOTHING;

-- Insert sample tags
INSERT INTO tags (name, slug) VALUES
  ('Công nghệ', 'cong-nghe'),
  ('AI', 'ai'),
  ('Kinh tế', 'kinh-te'),
  ('Giáo dục', 'giao-duc'),
  ('Thể thao', 'the-thao'),
  ('Giải trí', 'giai-tri'),
  ('Tin tức', 'tin-tuc'),
  ('Khoa học', 'khoa-hoc')
ON CONFLICT (slug) DO NOTHING;

-- Link articles to tags
INSERT INTO article_tags (article_id, tag_id) VALUES
  ((SELECT id FROM articles WHERE slug = 'ai-sẽ-thay-đổi-thế-giới'), (SELECT id FROM tags WHERE slug = 'ai')),
  ((SELECT id FROM articles WHERE slug = 'ai-sẽ-thay-đổi-thế-giới'), (SELECT id FROM tags WHERE slug = 'cong-nghe')),
  ((SELECT id FROM articles WHERE slug = 'kinh-te-viet-nam-2024'), (SELECT id FROM tags WHERE slug = 'kinh-te')),
  ((SELECT id FROM articles WHERE slug = 'giao-duc-truc-tuyen-la-tuong-lai'), (SELECT id FROM tags WHERE slug = 'giao-duc')),
  ((SELECT id FROM articles WHERE slug = 'doi-tuyen-bong-da-viet-nam-vo-dich'), (SELECT id FROM tags WHERE slug = 'the-thao')),
  ((SELECT id FROM articles WHERE slug = 'phim-moi-tu-cac-dao-dien-noi-tieng'), (SELECT id FROM tags WHERE slug = 'giai-tri'))
ON CONFLICT DO NOTHING;

-- Insert sample likes
INSERT INTO likes (article_id, user_email) VALUES
  ((SELECT id FROM articles WHERE slug = 'ai-sẽ-thay-đổi-thế-giới'), 'user1@example.com'),
  ((SELECT id FROM articles WHERE slug = 'ai-sẽ-thay-đổi-thế-giới'), 'user2@example.com'),
  ((SELECT id FROM articles WHERE slug = 'kinh-te-viet-nam-2024'), 'user1@example.com'),
  ((SELECT id FROM articles WHERE slug = 'giao-duc-truc-tuyen-la-tuong-lai'), 'user3@example.com'),
  ((SELECT id FROM articles WHERE slug = 'doi-tuyen-bong-da-viet-nam-vo-dich'), 'user2@example.com'),
  ((SELECT id FROM articles WHERE slug = 'phim-moi-tu-cac-dao-dien-noi-tieng'), 'user1@example.com')
ON CONFLICT DO NOTHING;
