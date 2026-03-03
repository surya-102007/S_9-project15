import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./Login";
import ProductsBased from "./ProductsBased";
import UserBased from "./UserBased";

function App() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) {
      setRole(savedRole);
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setRole={setRole} />} />
<Route
  path="/admin"
  element={role === "admin" ? <ProductsBased setRole={setRole} /> : <Navigate to="/" />}
/>

<Route
  path="/user"
  element={role === "user" ? <UserBased setRole={setRole} /> : <Navigate to="/" />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;