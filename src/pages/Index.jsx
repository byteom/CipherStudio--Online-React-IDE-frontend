import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import apiService from '../services/api.js';
import NavigationBar from '../components/NavigationBar.jsx';
import FileExplorer from '../components/FileExplorer.jsx';
import CodeEditor from '../components/CodeEditor.jsx';
import PreviewPanel from '../components/PreviewPanel.jsx';
import Terminal from '../components/Terminal.jsx';
import { toast } from '../hooks/use-toast.js';
import { Button } from '../components/ui/button.jsx';
import { Switch } from '../components/ui/switch.jsx';
import { Label } from '../components/ui/label.jsx';
import { Save, Settings } from 'lucide-react';

const getFileLanguage = (fileName) => {
  const extension = fileName.split('.').pop().toLowerCase();
  switch (extension) {
    case 'js':
    case 'jsx':
      return 'javascript';
    case 'ts':
    case 'tsx':
      return 'typescript';
    case 'css':
      return 'css';
    case 'html':
      return 'html';
    case 'json':
      return 'json';
    case 'md':
      return 'markdown';
    case 'py':
      return 'python';
    case 'java':
      return 'java';
    case 'cpp':
    case 'c':
      return 'cpp';
    case 'php':
      return 'php';
    case 'rb':
      return 'ruby';
    case 'go':
      return 'go';
    case 'rs':
      return 'rust';
    case 'xml':
      return 'xml';
    case 'yaml':
    case 'yml':
      return 'yaml';
    default:
      return 'javascript';
  }
};

const buildFileTree = (files) => {
  const root = [];
  const map = {};

  // First pass: create map of all files with proper structure
  files.forEach((file) => {
    map[file.path] = { 
      ...file, 
      children: file.type === "folder" ? [] : undefined,
      id: file._id // Use _id as id for consistency
    };
  });

  // Second pass: organize files into tree structure
  files.forEach((file) => {
    const parts = file.path.split("/");
    
    if (parts.length === 1) {
      // Root level file/folder
      root.push(map[file.path]);
    } else {
      // Nested file/folder
      const parentPath = parts.slice(0, -1).join("/");
      const parent = map[parentPath];
      
      if (parent && parent.children) {
        parent.children.push(map[file.path]);
      } else {
        // If parent doesn't exist, add to root
        root.push(map[file.path]);
      }
    }
  });

  // Sort files and folders
  const sortFiles = (fileList) => {
    return fileList.sort((a, b) => {
      // Folders first, then files
      if (a.type === 'folder' && b.type !== 'folder') return -1;
      if (a.type !== 'folder' && b.type === 'folder') return 1;
      // Then alphabetically
      return a.name.localeCompare(b.name);
    });
  };

  // Sort root level
  sortFiles(root);
  
  // Sort children recursively
  const sortChildren = (fileList) => {
    fileList.forEach(file => {
      if (file.children) {
        sortFiles(file.children);
        sortChildren(file.children);
      }
    });
  };
  
  sortChildren(root);
  
  return root;
};

