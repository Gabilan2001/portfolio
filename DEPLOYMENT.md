# Deployment Guide

This guide covers deploying the Portfolio Management System to production.

## Recommended Stack

| Service | Platform | Purpose |
|---------|----------|---------|
| Frontend | Vercel / Netlify | React static site |
| Backend | Render / Railway | Node.js API |
| Database | MongoDB Atlas | Cloud database |
| Storage | Cloudinary | Image & file storage |

---

## 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a cluster
2. Create a database user with read/write permissions
3. Whitelist IP addresses (use `0.0.0.0/0` for cloud deployment)
4. Get your connection string:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

---

## 2. Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com)
2. Go to Dashboard → API Keys
3. Copy: Cloud Name, API Key, API Secret

---

## 3. Backend Deployment (Render)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio management system"
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [Render](https://render.com) → New → Web Service
2. Connect your GitHub repository
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node

### Step 3: Environment Variables (Render Dashboard)

```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=generate_a_long_random_string_here
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=dqhzricte
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
ADMIN_EMAIL=sivanesangabilan2001@gmail.com
ADMIN_PASSWORD=YourSecurePassword123!
CLIENT_URL=https://your-frontend.vercel.app
```

### Step 4: Seed Production Database

Run locally pointing to production DB, or use Render Shell:

```bash
npm run seed
```

Your API will be at: `https://your-app.onrender.com`

---

## 4. Frontend Deployment (Vercel)

### Step 1: Deploy on Vercel

1. Go to [Vercel](https://vercel.com) → New Project
2. Import your GitHub repository
3. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Step 2: Environment Variables (Vercel Dashboard)

```
VITE_API_URL=https://your-app.onrender.com/api
```

### Step 3: Deploy

Click Deploy. Your site will be at: `https://your-portfolio.vercel.app`

---

## 5. Post-Deployment Checklist

- [ ] Update `CLIENT_URL` in backend to your Vercel URL
- [ ] Run database seed on production
- [ ] Login to admin panel and change default password
- [ ] Upload profile photo via Admin → Profile
- [ ] Upload CV PDF via Admin → Profile
- [ ] Add project cover images via Admin → Projects
- [ ] Test contact form submission
- [ ] Verify dark/light mode works
- [ ] Test on mobile devices

---

## 6. Custom Domain (Optional)

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `sivanesangabilan.dev`)
3. Update DNS records as instructed

### Render
1. Go to Service Settings → Custom Domains
2. Add domain and configure DNS

Update environment variables with new URLs after domain setup.

---

## 7. Security Best Practices

1. **Never commit `.env` files** — they're in `.gitignore`
2. **Use strong JWT secret** — at least 32 random characters
3. **Change default admin password** immediately
4. **Restrict MongoDB IP whitelist** in production if possible
5. **Enable HTTPS** — automatic on Vercel and Render
6. **Rotate Cloudinary API keys** periodically

---

## 8. Troubleshooting

### CORS Errors
Ensure `CLIENT_URL` in backend matches your frontend URL exactly (no trailing slash).

### MongoDB Connection Failed
- Check IP whitelist in Atlas
- Verify connection string includes database name (`/portfolio`)
- Ensure username/password are URL-encoded if they contain special characters

### Images Not Uploading
- Verify Cloudinary credentials
- Check file size (max 10MB)
- Ensure backend has multipart form support

### Admin Login Not Working
- Re-run seed script: `npm run seed`
- Check `ADMIN_EMAIL` and `ADMIN_PASSWORD` in backend env

---

## Environment Variables Reference

### Backend
| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 5000) |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret for signing JWT tokens |
| JWT_EXPIRE | Token expiration (e.g., 7d) |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |
| ADMIN_EMAIL | Default admin email for seed |
| ADMIN_PASSWORD | Default admin password for seed |
| CLIENT_URL | Frontend URL for CORS |

### Frontend
| Variable | Description |
|----------|-------------|
| VITE_API_URL | Backend API base URL |

---

## Monitoring

- **Render:** Built-in logs and metrics
- **Vercel:** Analytics dashboard
- **MongoDB Atlas:** Database metrics and alerts
- **Admin Panel:** Built-in analytics for visitors, project views, blog views

Your portfolio is now live and fully manageable from the admin dashboard!
