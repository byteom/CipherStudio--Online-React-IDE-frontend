import React, { useState, useEffect } from 'react';
import { Toaster } from "@/components/ui/toaster.jsx";
import { Toaster as Sonner } from "@/components/ui/sonner.jsx";
import { TooltipProvider } from "@/components/ui/tooltip.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import AuthPage from './components/AuthPage.jsx';
import ProjectsPage from './components/ProjectsPage.jsx';
import Index from './pages/Index.jsx';
import { Button } from './components/ui/button.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { LogOut, User } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './components/ui/dropdown-menu.jsx';
import apiService from './services/api.js';

const queryClient = new QueryClient();

const AppContent = () => {
  const { user, isAuthenticated, logout, loading: authLoading } = useAuth();
  const [currentProject, setCurrentProject] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle URL-based routing
  useEffect(() => {
    // Don't handle routing until auth is determined
    if (authLoading) return;

    const handleRouteChange = () => {
      const projectId = new URLSearchParams(window.location.search).get('project');
      if (projectId && isAuthenticated) {
        loadProject(projectId);
      } else {
        setCurrentProject(null);
        // Clear URL if no project
        if (window.location.search) {
          window.history.replaceState({}, '', window.location.pathname);
        }
      }
    };

    // Initial load
    handleRouteChange();

    // Listen for URL changes
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, [isAuthenticated, authLoading]);

  const loadProject = async (projectId) => {
    try {
      setLoading(true);
      const response = await apiService.getProject(projectId);
      setCurrentProject(response.data.project);
    } catch (error) {
      console.error('Error loading project:', error);
      setCurrentProject(null);
      // Clear URL on error
      window.history.replaceState({}, '', window.location.pathname);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg font-semibold mb-2">Loading...</div>
          <div className="text-muted-foreground">Checking authentication...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const handleSelectProject = (project) => {
    setCurrentProject(project);
    // Update URL
    const url = new URL(window.location);
    url.searchParams.set('project', project._id);
    window.history.pushState({}, '', url);
  };

  const handleBackToProjects = () => {
    setCurrentProject(null);
    // Clear URL
    window.history.replaceState({}, '', window.location.pathname);
  };

        return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <header className="border-b border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-800/60 shadow-lg">
              <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent truncate">
                      {currentProject ? currentProject.name : 'CipherStudio'}
                    </h1>
                  </div>
                  {currentProject && (
                    <Button variant="ghost" size="sm" onClick={handleBackToProjects} className="hidden sm:flex hover:bg-blue-100 dark:hover:bg-slate-700 transition-all duration-200">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      Back to Projects
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                  <ThemeToggle />

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="hidden sm:flex hover:bg-blue-100 dark:hover:bg-slate-700 transition-all duration-200">
                        <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mr-2">
                          <User className="h-3 w-3 text-white" />
                        </div>
                        <span className="font-medium">{user.username}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xl">
                      <DropdownMenuItem onClick={logout} className="hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200">
                        <LogOut className="h-4 w-4 mr-2 text-red-600 dark:text-red-400" />
                        <span className="text-red-600 dark:text-red-400 font-medium">Logout</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  {/* Mobile back button */}
                  {currentProject && (
                    <Button variant="ghost" size="sm" onClick={handleBackToProjects} className="sm:hidden hover:bg-blue-100 dark:hover:bg-slate-700 transition-all duration-200">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                    </Button>
                  )}

                  {/* Mobile menu button */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="sm:hidden hover:bg-blue-100 dark:hover:bg-slate-700 transition-all duration-200">
                        <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                          <User className="h-3 w-3 text-white" />
                        </div>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xl">
                      <DropdownMenuItem disabled className="opacity-60">
                        <User className="h-4 w-4 mr-2" />
                        <span className="font-medium">{user.username}</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={logout} className="hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200">
                        <LogOut className="h-4 w-4 mr-2 text-red-600 dark:text-red-400" />
                        <span className="text-red-600 dark:text-red-400 font-medium">Logout</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </header>

            <main className="container mx-auto px-2 sm:px-4 py-4 sm:py-6">
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <div className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">Loading project...</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Please wait while we load your project</div>
                  </div>
                </div>
              ) : currentProject ? (
                <Index project={currentProject} onBackToProjects={handleBackToProjects} />
              ) : (
                <ProjectsPage onSelectProject={handleSelectProject} />
              )}
            </main>
          </div>
        );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AppContent />
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
