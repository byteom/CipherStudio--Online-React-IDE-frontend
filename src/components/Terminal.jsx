import { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon, X, ExternalLink, Copy } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area.jsx";
import { Button } from "@/components/ui/button.jsx";
import { toast } from "@/hooks/use-toast.js";

const Terminal = ({ messages = [], onClose, files = [], onFileCreate, sandboxUrl }) => {
  const [logs, setLogs] = useState(messages);
  const [currentInput, setCurrentInput] = useState("");
  const [currentDir, setCurrentDir] = useState("/");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    setLogs(messages);
  }, [messages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (message, type = "info") => {
    setLogs((prev) => [
      ...prev,
      {
        type,
        message,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const executeCommand = (command) => {
    const trimmedCmd = command.trim();
    if (!trimmedCmd) return;

    addLog(`$ ${trimmedCmd}`, "info");
    setCommandHistory((prev) => [...prev, trimmedCmd]);

    const [cmd, ...args] = trimmedCmd.split(" ");

    switch (cmd.toLowerCase()) {
      case "npm":
        if (args[0] === "run" && args[1] === "dev") {
          addLog("Starting development server...", "success");
          addLog("Server running at http://localhost:3000", "success");
        } else if (args[0] === "install") {
          addLog(`Installing ${args[1] || "dependencies"}...`, "info");
          setTimeout(() => addLog("Installation complete!", "success"), 500);
        } else {
          addLog(`npm ${args.join(" ")} executed`, "success");
        }
        break;

      case "ls":
        const currentPath = currentDir === "/" ? "" : currentDir;
        const itemsInDir = files.filter((f) => {
          const dirPath = f.path.substring(0, f.path.lastIndexOf("/")) || "/";
          return dirPath === currentPath || (currentPath === "" && !f.path.includes("/"));
        });
        if (itemsInDir.length === 0) {
          addLog("(empty directory)", "info");
        } else {
          itemsInDir.forEach((item) => {
            const name = item.path.split("/").pop() || item.name;
            addLog(item.type === "folder" ? `📁 ${name}` : `📄 ${name}`, "info");
          });
        }
        break;

      case "cd":
        const targetDir = args[0];
        if (!targetDir || targetDir === "/") {
          setCurrentDir("/");
          addLog("Changed to root directory", "success");
        } else if (targetDir === "..") {
          const parts = currentDir.split("/").filter(Boolean);
          parts.pop();
          setCurrentDir("/" + parts.join("/"));
          addLog(`Changed to ${parts.length ? "/" + parts.join("/") : "/"}`, "success");
        } else {
          const newPath = currentDir === "/" ? targetDir : `${currentDir}/${targetDir}`;
          const dirExists = files.some((f) => f.type === "folder" && f.path === newPath);
          if (dirExists) {
            setCurrentDir("/" + newPath);
            addLog(`Changed directory to /${newPath}`, "success");
          } else {
            addLog(`cd: ${targetDir}: No such directory`, "error");
          }
        }
        break;

      case "mkdir":
        const dirName = args[0];
        if (!dirName) {
          addLog("mkdir: missing directory name", "error");
        } else {
          const newDirPath = currentDir === "/" ? dirName : `${currentDir.substring(1)}/${dirName}`;
          if (onFileCreate) {
            onFileCreate(newDirPath, "folder");
            addLog(`Created directory: ${dirName}`, "success");
          }
        }
        break;

      case "touch":
        const fileName = args[0];
        if (!fileName) {
          addLog("touch: missing file name", "error");
        } else {
          const newFilePath = currentDir === "/" ? fileName : `${currentDir.substring(1)}/${fileName}`;
          if (onFileCreate) {
            onFileCreate(newFilePath, "file");
            addLog(`Created file: ${fileName}`, "success");
          }
        }
        break;

      case "pwd":
        addLog(currentDir, "info");
        break;

      case "clear":
        setLogs([]);
        break;

      case "help":
        addLog("Available commands:", "info");
        addLog("  npm run dev - Start development server", "info");
        addLog("  npm install <package> - Install a package", "info");
        addLog("  ls - List files in current directory", "info");
        addLog("  cd <directory> - Change directory", "info");
        addLog("  pwd - Print working directory", "info");
        addLog("  mkdir <name> - Create a directory", "info");
        addLog("  touch <name> - Create a file", "info");
        addLog("  clear - Clear terminal", "info");
        break;

      default:
        addLog(`Command not found: ${cmd}. Type 'help' for available commands.`, "error");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      executeCommand(currentInput);
      setCurrentInput("");
      setHistoryIndex(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    }
  };

  const copySandboxUrl = () => {
    if (sandboxUrl) {
      navigator.clipboard.writeText(sandboxUrl);
      toast({
        title: "Copied!",
        description: "Sandbox URL copied to clipboard",
      });
    }
  };

  const getMessageColor = (type) => {
    switch (type) {
      case "error":
        return "text-destructive";
      case "success":
        return "text-success";
      case "warning":
        return "text-warning";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="h-64 bg-nav-bg border-t border-border flex flex-col">
      <div className="h-10 px-4 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2">
          <TerminalIcon className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Terminal</span>
        </div>
        <div className="flex items-center gap-2">
          {sandboxUrl && (
            <>
              <Button
                size="sm"
                variant="ghost"
                onClick={copySandboxUrl}
                className="h-7 px-2 text-xs gap-1"
              >
                <Copy className="h-3 w-3" />
                Copy URL
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => window.open(sandboxUrl, "_blank")}
                className="h-7 px-2 text-xs gap-1"
              >
                <ExternalLink className="h-3 w-3" />
                Open Sandbox
              </Button>
            </>
          )}
          {onClose && (
            <Button
              size="sm"
              variant="ghost"
              onClick={onClose}
              className="h-6 w-6 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto">
        <div className="font-mono text-xs space-y-1">
          {logs.map((log, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-muted-foreground">[{log.timestamp}]</span>
              <span className={getMessageColor(log.type)}>{log.message}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-10 px-4 border-t border-border flex items-center gap-2">
        <span className="text-primary font-mono text-sm">$</span>
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type 'help' for available commands..."
          className="flex-1 bg-transparent border-none outline-none text-sm font-mono text-foreground placeholder:text-muted-foreground"
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
