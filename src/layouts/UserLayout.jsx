import { Outlet, Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState, useEffect } from "react";
import { auth } from "../context/firebase"; // ✅ Firebase Auth import
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function UserLayout() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const toggleDrawer = () => setOpen(!open);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Cart", path: "/cart" },
  ];

  // 🔹 Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // 🔹 Logout handler
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        overflowX: "hidden",
        bgcolor: "#f9f9f9",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ✅ Navbar */}
      <AppBar
        position="static"
        sx={{
          background: "linear-gradient(90deg, #1565c0, #1976d2)",
          width: "100vw",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 2, md: 6 },
          }}
        >
          {/* 🛍️ Logo */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              color: "white",
              fontWeight: "bold",
              fontSize: "1.4rem",
              "&:hover": { color: "#e3f2fd" },
            }}
          >
            🛍️ E-Commerce
          </Typography>

          {/* 💻 Desktop Navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            {navLinks.map((link) => (
              <Button
                key={link.path}
                component={Link}
                to={link.path}
                sx={{
                  color: "white",
                  textTransform: "none",
                  fontSize: "1rem",
                  "&:hover": { color: "#bbdefb" },
                }}
              >
                {link.label}
              </Button>
            ))}

            {/* 🔐 Auth Buttons */}
            {user ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {/* 👤 User Avatar */}
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2px solid white",
                    cursor: "pointer",
                  }}
                >
                  <img
                    src={
                      user.photoURL ||
                      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    }
                    alt="User"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>

                {/* 👋 Optional user name or email */}
                <Typography sx={{ color: "white", fontSize: "0.9rem" }}>
                  {user.displayName || user.email?.split("@")[0]}
                </Typography>

                {/* 📦 My Orders Button ✅ (Step 4 Added) */}
                <Button
                  component={Link}
                  to="/orders"
                  variant="outlined"
                  color="inherit"
                  sx={{
                    textTransform: "none",
                    color: "white",
                    borderColor: "white",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  My Orders
                </Button>

                {/* 🚪 Logout Button */}
                <Button
                  onClick={handleLogout}
                  color="error"
                  variant="outlined"
                  sx={{
                    textTransform: "none",
                    borderColor: "white",
                    color: "white",
                    "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                  }}
                >
                  Logout
                </Button>
              </Box>
            ) : (
              <Button
                component={Link}
                to="/login"
                color="inherit"
                variant="outlined"
                sx={{ textTransform: "none", color: "white" }}
              >
                Login
              </Button>
            )}
          </Box>

          {/* 📱 Mobile Menu Icon */}
          <IconButton
            color="inherit"
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={toggleDrawer}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* 📱 Mobile Drawer */}
      <Drawer anchor="right" open={open} onClose={toggleDrawer}>
        <Box sx={{ width: 220 }} role="presentation" onClick={toggleDrawer}>
          <List>
            {navLinks.map((link) => (
              <ListItem
                button
                key={link.path}
                component={Link}
                to={link.path}
                sx={{
                  textAlign: "center",
                  "&:hover": { backgroundColor: "#e3f2fd" },
                }}
              >
                <ListItemText primary={link.label} />
              </ListItem>
            ))}

            {/* Auth Options */}
            {user ? (
              <>
                {/* ✅ My Orders in Drawer too */}
                <ListItem button component={Link} to="/orders">
                  <ListItemText primary="My Orders" sx={{ textAlign: "center" }} />
                </ListItem>
                <ListItem button onClick={handleLogout}>
                  <ListItemText primary="Logout" sx={{ textAlign: "center" }} />
                </ListItem>
              </>
            ) : (
              <ListItem button component={Link} to="/login">
                <ListItemText primary="Login" sx={{ textAlign: "center" }} />
              </ListItem>
            )}
          </List>
        </Box>
      </Drawer>

      {/* 📄 Page Content */}
      <Box
        component="main"
        sx={{
          flex: 1,
          width: "100vw",
          px: { xs: 2, md: 4 },
          py: 4,
        }}
      >
        <Outlet />
      </Box>

      {/* 🦶 Footer */}
      <Box
        sx={{
          textAlign: "center",
          py: 3,
          borderTop: "1px solid #ddd",
          color: "gray",
          mt: "auto",
          width: "100%",
        }}
      >
        © {new Date().getFullYear()} E-commerce | User Panel
      </Box>
    </Box>
  );
}
