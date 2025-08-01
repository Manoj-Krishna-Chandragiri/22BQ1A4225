# 🔗 URL Shortener - Frontend

**Developer**: Manoj Krishna Chandragiri (22BQ1A4225)  
**Email**: 22bq1a4225@vvit.net  
**Institution**: VVIT

## 🚀 React + Vite Frontend

This is the frontend application for the Custom URL Shortener project, built with React.js and Vite for optimal performance and development experience.

## ⚡ Tech Stack

- **React.js** - Frontend library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **ESLint** - Code linting

## 🛠 Available Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 📁 Project Structure

```
src/
├── api/           # API service functions
├── assets/        # Static assets (images, icons)
├── components/    # Reusable React components
├── pages/         # Page components
├── utils/         # Utility functions
├── App.jsx        # Main App component
└── main.jsx       # Application entry point
```

## 🔧 Development Setup

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## 📈 Features

- 🎨 Responsive design with Tailwind CSS
- 🔐 User authentication (Login/Register)
- ✂️ URL shortening interface
- 📊 Dashboard for managing URLs
- 📋 Copy-to-clipboard functionality
- 🔄 Real-time URL redirection

## 🌐 API Integration

The frontend communicates with the Node.js/Express backend through RESTful APIs for:
- User authentication
- URL creation and management
- Analytics and dashboard data

---

## 📝 Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

**Developed by**: Manoj Krishna Chandragiri  
**Roll No**: 22BQ1A4225  
**College**: VVIT
