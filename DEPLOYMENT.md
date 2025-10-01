# Deployment Guide - YM Professional Cleaners

This guide covers deploying the YM Professional Cleaners website to various hosting platforms.

## 🚀 Quick Deploy Options

### Option 1: Netlify (Recommended - Free)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login
   - Drag and drop the `dist` folder
   - Your site is live instantly!

3. **Custom domain (optional):**
   - In Netlify dashboard → Site settings → Domain management
   - Add your custom domain
   - Update DNS settings at your domain registrar

### Option 2: Vercel (Free)

1. **Connect GitHub:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Import your repository

2. **Configure build:**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Vercel will auto-deploy on every push

### Option 3: GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to package.json:**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run build
   npm run deploy
   ```

## 🔧 Environment Setup

### For Production Deployment

1. **Set environment variables on your hosting platform:**

   **Netlify:**
   - Site settings → Environment variables
   - Add: `VITE_ADMIN_PASSWORD` = your secure password

   **Vercel:**
   - Project settings → Environment variables
   - Add: `VITE_ADMIN_PASSWORD` = your secure password

2. **Build and deploy:**
   ```bash
   npm run build
   # Deploy the dist folder
   ```

## 🛡️ Security Considerations

### Admin Password
- ✅ Password is stored in environment variables
- ✅ Not exposed in the repository
- ✅ Can be changed without code changes

### For Enhanced Security:
- Consider implementing backend authentication
- Use JWT tokens for session management
- Add rate limiting for admin access

## 📱 Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All pages are accessible
- [ ] Cost estimator works
- [ ] Admin panel is accessible at `/admin`
- [ ] Admin login works with environment password
- [ ] Contact forms function properly
- [ ] Mobile responsiveness works
- [ ] Phone numbers are clickable on mobile

## 🔄 Updating the Website

### For Netlify:
1. Make changes to your code
2. Run `npm run build`
3. Drag and drop the new `dist` folder to Netlify

### For Vercel:
1. Push changes to GitHub
2. Vercel automatically rebuilds and deploys

### For GitHub Pages:
1. Make changes to your code
2. Run `npm run build`
3. Run `npm run deploy`

## 🐛 Troubleshooting

### Common Issues:

**Issue: Admin panel not working**
- Check environment variable is set correctly
- Verify password matches environment variable
- Clear browser cache

**Issue: Routing doesn't work (404 on refresh)**
- For Netlify: Add `_redirects` file in `public/` folder:
  ```
  /* /index.html 200
  ```
- For Apache: Add `.htaccess` file:
  ```apache
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
  ```

**Issue: Images not loading**
- Check file paths are correct
- Ensure images are in the `public/` folder
- Verify build process copied all assets

## 📊 Performance Optimization

### Before Deployment:
- Run `npm run build` to create optimized production build
- Check bundle size is reasonable
- Test on different devices and browsers

### After Deployment:
- Test loading speed
- Check mobile performance
- Verify all features work correctly

## 🔗 Useful Links

- [Netlify Documentation](https://docs.netlify.com)
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

## 📞 Support

For deployment issues:
- Email: ymprofessionalcleaningsc@gmail.com
- Phone: 848-203-2488
