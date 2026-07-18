import { createContext, useContext, useState } from "react";
import { storage, generateId } from "../utils/storage";

// AuthContext ko export karna zaroori hai
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() =>
    storage.getCurrentUser()
  );

  // Signup
  const signup = (userData) => {
    const users = storage.getUsers();

    const existingUser = users.find(
      (user) => user.email === userData.email
    );

    if (existingUser) {
      throw new Error("Email already exists");
    }

    const newUser = {
      id: generateId("user"),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      bio: "",
      location: "",
      joinedAt: new Date().toISOString(),
    };

    storage.setUsers([...users, newUser]);

    return newUser;
  };

  // Login
  const login = (email, password) => {
    const users = storage.getUsers();

    const user = users.find(
      (item) =>
        item.email === email &&
        item.password === password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    storage.setCurrentUser(user);
    setCurrentUser(user);
  };

  // Logout
  const logout = () => {
    storage.clearCurrentUser();
    setCurrentUser(null);
  };

  // Update Profile
  const updateCurrentUser = (updatedData) => {
    const users = storage.getUsers();

    const updatedUser = {
      ...currentUser,
      ...updatedData,
    };

    const updatedUsers = users.map((user) =>
      user.id === currentUser.id
        ? updatedUser
        : user
    );

    storage.setUsers(updatedUsers);
    storage.setCurrentUser(updatedUser);
    setCurrentUser(updatedUser);
  };

  const value = {
    currentUser,
    signup,
    login,
    logout,
    updateCurrentUser,
    isAuthenticated: !!currentUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// useAuth Hook
export function useAuth() {
  return useContext(AuthContext);
}