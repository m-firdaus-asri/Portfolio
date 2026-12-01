# Portfolio Website - React.js

A modern, unique portfolio website built with React.js featuring smooth animations and a distinctive design aesthetic.

## 🎨 Design Features

- **Unique Color Palette**: Warm orange/red gradient theme with dark backgrounds
- **Custom Typography**: Playfair Display for headings, DM Sans for body text, JetBrains Mono for code
- **Smooth Animations**: Framer Motion for fluid page transitions and micro-interactions
- **Custom Cursor**: Interactive cursor effect (desktop only)
- **Grain Texture**: Subtle texture overlay for depth
- **Responsive Design**: Fully responsive across all devices

## 📁 Project Structure

```
portfolio-project/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Skills.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

Open a terminal in the folder containing `package.json`. In Windows PowerShell, run:

```powershell
npm.cmd ci
npm.cmd start
```

On macOS, Linux, or Windows Command Prompt, use `npm ci` and `npm start`.
After the app compiles, open `http://localhost:3000`.

## 🛠️ Customization

### Update Personal Information

1. **App.js** - Update your introduction, bio, projects, profile links, and footer.
2. **Skills.js** - Update your skills and their logos.

### Change Colors

Edit the CSS variables in `src/App.css`:

```css
:root {
  --primary: #ff6b35;      /* Main accent color */
  --secondary: #f7931e;    /* Secondary accent */
  --accent: #c1121f;       /* Tertiary accent */
  --dark: #0a0e27;         /* Background dark */
  --darker: #05070f;       /* Background darker */
  --light: #fef5ef;        /* Text light */
  --cream: #f4e8d8;        /* Text cream */
}
```

### Update Project Images

Store project images in `src/assets/projects/` and import them in `src/App.js`. The featured project uses the `imanGrowScreenshot` and `imanGrowLogo` imports.

## 📦 Dependencies

- **react**: ^18.2.0
- **react-dom**: ^18.2.0
- **framer-motion**: ^10.16.4 - For animations
- **react-scripts**: 5.0.1 - Build tools

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.
In Windows PowerShell, use `npm.cmd run build`.

### Deploy Options

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repo
- **GitHub Pages**: Use `gh-pages` package
- **Heroku**: Deploy with buildpack

## 📱 Pages Included

1. **Home** - Hero section with introduction
2. **About** - Personal bio and statistics
3. **Skills** - Technical skills organized by category
4. **Projects** - Portfolio of work with links
5. **Contact** - Contact form and social links

## 🎯 Features

- ✅ Single Page Application (SPA)
- ✅ Smooth page transitions
- ✅ Mobile-responsive navigation
- ✅ Interactive animations
- ✅ Contact form
- ✅ Social media integration
- ✅ Custom cursor effect
- ✅ Grain texture overlay
- ✅ Gradient backgrounds

## 🔧 Troubleshooting

**Issue**: PowerShell reports that running scripts is disabled
- **Solution**: Use `npm.cmd ci` to install dependencies and `npm.cmd start` to start the app.

**Issue**: Page doesn't load
- **Solution**: Make sure you're in the correct directory and port 3000 is available

**Issue**: Animations not working
- **Solution**: Install the project dependencies using the commands in Getting Started.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

Replace with your contact information:
- Email: your.email@example.com
- LinkedIn: linkedin.com/in/yourprofile
- GitHub: github.com/yourprofile

---

**Made with ❤️ using React.js**