const Index = ({ project, onBackToProjects }) => {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [autosave, setAutosave] = useState(true);
  const [autosaveInterval, setAutosaveInterval] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [viewMode, setViewMode] = useState('split'); // 'code', 'split', 'preview'

  // Load project files
  useEffect(() => {
    if (project) {
      loadProjectFiles();
    }
  }, [project]);

  // Setup autosave
  useEffect(() => {
    if (autosave && selectedFile && hasUnsavedChanges) {
      const interval = setInterval(() => {
        saveFile();
      }, 5000); // Autosave every 5 seconds
      
      setAutosaveInterval(interval);
      
      return () => clearInterval(interval);
    } else if (autosaveInterval) {
      clearInterval(autosaveInterval);
      setAutosaveInterval(null);
    }
  }, [autosave, selectedFile, hasUnsavedChanges]);

  const loadProjectFiles = async () => {
    try {
      setLoading(true);
      const response = await apiService.getProjectFiles(project._id);
      setFiles(response.data.files);
      
      // Set default selected file (first JS file or first file)
      const jsFile = response.data.files.find(f => f.name.endsWith('.js') || f.name.endsWith('.jsx'));
      const firstFile = response.data.files.find(f => f.type === 'file');
      const defaultFile = jsFile || firstFile;
      
      if (defaultFile) {
        setSelectedFile(defaultFile);
        setFileContent(defaultFile.content || '');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load project files",
        variant: "destructive",
      });
      console.error('Error loading project files:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveFile = useCallback(async () => {
    if (!selectedFile || !hasUnsavedChanges) return;

    try {
      await apiService.updateFile(selectedFile._id, {
        content: fileContent
      });
      
      setHasUnsavedChanges(false);
      
      // Update the file in the files array
      setFiles(prevFiles => 
        prevFiles.map(file => 
          file._id === selectedFile._id 
            ? { ...file, content: fileContent }
            : file
        )
      );
      
      toast({
        title: "Saved",
        description: "File saved successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save file",
        variant: "destructive",
      });
      console.error('Error saving file:', error);
    }
  }, [selectedFile, fileContent, hasUnsavedChanges]);

  const handleFileSelect = async (file) => {
    if (file.type === 'folder') return;

    // Save current file if it has changes
    if (hasUnsavedChanges && selectedFile) {
      await saveFile();
    }

    setSelectedFile(file);
    setFileContent(file.content || '');
    setHasUnsavedChanges(false);
  };

  const handleContentChange = (content) => {
    setFileContent(content);
    setHasUnsavedChanges(true);
  };

  const handleManualSave = async () => {
    await saveFile();
  };

  const handleCreateFile = async (parentPath, fileName, type = 'file') => {
    try {
      const newPath = parentPath ? `${parentPath}/${fileName}` : fileName;
      
      const fileData = {
        name: fileName,
        path: newPath,
        type: type,
        content: type === 'file' ? '' : undefined,
        project: project._id
      };
      
      // Only add parent if we have a valid parent path
      if (parentPath) {
        // Find the parent folder ID
        const parentFolder = files.find(f => f.path === parentPath && f.type === 'folder');
        if (parentFolder) {
          fileData.parent = parentFolder._id;
        }
      }
      
      const response = await apiService.createFile(fileData);

      const newFile = response.data.file;
      setFiles(prevFiles => [...prevFiles, newFile]);
      
      toast({
        title: "Success",
        description: `${type === 'file' ? 'File' : 'Folder'} created successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to create ${type === 'file' ? 'file' : 'folder'}`,
        variant: "destructive",
      });
      console.error('Error creating file:', error);
    }
  };

  const handleDeleteFile = async (fileId) => {
    try {
      await apiService.deleteFile(fileId);
      setFiles(prevFiles => prevFiles.filter(f => f._id !== fileId));
      
      if (selectedFile && selectedFile._id === fileId) {
        setSelectedFile(null);
        setFileContent('');
      }
      
      toast({
        title: "Success",
        description: "File deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete file",
        variant: "destructive",
      });
      console.error('Error deleting file:', error);
    }
  };

  const handleRenameFile = async (fileId, newName) => {
    try {
      const file = files.find(f => f._id === fileId);
      if (!file) return;

      const pathParts = file.path.split('/');
      pathParts[pathParts.length - 1] = newName;
      const newPath = pathParts.join('/');

      await apiService.updateFile(fileId, {
        name: newName,
        path: newPath
      });

      setFiles(prevFiles =>
        prevFiles.map(f =>
          f._id === fileId
            ? { ...f, name: newName, path: newPath }
            : f
        )
      );

      if (selectedFile && selectedFile._id === fileId) {
        setSelectedFile(prev => ({ ...prev, name: newName, path: newPath }));
      }

      toast({
        title: "Success",
        description: "File renamed successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to rename file",
        variant: "destructive",
      });
      console.error('Error renaming file:', error);
    }
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading project...</div>
      </div>
    );
  }

  const fileTree = buildFileTree(files);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Navigation Bar */}
      <NavigationBar
        projectName={project.name}
        onSave={handleManualSave}
        onBackToProjects={onBackToProjects}
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* File Explorer */}
        <div className="w-64 lg:w-80 border-r border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hidden md:block shadow-lg">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Explorer
                </h2>
              </div>
            </div>
            
            {/* Autosave Toggle */}
            <div className="flex items-center space-x-3 p-3 bg-white/60 dark:bg-slate-700/60 rounded-xl border border-slate-200 dark:border-slate-600">
              <Switch
                id="autosave"
                checked={autosave}
                onCheckedChange={setAutosave}
                className="data-[state=checked]:bg-green-500"
              />
              <Label htmlFor="autosave" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {autosave ? '🟢 Autosave On' : '🔴 Autosave Off'}
              </Label>
            </div>
          </div>
          
          <FileExplorer
            files={fileTree}
            selectedFile={selectedFile}
            onFileSelect={handleFileSelect}
            onDeleteFile={handleDeleteFile}
            onRenameFile={handleRenameFile}
            onCreateFile={handleCreateFile}
          />
        </div>

        {/* Editor and Preview */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Code Editor */}
          <div className={`flex-1 flex flex-col min-w-0 ${
            viewMode === 'preview' ? 'hidden' : ''
          }`}>
            {selectedFile ? (
              <div className="relative h-full">
                {/* Editor Header */}
                <div className="h-12 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 border-b border-slate-200 dark:border-slate-600 flex items-center px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedFile.name}</span>
                    <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                      {getFileLanguage(selectedFile.name)}
                    </span>
                  </div>
                  {hasUnsavedChanges && (
                    <div className="ml-auto flex items-center gap-2 text-orange-600 dark:text-orange-400">
                      <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium">Unsaved changes</span>
                    </div>
                  )}
                </div>
                
                {/* Editor */}
                <div className="h-[calc(100%-3rem)]">
                  <CodeEditor
                    value={fileContent}
                    onChange={handleContentChange}
                    language={getFileLanguage(selectedFile.name)}
                  />
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-700">
                <div className="text-center max-w-md mx-auto p-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-3">
                    Welcome to Your Editor
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">
                    Select a file from the explorer to start coding and see your changes in real-time
                  </p>
                  <div className="flex items-center justify-center gap-4 text-sm text-slate-400 dark:text-slate-500">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Auto-save enabled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Live preview</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Preview Panel */}
          <div className={`${
            viewMode === 'code' ? 'hidden' : 
            viewMode === 'split' ? 'w-full lg:w-1/2 xl:w-3/5 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-700' :
            'w-full'
          }`}>
            <div className="h-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <div className="h-10 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-800 dark:to-emerald-800 border-b border-slate-200 dark:border-slate-600 flex items-center px-4">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-gradient-to-br from-green-500 to-emerald-600 rounded flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 text-sm">Live Preview</span>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="h-[calc(100%-2.5rem)]">
                <PreviewPanel files={files} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal */}
      <div className="h-24 lg:h-32 border-t border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm">
        <div className="h-6 bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 border-b border-slate-300 dark:border-slate-600 flex items-center px-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="ml-3 text-xs font-medium text-slate-600 dark:text-slate-400">Terminal</span>
          </div>
        </div>
        <div className="h-[calc(100%-1.5rem)]">
          <Terminal />
        </div>
      </div>
    </div>
  );
};

export default Index;