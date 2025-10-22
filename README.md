# CipherStudio — Online React IDE

A modern, full-featured React IDE built with Vite, featuring Monaco Editor integration, real-time collaboration, and a beautiful dark/light theme interface.

## 🚀 Features

- **Modern Code Editor**: Powered by Monaco Editor with syntax highlighting, IntelliSense, and advanced editing features
- **File Management**: Complete file explorer with create, delete, rename, and folder organization
- **Project Management**: Create, manage, and organize multiple React projects
- **Authentication**: Secure user authentication with JWT tokens
- **Real-time Collaboration**: Work on projects with team members
- **Theme Support**: Beautiful dark and light themes with smooth transitions
- **Responsive Design**: Fully responsive interface that works on all devices
- **Live Preview**: Real-time preview of your React applications
- **Terminal Integration**: Built-in terminal for running commands
- **Modern UI**: Built with Radix UI components and Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: React 18 with Vite
- **UI Components**: Radix UI + shadcn/ui
- **Styling**: Tailwind CSS
- **Code Editor**: Monaco Editor
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Theme**: next-themes

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/byteom/cipherstudio.git
   cd cipherstudio/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure the following variables:
   ```env
   VITE_API_URL=http://localhost:3000/api
   VITE_APP_NAME=CipherStudio
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:8080`

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   ├── AuthPage.jsx     # Authentication page
│   ├── CodeEditor.jsx   # Monaco editor wrapper
│   ├── FileExplorer.jsx # File management
│   ├── ProjectsPage.jsx # Project listing
│   └── ...
├── contexts/            # React contexts
│   ├── AuthContext.jsx  # Authentication state
│   └── ThemeContext.jsx # Theme management
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── pages/               # Page components
├── services/            # API services
└── main.jsx            # Application entry point
```

## 🎨 Key Components

### CodeEditor
- Monaco Editor integration with custom theming
- Syntax highlighting for multiple languages
- IntelliSense and code completion
- Bracket pair colorization
- Smooth scrolling and animations

### FileExplorer
- Hierarchical file tree structure
- Create, delete, and rename files/folders
- Drag and drop support
- Real-time updates

### ProjectsPage
- Project creation and management
- Project templates (React, Vue, Angular)
- Collaboration features
- Project sharing

## 🔧 Configuration

### Vite Configuration
The project uses Vite with the following plugins:
- `@vitejs/plugin-react-swc` - Fast React compilation
- Custom configuration for optimal development experience

### Tailwind CSS
- Custom color palette
- Dark mode support
- Responsive design utilities
- Custom animations

## 🌐 API Integration

The frontend communicates with the backend API through:
- **Authentication**: JWT-based authentication
- **Projects**: CRUD operations for project management
- **Files**: File operations and real-time updates
- **Users**: User profile and preferences

## 🎭 Theming

The application supports both light and dark themes:
- Automatic system theme detection
- Manual theme switching
- Smooth transitions between themes
- Consistent design system

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface
- Optimized for all screen sizes

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Om Singh** ([@byteom](https://github.com/byteom))

## 🙏 Acknowledgments

- [Monaco Editor](https://microsoft.github.io/monaco-editor/) for the amazing code editor
- [Radix UI](https://www.radix-ui.com/) for accessible UI components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Vite](https://vitejs.dev/) for the fast build tool

---

⭐ Star this repository if you found it helpful!