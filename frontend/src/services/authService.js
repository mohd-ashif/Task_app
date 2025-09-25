import api from "./api"

const authService = {
  // Register user
  register: async (userData) => {
    const response = await api.post("/auth/register", userData)
    if (response.data.token) {
      localStorage.setItem("token", response.data.token)
    }
    return response.data
  },

  // Login user
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials)
    if (response.data.token) {
      localStorage.setItem("token", response.data.token)
    }
    return response.data
  },

  // Logout user
  logout: async () => {
    try {
      await api.post("/auth/logout")
    } catch (error) {
      // Continue with logout even if API call fails
      console.error("Logout API error:", error)
    } finally {
      localStorage.removeItem("token")
    }
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await api.get("/auth/me")
    return response.data
  },

  // Update user profile
  updateProfile: async (userData) => {
    const response = await api.put("/auth/profile", userData)
    return response.data
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await api.put("/auth/change-password", passwordData)
    return response.data
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem("token")
    return !!token
  },

  // Get stored token
  getToken: () => {
    return localStorage.getItem("token")
  },
}

export default authService
