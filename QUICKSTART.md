# Quick Start Guide

## 🚀 Get Started in 30 Seconds

### Method 1: No Installation (Instant Start)

**Just double-click `index.html`** - The website will open in your default browser!

That's it! No installation, no build process, no configuration needed.

---

### Method 2: With Development Server (Recommended for Development)

If you want automatic browser refresh when you make changes:

1. **Install Node.js** (if you don't have it)
   - Download from [nodejs.org](https://nodejs.org/)
   - Version 14 or higher

2. **Open terminal in this folder and run:**
   ```bash
   npm install
   npm start
   ```

3. **Your browser will automatically open** to `http://localhost:8080`

4. **Make changes** - The browser will automatically refresh!

---

## 📝 Making Changes

### Edit Content
- **Homepage**: Edit `index.html`
- **About Page**: Edit `about.html`
- **Blog Page**: Edit `blog.html`
- **Projects**: Edit `projects.html`
- **Contact**: Edit `contact.html`

### Edit Styles
- **Design System**: `src/css/variables.css` (colors, spacing, fonts)
- **Main Styles**: `src/css/main.css`
- **Layout**: `src/css/layout.css`
- **Animations**: `src/css/animations.css`

### Edit Functionality
- **Main JS**: `src/js/main.js` (theme toggle, navigation, animations)
- **Forms**: `src/js/forms.js` (contact form validation)

---

## 🎨 Customization Tips

### Change Colors
Open `src/css/variables.css` and modify:
```css
--color-primary: #F5F5F0;        /* Your color here */
--color-accent: #9CA89B;         /* Your accent color */
```

### Change Site Name
1. Edit the header logo in each HTML file
2. Update the `<title>` tags

### Add Your Own Content
Replace the placeholder text in the HTML files with your own content about Nordic minimalism!

---

## 📦 Deployment

### GitHub Pages (Free Hosting)
1. Create a GitHub repository
2. Push your code
3. Go to Settings → Pages
4. Select "main" branch
5. Your site will be live at `username.github.io/repo-name`

### Any Web Host
Upload all files to your web host - no special configuration needed!

---

## ❓ Troubleshooting

**Styles not loading?**
- Make sure you're viewing the file through a server (use Method 2) or the file paths are correct

**JavaScript not working?**
- Check the browser console (F12) for errors
- Make sure files in `src/js/` are accessible

**Forms not working?**
- The contact form uses client-side validation only
- To actually send emails, you'll need to connect it to a backend service

---

## 📚 Learn More

Read the full [README.md](README.md) for:
- Complete documentation
- Design system details  
- Docker deployment
- Contributing guidelines

---

**Enjoy building with Nordic Minimalism! 🇩🇰 🇸🇪 🇳🇴 🇫🇮 🇮🇸**

