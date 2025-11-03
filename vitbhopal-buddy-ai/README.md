# VIT Bhopal University - Virtual Assistant

## Overview

An intelligent virtual assistant web application developed for VIT Bhopal University to provide instant information and support to students, faculty, and prospective students. The application features a modern, responsive interface built with React and TypeScript, offering an intuitive chat experience for accessing university resources and information.

## Features

- 🤖 Interactive chat interface for real-time assistance
- 📱 Fully responsive design for mobile and desktop
- 🎨 Modern UI with VIT Bhopal branding
- ⚡ Fast and efficient performance with Vite
- 🔒 Secure and reliable backend integration
- 🎯 Comprehensive information about university services

## Technologies Used

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Next-generation build tool
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality component library
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching and state management

### Key Dependencies
- Form handling with React Hook Form
- UI components from Radix UI
- Markdown support with react-markdown
- Toast notifications with Sonner
- Date utilities with date-fns

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vitbhopal-buddy-ai
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```
vitbhopal-buddy-ai/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── lib/            # Utility functions
│   ├── hooks/          # Custom React hooks
│   └── App.tsx         # Main application component
├── public/             # Static assets
└── index.html          # HTML entry point
```

## Development Guidelines

- Follow TypeScript best practices
- Use functional components with hooks
- Maintain component modularity
- Follow the established code style
- Write meaningful commit messages

## Building for Production

To create a production build:

```bash
npm run build
```

The optimized files will be generated in the `dist` directory.

## Deployment

The application can be deployed to various hosting platforms:

- **Vercel**: Connect your repository and deploy automatically
- **Netlify**: Drag and drop the `dist` folder or use CLI
- **Traditional Hosting**: Upload the `dist` folder contents

## Contributing

This project was developed for VIT Bhopal University. For any suggestions or improvements, please contact the development team.

## License

© 2025 VIT Bhopal University. All rights reserved.

## Contact

For technical support or inquiries:
- Website: https://vitbhopal.ac.in
- Email: info@vitbhopal.ac.in

