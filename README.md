# GitHub Collaboration Frontend

A modern, responsive web application for AI-powered GitHub collaboration and code analysis.

## Features

- **Authentication**: User registration and login with JWT token management
- **Project Management**: Create, view, and manage GitHub projects
- **Code Analysis**: 
  - Code Review with AI-powered suggestions
  - Documentation Generation
  - Bug Detection
- **Repository Analysis**: Comprehensive analysis of entire GitHub repositories
- **Repository Browser**: Browse repository files and folders
- **GitHub Integration**: View your repositories and analyze them

## Tech Stack

- **React 18+** with TypeScript
- **Vite** for fast development and building
- **React Router v6** for routing
- **Zustand** for state management
- **TanStack Query** for server state management
- **Tailwind CSS** for styling
- **React Hook Form** + **Zod** for form validation
- **Axios** for HTTP requests

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Github-Collab-Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
src/
├── api/              # API client and endpoint functions
├── components/       # React components
│   ├── ui/          # Reusable UI components
│   ├── layout/      # Layout components
│   ├── auth/        # Authentication components
│   ├── projects/    # Project management components
│   ├── analysis/    # Code analysis components
│   ├── repository/  # Repository components
│   └── common/      # Common components
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── store/           # Zustand stores
├── routes/          # Route definitions
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
└── contexts/        # React contexts
```

## Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (default: http://localhost:8000)

## API Integration

The frontend integrates with the GitHub Collaboration Backend API. Make sure the backend is running and accessible at the configured `VITE_API_BASE_URL`.

### Authentication

- JWT tokens are stored in localStorage
- Tokens are automatically attached to API requests
- Protected routes require authentication

## Features in Detail

### Authentication
- User registration with email, password, and GitHub username
- Secure login with JWT token management
- Protected routes that require authentication
- Auto-redirect to login on token expiration

### Project Management
- Create projects linked to GitHub repositories
- View all user projects
- View project details and analysis history
- Project-based organization of analyses

### Code Analysis
- **Code Review**: Get AI-powered code reviews with suggestions
- **Documentation**: Generate comprehensive documentation
- **Bug Detection**: Detect potential bugs and security issues

### Repository Features
- **Full Repository Analysis**: Comprehensive analysis including code quality, security, and architecture
- **Repository Browser**: Navigate through repository files and folders
- **GitHub Repositories**: View and select from your GitHub repositories

## Architecture Diagrams

- Use Case Diagram: `docs/use-case-diagram.md`
- Data Flow Diagram: `docs/data-flow-diagram.md`
- Activity Diagram: `docs/activity-diagram.md`
- ER Diagram: `docs/er-diagram.md`

## References

- References (APA 7th): `docs/references.md`

## Development

### Code Style

- ESLint for linting
- Prettier for code formatting
- TypeScript for type safety

### Adding New Features

1. Create types in `src/types/`
2. Add API functions in `src/api/`
3. Create components in `src/components/`
4. Add pages in `src/pages/`
5. Update routes in `src/routes/AppRoutes.tsx`

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## License

MIT

