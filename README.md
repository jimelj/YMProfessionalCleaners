# YM Professional Cleaners Website

A modern, responsive website for YM Professional Cleaners featuring an interactive cost estimator and admin panel for pricing management.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/YMProfessionalCleaners.git
cd YMProfessionalCleaners
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and set your admin password
```

4. Start development server:
```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header
│   ├── Footer.jsx     # Site footer
│   ├── Hero.jsx        # Homepage hero section
│   ├── Services.jsx   # Services overview
│   ├── CostEstimator.jsx # Interactive pricing calculator
│   ├── WhyChooseUs.jsx # Benefits section
│   └── CallToAction.jsx # CTA sections
├── pages/              # Page components
│   ├── Home.jsx        # Homepage
│   ├── ServicesPage.jsx # Services page
│   ├── About.jsx       # About page
│   ├── Contact.jsx     # Contact page
│   └── Admin.jsx       # Admin dashboard
├── utils/              # Utility functions
│   ├── storage.js      # LocalStorage management
│   └── pricingCalculator.js # Pricing logic
├── App.jsx             # Main app component
└── main.jsx           # Application entry point
```

## 🔐 Admin Panel

Access the admin panel at `/admin` to manage pricing settings:

- **URL**: `http://localhost:5173/admin`
- **Password**: Set in `.env` file as `VITE_ADMIN_PASSWORD`

### Admin Features
- Adjust base rates (per square foot, bedroom, bathroom)
- Modify service type multipliers
- Set frequency discounts
- Configure add-on prices
- Export/import settings
- Real-time pricing updates

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  primary: '#2C6B7F',           // Main brand color
  'primary-dark': '#1E4A5A',    // Darker variant
  accent: '#7DD3C0',            // Accent color
}
```

### Adding Services
1. Edit `src/components/Services.jsx` for homepage overview
2. Update `src/pages/ServicesPage.jsx` for detailed descriptions
3. Modify pricing logic in `src/utils/pricingCalculator.js`

### Contact Information
Update contact details in:
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/components/Header.jsx`

## 🚀 Deployment

### Netlify (Recommended)
1. Build the project: `npm run build`
2. Drag the `dist` folder to Netlify
3. Your site will be live instantly!

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically deploy on push

### Traditional Hosting
1. Run `npm run build`
2. Upload contents of `dist` folder to your web server
3. Configure server for SPA routing (see deployment guide)

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_ADMIN_PASSWORD=your-secure-password-here
```

**Important**: Only variables prefixed with `VITE_` are exposed to the client.

## 📱 Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Interactive cost estimator
- ✅ Admin panel for pricing management
- ✅ Contact forms
- ✅ SEO optimized
- ✅ Fast loading times
- ✅ Modern UI with smooth animations

## 🛡️ Security Notes

- Admin password is stored in environment variables
- No sensitive data is exposed in the client bundle
- For production, consider implementing backend authentication

## 📞 Support

For questions or support:
- Email: ymprofessionalcleaningsc@gmail.com
- Phone: 848-203-2488

## 📄 License

© 2025 YM Professional Cleaners. All rights reserved.