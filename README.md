# Nordic Minimalism

A website exploring the history and aesthetics of Nordic Minimalism, built with the principles of Nordic design—simplicity, functionality, and beauty.

![Nordic Minimalism](https://img.shields.io/badge/Design-Nordic%20Minimalism-9CA89B?style=flat-square)
![Eleventy](https://img.shields.io/badge/Built%20with-Eleventy-000000?style=flat-square&logo=eleventy)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

## ✨ Overview

This project demonstrates Nordic Minimalism principles through both content and execution. The website explores the rich history of Scandinavian design while embodying its core values: simplicity, functionality, natural materials, and light.

### Design Philosophy

- **Form Follows Function** - Every element serves a clear purpose
- **Light & Space** - Maximizing natural light and breathing room
- **Natural Materials** - Drawing inspiration from the Nordic landscape
- **Neutral Palette** - Calm, timeless colors that recede, letting content shine
- **Quality Over Quantity** - Few elements, each carefully considered
- **Sustainability** - Built for longevity and minimal resource consumption

## 🎨 Features

### Design

- 🎨 **Nordic Color Palette** - Warm whites, soft grays, sage green, natural wood tones
- 📐 **Clean Typography** - Inter font family with generous spacing
- 🌓 **Dark Mode** - Seamless theme switching with localStorage persistence
- 📱 **Responsive Design** - Mobile-first approach, beautiful on all devices
- ♿ **Accessible** - Semantic HTML, proper ARIA labels, keyboard navigation
- ✨ **Subtle Animations** - Gentle scroll reveals and transitions

### Technical

- 🎨 **Pure HTML/CSS/JS** - No build process, works directly in browser
- 🎯 **CSS Custom Properties** - Maintainable design system
- 📱 **Responsive Design** - Mobile-first approach
- 🚀 **Live Server** - Development server with hot reload
- 🔄 **GitHub Pages Ready** - Deploy with a simple push
- 📊 **Optimized Performance** - Fast page loads, minimal dependencies

### Content

- 📝 **Blog Section** - Journal entries about Nordic design
- 🎯 **Project Showcase** - Detailed case studies
- 📧 **Contact Form** - Client-side validation
- 🔍 **SEO Optimized** - Proper meta tags, semantic markup
- 📄 **Static Pages** - Easy to edit HTML files

## 🚀 Quick Start

### Prerequisites

- Node.js 14.x or higher (optional - only needed for development server)
- npm (optional - for easy development)
- Any web browser

### Option 1: Direct Access (No Installation)

Simply open `index.html` in your web browser. No installation or build process required!

### Option 2: Development Server (Recommended)

1. **Clone the repository**

```bash
git clone https://github.com/username/NordicMin.git
cd NordicMin
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm start
# or
npm run dev
```

4. **The site will automatically open in your browser**

```
http://localhost:8080
```

The development server includes live reload - changes to files will automatically refresh the browser.

## 📝 Development

### Available Scripts

```bash
npm start        # Start development server with auto-open and live reload
npm run dev      # Same as start
npm run serve    # Start server without auto-opening browser
```

### Editing Content

All files are static HTML/CSS/JS - no build process required:

- **HTML Pages**: Edit `index.html`, `about.html`, `blog.html`, `projects.html`, `contact.html`
- **Styles**: Modify files in `src/css/`
- **Scripts**: Edit files in `src/js/`
- **Images**: Add to `src/images/`

### Docker Development

#### Development with Hot Reload

```bash
# Using Make
make docker-dev

# Or using Docker Compose directly
docker-compose --profile dev up
```

#### Production Build

```bash
# Using Make
make docker-prod

# Or using Docker Compose directly
docker-compose --profile prod up -d
```

#### View Logs

```bash
make docker-logs
# or
docker-compose logs -f
```

#### Stop and Clean Up

```bash
make docker-stop          # Stop containers
make docker-clean         # Remove containers and images
```

## 📁 Project Structure

```
NordicMin/
├── index.html              # Homepage
├── about.html              # About/History page
├── blog.html               # Blog listing page
├── projects.html           # Projects listing page
├── contact.html            # Contact page
├── src/
│   ├── css/                # Stylesheets
│   │   ├── main.css        # Main stylesheet (imports all others)
│   │   ├── variables.css   # Design tokens & CSS custom properties
│   │   ├── reset.css       # CSS reset
│   │   ├── base.css        # Base typography & elements
│   │   ├── layout.css      # Layout components & grid
│   │   ├── animations.css  # Scroll animations & transitions
│   │   └── components/
│   │       └── form.css    # Form styles
│   ├── js/                 # JavaScript files
│   │   ├── main.js         # Theme toggle, navigation, animations
│   │   └── forms.js        # Form validation
│   ├── images/             # Images and assets
│   ├── fonts/              # Custom fonts (if any)
│   ├── blog/               # Blog content (markdown - for reference)
│   ├── projects/           # Project content (markdown - for reference)
│   ├── robots.txt          # SEO robots file
│   └── favicon.ico         # Site favicon
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions workflow
├── package.json            # Dependencies and scripts
├── LICENSE                 # MIT License
├── CONTRIBUTING.md         # Contribution guidelines
└── README.md               # This file
```

## 🎨 Design System

### Color Palette

```css
/* Light Mode */
--color-primary: #F5F5F0;        /* Warm White */
--color-secondary: #E8E6E1;      /* Light Gray */
--color-accent: #9CA89B;         /* Sage Green */
--color-dark: #2C2C2C;           /* Charcoal */
--color-text: #3A3A3A;           /* Dark Gray */
--color-background: #FFFFFF;      /* Pure White */
```

### Typography

- **Font Family**: Inter (Google Fonts)
- **Base Size**: 16px (1rem)
- **Scale**: Modular scale with golden ratio
- **Weights**: 300 (Light), 400 (Normal), 500 (Medium), 600 (Semibold)

### Spacing

Based on 8px grid system:
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px
- `3xl`: 64px
- `4xl`: 96px
- `5xl`: 128px

## 🔧 Configuration

### Site Configuration

Edit `src/_data/site.json`:

```json
{
  "title": "Your Site Title",
  "description": "Your description",
  "author": "Your Name",
  "email": "your@email.com",
  "url": "https://yourdomain.com",
  "social": {
    "github": "https://github.com/username",
    "linkedin": "https://linkedin.com/in/username"
  }
}
```

### Eleventy Configuration

Key configurations in `.eleventy.js`:

- **Collections**: blog, projects, featured
- **Filters**: Date formatting, excerpts, reading time
- **Markdown**: markdown-it with anchors plugin
- **Passthrough**: CSS, JS, images, fonts

## 📦 Deployment

### GitHub Pages (Recommended)

1. **Enable GitHub Pages** in repository settings
2. **Push to main branch** - GitHub Actions will automatically build and deploy
3. **Custom domain** (optional): Add CNAME record and file to `src/`

The workflow is already configured in `.github/workflows/deploy.yml`.

### Manual Deployment

```bash
# Build for production
npm run build

# Deploy _site directory to your hosting provider
# (Netlify, Vercel, AWS S3, etc.)
```

### Docker Deployment

```bash
# Build production image
docker build -t nordic-minimalism .

# Run container
docker run -p 80:80 nordic-minimalism
```

## 📚 Content Management

### Adding a Blog Post

1. Create a new markdown file in `src/blog/`
2. Add frontmatter:

```markdown
---
layout: post.njk
title: "Your Post Title"
description: "Post description"
date: 2024-01-15
tags:
  - blog
  - your-tag
---

Your content here...
```

### Adding a Project

1. Create a new markdown file in `src/projects/`
2. Add frontmatter:

```markdown
---
layout: project.njk
title: "Project Name"
description: "Project description"
date: 2024-01-15
featured: true
status: active
tags:
  - projects
  - technology
image: /images/projects/project-name.jpg
github: https://github.com/user/repo
demo: https://demo-url.com
---

Your project details here...
```

## 🛠️ Troubleshooting

### Build Fails with Module Not Found

```bash
# Clean install dependencies
rm -rf node_modules package-lock.json
npm install
```

### Styles Not Updating in Development

```bash
# Clear cache and restart
npm run clean
npm run dev
```

### Images Not Loading

Check that image paths use the `baseUrl` filter:

```njk
{{ '/images/photo.jpg' | baseUrl }}
```

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Nordic Design Movement** - Inspiration and design principles
- **Eleventy** - Powerful static site generator
- **Inter Font** - Beautiful typography by Rasmus Andersson
- **GitHub** - Hosting and CI/CD
- **All Nordic Designers** - For decades of beautiful, functional design

## 📧 Contact

- **Email**: hello@nordicmin.design
- **Website**: [https://nordicmin.design](https://nordicmin.design)
- **GitHub**: [@username](https://github.com/username)

## 🌟 About Nordic Minimalism

Nordic Minimalism emerged from the harsh northern climates of Scandinavia, where long, dark winters necessitated interiors that maximized light and warmth. This practical necessity evolved into a sophisticated design philosophy emphasizing:

- **Functionality** - Form serves purpose
- **Simplicity** - Reduction reveals essence
- **Natural Materials** - Wood, stone, wool, linen
- **Light** - Precious resource to be maximized
- **Quality** - Investment in longevity
- **Sustainability** - Respect for resources

This website explores that rich history while embodying those timeless principles.

---

**Built with ❤️ and the principles of Nordic Minimalism**

