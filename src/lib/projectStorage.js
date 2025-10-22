const STORAGE_KEY = "react-ide-projects";

export const projectStorage = {
  getAllProjects: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  getProject: (id) => {
    const projects = projectStorage.getAllProjects();
    return projects.find((p) => p.id === id) || null;
  },

  saveProject: (project) => {
    const projects = projectStorage.getAllProjects();
    const existingIndex = projects.findIndex((p) => p.id === project.id);
    
    const updatedProject = {
      ...project,
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      projects[existingIndex] = updatedProject;
    } else {
      projects.push(updatedProject);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  },

  deleteProject: (id) => {
    const projects = projectStorage.getAllProjects();
    const filtered = projects.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  createProject: (name, files) => {
    const project = {
      id: Date.now().toString(),
      name,
      files,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    projectStorage.saveProject(project);
    return project;
  },
};
