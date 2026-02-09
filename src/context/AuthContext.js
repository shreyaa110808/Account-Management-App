import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const storedUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;

  const [user, setUser] = useState(storedUser);
  const [error, setError] = useState("");

  // REGISTER
  const register = (name, email, password) => {

    setError(""); // clear old error

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === email)) {
      setError("User already exists");  
      return false;
    }

    const newUser = { name, email, password };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    // AUTO LOGIN 
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));
    setUser(newUser);

    return true;

  };

  // LOGIN
  const login = (email, password) => {

    setError(""); // clear old error

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!validUser) {
      setError("Invalid email or password");
      return false;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(validUser));
    setUser(validUser);

    return true;
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};
