import { createContext, useState } from "react";
import { storage, generateId } from "../utils/storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    storage.getCurrentUser()
  );

  // Signup
  const signup = (userData) => {
    const users = storage.getUsers();

    const emailExists = users.find(
      (user) => user.email === userData.email
    );

    if (emailExists) {
      throw new Error("Email already registered");
    }

    const newUser = {
      id: generateId("usr"),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      bio: "",
      location: "",
      avatar: null,
      coverImage: null,
      joinedAt: new Date().toISOString(),
    };

    users.push(newUser);
    storage.setUsers(users);
  };

  // Login
  const login = (email, password) => {
    const users = storage.getUsers();

    const user = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const { password: _, ...safeUser } = user;

    setCurrentUser(safeUser);
    storage.setCurrentUser(safeUser);
  };

  // Logout
  const logout = () => {
    setCurrentUser(null);
    storage.clearCurrentUser();
  };

  // Update Profile
  const updateCurrentUser = (updatedData) => {
    const users = storage.getUsers();

    const updatedUsers = users.map((user) =>
      user.id === currentUser.id
        ? { ...user, ...updatedData }
        : user
    );

    storage.setUsers(updatedUsers);

    const updatedUser = {
      ...currentUser,
      ...updatedData,
    };

    setCurrentUser(updatedUser);
    storage.setCurrentUser(updatedUser);
  };

  const isAuthenticated = !!currentUser;

  const value = {
    currentUser,
    signup,
    login,
    logout,
    updateCurrentUser,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};