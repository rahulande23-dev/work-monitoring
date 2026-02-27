// Authentication utility functions

export const setAuthToken = (token) => {
  localStorage.setItem("authToken", token);
};

export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

export const setUserRole = (role) => {
  localStorage.setItem("userRole", role);
};

export const getUserRole = () => {
  return localStorage.getItem("userRole");
};

export const setUserData = (userData) => {
  localStorage.setItem("userData", JSON.stringify(userData));
};

export const getUserData = () => {
  const data = localStorage.getItem("userData");
  return data ? JSON.parse(data) : null;
};

export const getCurrentUser = () => {
  return getUserData();
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export const logout = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("userRole");
  localStorage.removeItem("userData");
};

// API login function - uses dummy data (simulating backend response)
export const login = async (email, password) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Dummy users database (simulating backend data)
  const dummyUsers = {
    "admin@example.com": {
      password: "admin123",
      role: "admin",
      user: {
        email: "admin@example.com",
        name: "Admin User",
        id: 1,
      },
    },
    "hr@example.com": {
      password: "hr123",
      role: "hr",
      user: {
        email: "hr@example.com",
        name: "HR User",
        id: 2,
      },
    },
    "employee@example.com": {
      password: "employee123",
      role: "employee",
      user: {
        email: "employee@example.com",
        name: "Employee User",
        id: 3,
      },
    },
  };

  const user = dummyUsers[email];

  if (!user || user.password !== password) {
    throw new Error("Invalid email or password");
  }

  // Return data in the format expected from backend
  return {
    token: `jwt_token_${Date.now()}_${user.role}`,
    role: user.role,
    user: user.user,
  };
};

// Verify token - uses dummy verification (simulating backend)
export const verifyToken = async () => {
  const token = getAuthToken();
  if (!token) return false;

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 200));

  // For dummy data, just check if token exists and is valid format
  return token.startsWith("jwt_token_");
};
