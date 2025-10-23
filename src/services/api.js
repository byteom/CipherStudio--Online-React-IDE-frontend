const API_BASE_URL = 'https://cipherstudio-online-react-ide-backend.onrender.com/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('authToken');
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
    localStorage.setItem('authToken', token);
  }

  // Clear authentication token
  clearToken() {
    this.token = null;
    localStorage.removeItem('authToken');
  }

  // Get headers with auth token
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        // Handle validation errors with detailed messages
        if (data.errors && Array.isArray(data.errors)) {
          const errorMessages = data.errors.map(err => err.msg).join(', ');
          throw new Error(errorMessages);
        }
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // User API methods
  async register(userData) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(email, password) {
    return this.request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async getProfile() {
    return this.request('/users/profile');
  }

  async updateProfile(profileData) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async updatePassword(currentPassword, newPassword) {
    return this.request('/users/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }

  async searchUsers(query, limit = 10) {
    return this.request(`/users/search?query=${encodeURIComponent(query)}&limit=${limit}`);
  }

  // Project API methods
  async createProject(projectData) {
    return this.request('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async getUserProjects(userId, options = {}) {
    const params = new URLSearchParams();
    if (options.page) params.append('page', options.page);
    if (options.limit) params.append('limit', options.limit);
    if (options.search) params.append('search', options.search);
    if (options.tags) params.append('tags', options.tags);
    
    const queryString = params.toString();
    return this.request(`/projects/user/${userId}${queryString ? `?${queryString}` : ''}`);
  }

  async getProject(projectId) {
    return this.request(`/projects/${projectId}`);
  }

  async updateProject(projectId, updateData) {
    return this.request(`/projects/${projectId}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  }

  async deleteProject(projectId) {
    return this.request(`/projects/${projectId}`, {
      method: 'DELETE',
    });
  }

  async addCollaborator(projectId, userId, role = 'editor') {
    return this.request(`/projects/${projectId}/collaborators`, {
      method: 'POST',
      body: JSON.stringify({ userId, role }),
    });
  }

  async removeCollaborator(projectId, collaboratorId) {
    return this.request(`/projects/${projectId}/collaborators/${collaboratorId}`, {
      method: 'DELETE',
    });
  }

  async getPublicProjects(options = {}) {
    const params = new URLSearchParams();
    if (options.page) params.append('page', options.page);
    if (options.limit) params.append('limit', options.limit);
    if (options.search) params.append('search', options.search);
    if (options.tags) params.append('tags', options.tags);
    
    const queryString = params.toString();
    return this.request(`/projects/public${queryString ? `?${queryString}` : ''}`);
  }

  // File API methods
  async createFile(fileData) {
    return this.request('/files', {
      method: 'POST',
      body: JSON.stringify(fileData),
    });
  }

  async getFile(fileId) {
    return this.request(`/files/${fileId}`);
  }

  async updateFile(fileId, updateData) {
    return this.request(`/files/${fileId}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  }

  async deleteFile(fileId) {
    return this.request(`/files/${fileId}`, {
      method: 'DELETE',
    });
  }

  async getProjectFiles(projectId) {
    return this.request(`/files/project/${projectId}`);
  }

  async moveFile(fileId, newParent, newPath) {
    return this.request(`/files/${fileId}/move`, {
      method: 'PUT',
      body: JSON.stringify({ newParent, newPath }),
    });
  }

  async duplicateFile(fileId) {
    return this.request(`/files/${fileId}/duplicate`, {
      method: 'POST',
    });
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
