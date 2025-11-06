# Software Development Prompt Generator

A React-based web application that generates customized, professional software development prompts for AI assistants. Fill out a comprehensive form with your project requirements and get a tailored prompt that ensures high-quality, production-ready code.

## Features

- 📋 **Comprehensive Form** - Project overview, functional/non-functional requirements, technical constraints
- 🎯 **Smart Customization** - Adaptive timelines and recommendations based on project size and priorities
- 💾 **Export Options** - Copy to clipboard or download as .md file
- 🔄 **Dynamic Adaptations** - Architecture suggestions that scale from monolithic to microservices
- 🎨 **Modern UI** - Clean, responsive design with color-coded sections

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Visual Studio Code** (recommended) - [Download here](https://code.visualstudio.com/)
- **Git** - [Download here](https://git-scm.com/)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone [your-repository-url]
cd jobApply
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Lucide React Icons
```bash
npm install lucide-react
```

### 4. Setup Tailwind CSS
Install Tailwind CSS v3 (important - v4 is not compatible):
```bash
npm install -D tailwindcss@^3.4.0 postcss autoprefixer
```

Initialize Tailwind configuration:
```bash
npx tailwindcss init -p
```

This creates two files:
- `tailwind.config.js`
- `postcss.config.js`

### 5. Configure Tailwind
The `tailwind.config.js` should automatically be configured correctly, but verify it looks like this:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 6. Update CSS File
Replace the content in `src/index.css` with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### 7. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

## Project Structure

```
jobApply/
├── public/
├── src/
│   ├── App.jsx              # Main React component with the form
│   ├── index.css            # Tailwind CSS imports and base styles
│   └── main.jsx             # React entry point
├── index.html
├── package.json
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── vite.config.js           # Vite configuration
└── README.md
```

## Usage

1. **Fill out the form** with your project details:
   - Project Overview (name, purpose, users, context)
   - Functional Requirements (features, workflows, data management)
   - Non-Functional Requirements (performance, security, scalability)
   - Technical Constraints (tech stack, platform, compliance)
   - Project Configuration (size, methodology, deployment)

2. **Click "Generate Prompt"** to create your customized development prompt

3. **Copy or Download** the generated prompt to use with any AI assistant

## Troubleshooting

### Common Issues

**1. Tailwind styles not working:**
- Ensure you're using Tailwind v3, not v4
- Check that `src/index.css` has the correct `@tailwind` directives
- Restart the dev server: `Ctrl+C` then `npm run dev`

**2. "Module not found" errors:**
```bash
npm install
npm install lucide-react
```

**3. Port already in use:**
- The terminal will show an alternative port
- Or specify a different port: `npm run dev -- --port 3001`

**4. npx commands failing:**
```bash
# Clear npm cache
npm cache clean --force

# Try the command again
npx tailwindcss init -p
```

**5. Rolldown-Vite compatibility issues:**
- If prompted about rolldown-vite during setup, select "No" for better compatibility with Tailwind

### Checking Your Setup

Verify everything is working:
```bash
# Check Node/npm versions
node --version  # Should be 16+
npm --version

# Check if Tailwind is installed
ls node_modules/.bin | grep tailwind

# Check package.json for dependencies
cat package.json
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### VS Code Extensions (Recommended)

- **ES7+ React/Redux/React-Native snippets**
- **Prettier - Code formatter**
- **Tailwind CSS IntelliSense**
- **Auto Rename Tag**
- **GitLens**

## Building for Production

```bash
npm run build
```

The build files will be in the `dist/` directory.

## Deployment

You can deploy this application to:

- **Netlify**: Drag and drop the `dist/` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use GitHub Actions for deployment
- **Firebase Hosting**: Use Firebase CLI

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Ensure all prerequisites are installed correctly
3. Verify you're using the correct versions (Node 16+, Tailwind v3)
4. Create an issue in the GitHub repository with detailed error information

---

**Note:** This application generates prompts for AI assistants but does not include AI functionality itself. The generated prompts can be used with Claude, ChatGPT, or any other AI development assistant.