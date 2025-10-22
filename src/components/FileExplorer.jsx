import { useState } from "react";
import { File, FolderOpen, Folder, Plus, Trash2, ChevronRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { ScrollArea } from "@/components/ui/scroll-area.jsx";

const FileExplorer = ({ files, selectedFile, onFileSelect, onDeleteFile, onRenameFile, onCreateFile }) => {
  const [isAdding, setIsAdding] = useState(null);
  const [newItemName, setNewItemName] = useState("");
  const [expandedFolders, setExpandedFolders] = useState(new Set(['src', 'public'])); // Expand folders by default

  const handleAddItem = () => {
    if (newItemName.trim() && isAdding) {
      onCreateFile(isAdding.parentPath || "", newItemName.trim(), isAdding.type);
      setNewItemName("");
      setIsAdding(null);
    }
  };

  const toggleFolder = (path) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const renderFileTree = (items, level = 0) => {
    return items.map((item) => (
      <div key={item.path}>
        {item.type === "folder" ? (
          <>
            <div
              className={`group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 hover:bg-blue-50 dark:hover:bg-slate-700/50 mx-2 ${
                expandedFolders.has(item.path) ? 'bg-blue-50/50 dark:bg-slate-700/30' : ''
              }`}
              style={{ paddingLeft: `${level * 16 + 12}px` }}
            >
              <div 
                className="flex items-center gap-3 flex-1 min-w-0"
                onClick={() => toggleFolder(item.path)}
              >
                <div className="flex items-center gap-2">
                  {expandedFolders.has(item.path) ? (
                    <ChevronDown className="h-4 w-4 flex-shrink-0 text-blue-600 dark:text-blue-400 transition-transform duration-200" />
                  ) : (
                    <ChevronRight className="h-4 w-4 flex-shrink-0 text-slate-500 dark:text-slate-400 transition-transform duration-200" />
                  )}
                  <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded flex items-center justify-center">
                    <Folder className="h-3 w-3 text-white" />
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">{item.name}</span>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAdding({ type: "file", parentPath: item.path });
                  }}
                  className="h-6 w-6 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-md"
                  title="Add file"
                >
                  <File className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAdding({ type: "folder", parentPath: item.path });
                  }}
                  className="h-6 w-6 p-0 hover:bg-green-100 dark:hover:bg-green-900/50 rounded-md"
                  title="Add folder"
                >
                  <Plus className="h-3 w-3 text-green-600 dark:text-green-400" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteFile(item.id || item._id);
                  }}
                  className="h-6 w-6 p-0 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-md"
                >
                  <Trash2 className="h-3 w-3 text-red-600 dark:text-red-400" />
                </Button>
              </div>
            </div>
            {expandedFolders.has(item.path) && item.children && item.children.length > 0 && (
              <div className="ml-2">{renderFileTree(item.children, level + 1)}</div>
            )}
          </>
        ) : (
          <div
            className={`group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 hover:bg-blue-50 dark:hover:bg-slate-700/50 mx-2 ${
              selectedFile && selectedFile.path === item.path
                ? "bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border border-blue-200 dark:border-blue-700"
                : ""
            }`}
            style={{ paddingLeft: `${level * 16 + 12}px` }}
            onClick={() => onFileSelect(item)}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-5 h-5 bg-gradient-to-br from-slate-500 to-slate-600 rounded flex items-center justify-center">
                <File className="h-3 w-3 text-white" />
              </div>
              <span className={`text-sm font-medium truncate ${
                selectedFile && selectedFile.path === item.path
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-slate-700 dark:text-slate-300"
              }`}>{item.name}</span>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteFile(item.id || item._id);
              }}
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-md"
            >
              <Trash2 className="h-3 w-3 text-red-600 dark:text-red-400" />
            </Button>
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="w-full bg-transparent flex flex-col h-full">
      <div className="p-4">
        {isAdding && (
          <div className="flex gap-2 mb-4 p-3 bg-white/80 dark:bg-slate-700/80 rounded-xl border border-slate-200 dark:border-slate-600">
            <Input
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
              placeholder={isAdding.type === "folder" ? "folder name" : "filename.js"}
              className="h-8 text-sm bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600"
              autoFocus
            />
            <Button
              size="sm"
              onClick={handleAddItem}
              className="h-8 px-3 text-sm bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
            >
              Add
            </Button>
          </div>
        )}

        <ScrollArea className="flex-1">
          <div className="space-y-1">
            {renderFileTree(files)}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default FileExplorer;
