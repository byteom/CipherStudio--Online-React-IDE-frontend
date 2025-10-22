import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, FolderOpen, Clock } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card.jsx";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog.jsx";
import { projectStorage } from "@/lib/projectStorage.js";
import { toast } from "@/hooks/use-toast.js";

const DEFAULT_FILES = [
  // src folder structure
  {
    name: "src",
    path: "src",
    type: "folder",
  },
  {
    name: "App.js",
    path: "src/App.js",
    content: `import React from 'react';
import './App.css';

function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="app-container">
      <h1 className="app-title">
        Welcome to React IDE! 🚀
      </h1>
      <div className="counter-card">
        <p className="counter-text">
          Count: {count}
        </p>
        <button 
          onClick={() => setCount(count + 1)}
          className="counter-button"
        >
          Increment
        </button>
      </div>
    </div>
  );
}

export default App;`,
    type: "file",
  },
  {
    name: "App.css",
    path: "src/App.css",
    content: `.app-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  font-family: system-ui, -apple-system, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.app-title {
  font-size: 3rem;
  color: white;
  margin-bottom: 2rem;
  text-align: center;
}

.counter-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  text-align: center;
}

.counter-text {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #333;
}

.counter-button {
  background: #667eea;
  color: white;
  border: none;
  padding: 12px 24px;
  font-size: 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s ease;
}

.counter-button:hover {
  background: #5568d3;
}`,
    type: "file",
  },
  {
    name: "index.js",
    path: "src/index.js",
    content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
    type: "file",
  },
  {
    name: "index.css",
    path: "src/index.css",
    content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}`,
    type: "file",
  },
  // public folder
  {
    name: "public",
    path: "public",
    type: "folder",
  },
  {
    name: "index.html",
    path: "public/index.html",
    content: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta name="description" content="React IDE Project" />
    <title>React IDE</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>`,
    type: "file",
  },
  {
    name: "favicon.ico",
    path: "public/favicon.ico",
    content: "",
    type: "file",
  },
  {
    name: "logo192.png",
    path: "public/logo192.png",
    content: "",
    type: "file",
  },
  {
    name: "logo512.png",
    path: "public/logo512.png",
    content: "",
    type: "file",
  },
  {
    name: "manifest.json",
    path: "public/manifest.json",
    content: `{
  "short_name": "React IDE",
  "name": "React IDE Project",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    },
    {
      "src": "logo192.png",
      "type": "image/png",
      "sizes": "192x192"
    },
    {
      "src": "logo512.png",
      "type": "image/png",
      "sizes": "512x512"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#ffffff"
}`,
    type: "file",
  },
  {
    name: "robots.txt",
    path: "public/robots.txt",
    content: `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Disallow:`,
    type: "file",
  },
  // root files
  {
    name: "package.json",
    path: "package.json",
    content: `{
  "name": "react-ide-project",
  "version": "1.0.0",
  "description": "A React project created in React IDE",
  "main": "index.js",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {},
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}`,
    type: "file",
  },
  {
    name: "README.md",
    path: "README.md",
    content: `# React IDE Project

This project was created using React IDE.

## Available Scripts

In the project directory, you can run:

### \`npm start\`

Runs the app in the development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.
You will also see any lint errors in the console.

### \`npm test\`

Launches the test runner in the interactive watch mode.

### \`npm run build\`

Builds the app for production to the \`build\` folder.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).`,
    type: "file",
  },
  {
    name: ".gitignore",
    path: ".gitignore",
    content: `# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# production
/build

# misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*`,
    type: "file",
  },
];

const Projects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState(projectStorage.getAllProjects());
  const [isCreating, setIsCreating] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [projectToDelete, setProjectToDelete] = useState(null);

  const handleCreateProject = () => {
    if (newProjectName.trim()) {
      const project = projectStorage.createProject(newProjectName.trim(), DEFAULT_FILES);
      setProjects(projectStorage.getAllProjects());
      setNewProjectName("");
      setIsCreating(false);
      toast({
        title: "Project created",
        description: `${project.name} has been created successfully.`,
      });
      navigate(`/project/${project.id}`);
    }
  };

  const handleDeleteProject = (id) => {
    projectStorage.deleteProject(id);
    setProjects(projectStorage.getAllProjects());
    setProjectToDelete(null);
    toast({
      title: "Project deleted",
      description: "The project has been deleted successfully.",
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="h-14 bg-nav-bg border-b border-border flex items-center justify-between px-4">
        <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          React IDE
        </h1>
      </nav>

      <div className="container mx-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">My Projects</h2>
            <p className="text-muted-foreground">
              Create and manage your React projects
            </p>
          </div>
          <Button
            onClick={() => setIsCreating(true)}
            size="lg"
            className="bg-primary hover:bg-primary/90 shadow-glow"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>

        {isCreating && (
          <Card className="mb-6 border-primary/50">
            <CardHeader>
              <CardTitle>Create New Project</CardTitle>
              <div className="flex gap-2 mt-4">
                <Input
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateProject()}
                  placeholder="My Awesome Project"
                  className="flex-1"
                  autoFocus
                />
                <Button onClick={handleCreateProject}>Create</Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsCreating(false);
                    setNewProjectName("");
                  }}
                >
                  Cancel
                </Button>
              </div>
            </CardHeader>
          </Card>
        )}

        {projects.length === 0 ? (
          <Card className="text-center py-12">
            <CardHeader>
              <FolderOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <CardTitle>No projects yet</CardTitle>
              <CardDescription>
                Create your first React project to get started
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="hover:border-primary/50 transition-colors cursor-pointer group"
                onClick={() => navigate(`/project/${project.id}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <FolderOpen className="h-8 w-8 text-primary mb-2" />
                    <Button
                      size="sm"
                      variant="ghost"
                      className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        setProjectToDelete(project.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardTitle className="truncate">{project.name}</CardTitle>
                  <CardDescription>
                    <div className="flex items-center gap-1 text-xs">
                      <Clock className="h-3 w-3" />
                      {formatDate(project.updatedAt)}
                    </div>
                    <div className="text-xs mt-1">
                      {project.files.filter((f) => f.type === "file").length} files
                    </div>
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>

      <AlertDialog open={!!projectToDelete} onOpenChange={() => setProjectToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this project? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => projectToDelete && handleDeleteProject(projectToDelete)}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Projects;
