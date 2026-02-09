import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";

import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Account from "./components/account/Account";
import Navbar from "./components/layout/Navbar";
import DashboardLayout from "./components/layout/DashboardLayout";
import PrivateRoute from "./routes/PrivateRoute";
import { AuthContext } from "./context/AuthContext";

function App() {

  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Navbar />
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/account"
          element={
            <PrivateRoute user={user}>
              <DashboardLayout>
                <Account />
              </DashboardLayout>
            </PrivateRoute>

          }
        />

        {/* Default route */}
        <Route path="*" element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;
