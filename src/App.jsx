
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout"; // ✅ Add this
import UserLayout from "./layouts/UserLayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OrderHistory from "./pages/OrderHistory";
function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* User Layout Routes */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} /> {/* ✅ Add this */}
          <Route path="/orders" element={<OrderHistory />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import AdminLayout from "./layouts/AdminLayout";
import AdminRoutes from "./routes/AdminRoutes";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2ce", // Blue shade
    },
    secondary: {
      main: "#f50057", // Pink accent
    },
    background: {
      default: "#f4f6f8",
      paper: "#fff",
    },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
    h5: {
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.6,
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* 👇 Default redirect to admin dashboard */}
          <Route path="/" element={<Navigate to="/admin" replace />} />

          {/* 👑 Admin routes */}
          <Route path="/admin/*" element={<AdminLayout />}>
            <Route path="*" element={<AdminRoutes />} />
          </Route>

          {/* ❌ Fallback for unmatched routes */}
          <Route path="*" element={<h2 style={{ textAlign: "center", marginTop: "50px" }}>404 - Page Not Found</h2>} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

