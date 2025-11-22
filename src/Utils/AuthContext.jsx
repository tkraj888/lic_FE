// import React, { createContext, useState, useEffect } from "react";
// import { decodeToken } from "./authUtils";
// import Navbar from "../Components/Navbar";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   // Check token on mount
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       const decodedUser = decodeToken(token);
//       setUser(decodedUser);
//     }
//   }, []);

//   // Login function
//   const login = (token) => {
//     localStorage.setItem("token", token);
//     const decodedUser = decodeToken(token);
//     setUser(decodedUser); // Update user state
//   };

//   // Logout function
//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("refreshToken");
//     setUser(null); // Reset user state
//     window.location.href = "/login"; // Redirect to login
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
// export default AuthProvider;





import React, { createContext, useState, useEffect } from "react";
import { decodeToken } from "./authUtils";

// Create context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [logoutTimer, setLogoutTimer] = useState(null);

  // 🔹 Logout function
  const logout = () => {
    console.warn("Logging out user (token expired or manual).");

    // Clear tokens
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");

    // Clear user state and timer
    setUser(null);
    if (logoutTimer) clearTimeout(logoutTimer);

    // Redirect to sign-in page
    window.location.href = "/signin"; // 👈 change route if your sign-in page path differs
  };

  // 🔹 Automatically schedule logout when token will expire
  const setupAutoLogout = (exp) => {
    const currentTime = Date.now();
    const expiryTime = exp * 1000; // convert seconds → milliseconds
    const timeout = expiryTime - currentTime;

    if (timeout > 0) {
      console.log(`Auto logout in ${(timeout / 1000 / 60).toFixed(2)} minutes`);
      const timer = setTimeout(() => {
        logout(); // trigger logout automatically
      }, timeout);
      setLogoutTimer(timer);
    } else {
      // already expired
      logout();
    }
  };

  // 🔹 Login function (called after successful sign-in)
  const login = (token) => {
    try {
      localStorage.setItem("token", token);
      const decodedUser = decodeToken(token);
      if (decodedUser) {
        setUser(decodedUser);
        // Set header on your api1 instance:
        api1.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        setupAutoLogout(decodedUser.exp);
      } else {
        logout();
      }
    } catch (err) {
      console.error("Error decoding token:", err);
      logout();
    }
  };
  

  // 🔹 Check for token on mount
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      const decodedUser = decodeToken(token);
      const currentTime = Date.now() / 1000; // current time in seconds

      if (decodedUser && decodedUser.exp > currentTime) {
        setUser(decodedUser);
        setupAutoLogout(decodedUser.exp);
      } else {
        console.warn("Stored JWT expired. Logging out.");
        logout();
      }
    }
  }, []); // only runs once on mount

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
