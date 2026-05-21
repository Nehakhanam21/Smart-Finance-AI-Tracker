import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ForgotPassword from "./ForgotPassword";


import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

function App() {

  // ✅ TEMPORARY LOGIN FIX
  // App will always open login page first
  const [token, setToken] = useState(null);

  return (
    <BrowserRouter>
<ToastContainer
  position="top-right"
  autoClose={3000}
/>

      <Routes>

        {/* LOGIN PAGE */}
        <Route
          path="/"
          element={
            token ? (
              <Dashboard setToken={setToken} />
            ) : (
              <Login setToken={setToken} />
            )
          }
        />

        {/* REGISTER PAGE */}
        <Route
          path="/register"
          element={<Signup />}
        />

<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

      </Routes>

    </BrowserRouter>
    
  );
}

export default App;