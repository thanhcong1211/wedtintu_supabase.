# 🚀 Hướng dẫn Triển khai (Deployment)

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel là nền tảng optimal cho Next.js apps.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/news-website
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Truy cập [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import GitHub repo
   - Add environment variables:
     ```
     NEXT_PUBLIC_SUPABASE_URL
     NEXT_PUBLIC_SUPABASE_ANON_KEY
     ```
   - Click "Deploy"

3. **Custom Domain**
   - Go to project settings
   - Add custom domain
   - Update DNS records

### Option 2: Docker + Self-hosted

#### Dockerfile:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### docker-compose.yml:
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
```

### Option 3: Other Platforms

- **Netlify**: Similar to Vercel
- **Railway**: Good for full-stack apps
- **Render**: Free tier available
- **AWS Amplify**: Enterprise option

## Production Checklist

- [ ] Update `next.config.ts` with domain whitelist
- [ ] Setup Image Optimization (domains in config)
- [ ] Enable HTTPS
- [ ] Setup monitoring/logging
- [ ] Configure CORS if needed
- [ ] Setup database backups
- [ ] Enable analytics
- [ ] Test on mobile devices
- [ ] Setup error tracking (Sentry)
- [ ] Cache headers optimization

## Performance Optimization

1. **Image Optimization**
   ```tsx
   <Image
     src={url}
     alt={title}
     width={400}
     height={300}
     sizes="(max-width: 768px) 100vw, 50vw"
   />
   ```

2. **API Caching**
   - Configure React Query staleTime
   - Setup ISR (Incremental Static Regeneration)

3. **Database**
   - Enable connection pooling
   - Optimize query indexes
   - Monitor slow queries

## Monitoring & Analytics

Add Google Analytics:
```tsx
// lib/analytics.ts
export const gtag = {
  config: (GA_MEASUREMENT_ID: string) => {
    window.dataLayer?.push({
      event: 'page_view',
      page_path: window.location.pathname,
    });
  },
};
```

## Backup & Disaster Recovery

1. **Database Backups**
   - Supabase auto-backups (7 days retention)
   - Manual backups: Settings → Backups

2. **Code Backups**
   - GitHub repository as backup
   - Regular commits

3. **Assets Backups**
   - Store images on CDN
   - Consider S3 for media

## Security Hardening

1. **HTTPS**
   - Auto-enabled on Vercel
   - Self-hosted: use Let's Encrypt

2. **Rate Limiting**
   - Implement on API routes
   - Use middleware

3. **Input Validation**
   - Validate with Zod
   - Sanitize HTML content

4. **API Key Security**
   - Never commit .env files
   - Rotate keys regularly

5. **Database Security**
   - Enable RLS policies
   - Use strong passwords
   - Limit IP access

## Monitoring & Logging

```tsx
// lib/logger.ts
export const logger = {
  info: (msg: string, data?: any) => {
    console.log(`[INFO] ${msg}`, data);
  },
  error: (msg: string, error?: any) => {
    console.error(`[ERROR] ${msg}`, error);
  },
};
```

## Uptime & Health Checks

Setup monitoring:
- Uptime Robot (free)
- Pingdom
- New Relic
- Datadog

## Auto-scaling

If self-hosted:
- Use load balancer
- Database read replicas
- Redis caching layer

---

**Ready to deploy? Choose Vercel for simplicity, Docker for control! 🚀**
