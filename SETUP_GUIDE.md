# 🚀 SETUP GUIDE - VS CODE

## Step-by-Step Instructions for VS Code

### 1️⃣ Prerequisites

Before starting, make sure you have:
- ✅ **Node.js** installed (v14 or higher) - Download from https://nodejs.org/
- ✅ **VS Code** installed - Download from https://code.visualstudio.com/
- ✅ **Git** (optional but recommended)

These commands are for Windows PowerShell. In other shells, use `npm` in place of `npm.cmd`.

To check if Node.js is installed, open terminal and run:
```powershell
node --version
npm.cmd --version
```

### 2️⃣ Open the Project in VS Code

**Method 1: Using VS Code directly**
1. Open VS Code
2. Click `File` → `Open Folder`
3. Navigate to the folder containing `package.json`
4. Click `Select Folder`

**Method 2: Using Terminal**
```bash
code .
```

### 3️⃣ Install Dependencies

Once the project is open in VS Code:

1. **Open the integrated terminal**:
   - Press `` Ctrl + ` `` (backtick) or
   - Go to `Terminal` → `New Terminal`

2. **Install all packages**:
   ```powershell
   npm.cmd ci
   ```

   Wait for all dependencies to download. This may take 1-2 minutes.

### 4️⃣ Start Development Server

In the terminal, run:
```powershell
npm.cmd start
```

- The app will automatically open in your browser at `http://localhost:3000`
- Any changes you make will automatically refresh the page

### 5️⃣ Recommended VS Code Extensions

Install these extensions for better development experience:

1. **ES7+ React/Redux/React-Native snippets** - dsznajder.es7-react-js-snippets
2. **Prettier - Code formatter** - esbenp.prettier-vscode
3. **Auto Rename Tag** - formulahendry.auto-rename-tag
4. **Bracket Pair Colorizer** - CoenraadS.bracket-pair-colorizer-2
5. **Path Intellisense** - christian-kohler.path-intellisense

To install:
- Press `Ctrl+Shift+X` to open Extensions
- Search for each extension
- Click `Install`

### 6️⃣ Project File Structure Explained

```
portfolio-project/
│
├── public/                 # Static files
│   └── index.html         # Main HTML file
│
├── src/                   # Source code
│   ├── components/        # React components
│   │   └── Skills.js     # Technical skills section
│   │
│   ├── App.js            # Main App component
│   ├── App.css           # Main styles
│   ├── index.js          # Entry point
│   └── index.css         # Base styles
│
├── package.json          # Dependencies & scripts
├── .gitignore           # Git ignore rules
└── README.md            # Project documentation
```

### 7️⃣ Customization Checklist

Follow this checklist to personalize your portfolio:

#### 📝 Text Content
- [ ] Update your name, bio, projects, and footer in `src/App.js`
- [ ] Add your skills in `src/components/Skills.js`

#### 🎨 Visual Elements
- [ ] Update the featured project image imports in `src/App.js`
- [ ] Update color scheme in `App.css` (if desired)
- [ ] Update favicon in `public/` folder

#### 🔗 Links
- [ ] Update project and profile links in `src/App.js`

### 8️⃣ Common VS Code Shortcuts

- **Save file**: `Ctrl + S`
- **Format document**: `Shift + Alt + F`
- **Open terminal**: `` Ctrl + ` ``
- **Go to file**: `Ctrl + P`
- **Search in project**: `Ctrl + Shift + F`
- **Split editor**: `Ctrl + \`
- **Toggle sidebar**: `Ctrl + B`

### 9️⃣ Making Changes

1. **Edit a file** in VS Code
2. **Save** the file (`Ctrl + S`)
3. **Browser automatically refreshes** showing your changes
4. If it doesn't refresh, check the terminal for errors

### 🔟 Building for Production

When you're ready to deploy:

```bash
npm.cmd run build
```

This creates a `build/` folder with optimized files ready for deployment.

### 🎯 Quick Edits Guide

#### Change the Logo Text
**File**: `src/App.js`
```jsx
<div className="logo">
  Portfolio.  {/* ← Change this */}
</div>
```

#### Change Hero Title
**File**: `src/App.js`
```jsx
<motion.h1 variants={reveal}>I’m Muhammad <em>Firdaus.</em></motion.h1>
```

#### Update Color Theme
**File**: `src/App.css`
```css
:root {
  --primary: #ff6b35;    /* ← Change to your color */
  --secondary: #f7931e;  /* ← Change to your color */
  --accent: #c1121f;     /* ← Change to your color */
}
```

### ⚠️ Troubleshooting

**Problem**: PowerShell reports that `npm.ps1` cannot be loaded because running scripts is disabled.

Run `npm.cmd ci` to install dependencies and `npm.cmd start` to start the app.

**Problem**: Port 3000 already in use
**Solution**: 
- Kill the process using port 3000, or
- The app will prompt you to use a different port

**Problem**: Changes not showing
**Solution**:
1. Save the file (`Ctrl + S`)
2. Check terminal for errors
3. Try refreshing browser manually
4. Restart the dev server with `Ctrl + C`, then `npm.cmd start`

**Problem**: Syntax error
**Solution**:
- Check the terminal for the exact error location
- VS Code will underline errors in red
- Make sure all brackets and parentheses are closed

### 📚 Learning Resources

- **React Docs**: https://react.dev/
- **Framer Motion**: https://www.framer.com/motion/
- **CSS Tricks**: https://css-tricks.com/
- **MDN Web Docs**: https://developer.mozilla.org/

### 🎓 Next Steps

1. Complete all items in the customization checklist
2. Add your actual projects with real links
3. Test on different screen sizes
4. Deploy to Netlify, Vercel, or GitHub Pages
5. Share your portfolio!

### 🆘 Need Help?

If you get stuck:
1. Check the terminal for error messages
2. Search the error on Google or Stack Overflow
3. Read the README.md file
4. Check the React documentation

---

**Good luck with your portfolio! 🚀**
