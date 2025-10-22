import { Play, Save, RotateCcw, Code, Eye, Columns, Home } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";

const NavigationBar = ({ projectName, onRun, onSave, onReset, viewMode, onViewModeChange, onBackToProjects }) => {
  return (
    <nav className="h-16 bg-gradient-to-r from-white via-blue-50 to-indigo-50 dark:from-slate-800 dark:via-slate-700 dark:to-slate-600 border-b border-slate-200 dark:border-slate-600 flex items-center justify-between px-6 shadow-lg backdrop-blur-sm">
      <div className="flex items-center gap-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBackToProjects}
          className="gap-3 hover:bg-blue-100 dark:hover:bg-slate-600 transition-all duration-200 group"
        >
          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
            <Home className="h-3 w-3 text-white" />
          </div>
          <span className="font-medium">Projects</span>
        </Button>
        
        <div className="w-px h-8 bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-500 to-transparent" />
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {projectName}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          onClick={onRun}
          size="sm"
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          <Play className="h-4 w-4 mr-2" />
          Run
        </Button>
        
        <Button
          onClick={onSave}
          size="sm"
          variant="outline"
          className="border-slate-300 dark:border-slate-600 hover:bg-blue-50 dark:hover:bg-slate-700 transition-all duration-200 hover:border-blue-400 dark:hover:border-blue-500"
        >
          <Save className="h-4 w-4 mr-2" />
          Save
        </Button>
        
        <Button
          onClick={onReset}
          size="sm"
          variant="outline"
          className="border-slate-300 dark:border-slate-600 hover:bg-orange-50 dark:hover:bg-slate-700 transition-all duration-200 hover:border-orange-400 dark:hover:border-orange-500"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>

        <div className="w-px h-8 bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-500 to-transparent mx-3" />

        <div className="flex items-center gap-1 bg-white/80 dark:bg-slate-700/80 backdrop-blur-sm rounded-xl p-1.5 border border-slate-200 dark:border-slate-600 shadow-lg">
          <Button
            size="sm"
            variant={viewMode === "code" ? "default" : "ghost"}
            onClick={() => onViewModeChange("code")}
            className={`h-9 px-4 transition-all duration-200 ${
              viewMode === "code" 
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" 
                : "hover:bg-blue-50 dark:hover:bg-slate-600"
            }`}
          >
            <Code className="h-4 w-4 mr-2" />
            Code
          </Button>
          <Button
            size="sm"
            variant={viewMode === "split" ? "default" : "ghost"}
            onClick={() => onViewModeChange("split")}
            className={`h-9 px-4 transition-all duration-200 ${
              viewMode === "split" 
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" 
                : "hover:bg-blue-50 dark:hover:bg-slate-600"
            }`}
          >
            <Columns className="h-4 w-4 mr-2" />
            Split
          </Button>
          <Button
            size="sm"
            variant={viewMode === "preview" ? "default" : "ghost"}
            onClick={() => onViewModeChange("preview")}
            className={`h-9 px-4 transition-all duration-200 ${
              viewMode === "preview" 
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg" 
                : "hover:bg-blue-50 dark:hover:bg-slate-600"
            }`}
          >
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
