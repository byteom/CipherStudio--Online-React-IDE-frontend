import { Sandpack } from "@codesandbox/sandpack-react";

const PreviewPanel = ({ files, onError }) => {
  // Convert files array to Sandpack format (only actual files, not folders)
  const sandpackFiles = files
    .filter(file => file.type === "file" && file.content !== undefined)
    .reduce((acc, file) => {
      // Ensure files are in correct format for Sandpack
      const filePath = file.path.startsWith('/') ? file.path : `/${file.path}`;
      acc[filePath] = {
        code: file.content || "",
      };
      return acc;
    }, {});

  return (
    <div className="w-full h-full bg-panel-bg flex flex-col overflow-hidden">
      <Sandpack
        template="react"
        files={sandpackFiles}
        theme="dark"
        options={{
          showNavigator: false,
          showTabs: false,
          showLineNumbers: false,
          showConsole: true,
          showConsoleButton: true,
          editorWidthPercentage: 0,
          autorun: true,
        }}
        customSetup={{
          dependencies: {
            react: "^18.2.0",
            "react-dom": "^18.2.0",
          },
          entry: "/src/index.js",
        }}
      />
    </div>
  );
};

export default PreviewPanel;
