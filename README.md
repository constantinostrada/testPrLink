# Pr-Link-task-test

A production-ready boilerplate project built with HTML, CSS, and JavaScript following modern web development best practices.

## Features

- 📦 Clean project structure
- 🎨 Modern CSS with custom properties
- ⚡ Vanilla JavaScript (ES6+)
- 🔧 ESLint & Stylelint for code quality
- 💅 Prettier for consistent formatting
- 🏗️ Build scripts for production
- 📱 Responsive design ready
- ♿ Accessibility features included

## Project Structure

```
.
├── src/
│   ├── index.html          # Main HTML file
│   ├── css/
│   │   ├── main.css        # Main stylesheet
│   │   ├── variables.css   # CSS custom properties
│   │   ├── reset.css       # CSS reset
│   │   └── components/     # Component styles
│   ├── js/
│   │   ├── main.js         # Main JavaScript entry point
│   │   ├── utils/          # Utility functions
│   │   └── components/     # JavaScript components
│   └── assets/
│       ├── images/         # Image files
│       └── fonts/          # Font files
├── dist/                   # Production build output
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server with live reload:
```bash
npm start
```

The application will open at `http://localhost:8080`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

This will generate minified CSS and JavaScript files in the `dist/` directory.

## Available Scripts

- `npm start` - Start development server with live reload
- `npm run build` - Build for production
- `npm run lint` - Lint JavaScript and CSS files
- `npm run lint:js` - Lint JavaScript files only
- `npm run lint:css` - Lint CSS files only
- `npm run format` - Format all files with Prettier
- `npm run format:check` - Check if files are formatted correctly

## Code Quality

This project uses:
- **ESLint** for JavaScript linting
- **Stylelint** for CSS linting
- **Prettier** for code formatting
- **EditorConfig** for consistent coding styles

## Browser Support

This project supports all modern browsers:
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

Your Name

## Acknowledgments

Built with modern web development best practices.
