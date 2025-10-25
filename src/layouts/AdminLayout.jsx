import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  Avatar,
  Divider,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import AddBoxIcon from "@mui/icons-material/AddBox";
import EditIcon from "@mui/icons-material/Edit";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const drawerWidth = 240;

export default function AdminLayout() {
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/admin" },
    { text: "Manage Products", icon: <InventoryIcon />, path: "/admin/manage-products" },
    { text: "Add Product", icon: <AddBoxIcon />, path: "/admin/add-product" },
    { text: "Edit Product", icon: <EditIcon />, path: "/admin/edit-product" },
    { text: "Orders", icon: <ShoppingCartIcon />, path: "/admin/orders" },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      {/* 🔹 Top Navbar */}
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          background: "#1976d2",
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            🛍️ C-Commerce Admin Panel
          </Typography>
          <Avatar sx={{ bgcolor: "#fff", color: "#1976d2", fontWeight: 600 }}>A</Avatar>
        </Toolbar>
      </AppBar>

      {/* 🔹 Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#0d47a1",
            color: "#fff",
          },
        }}
      >
        <Toolbar />
        <Box sx={{ textAlign: "center", py: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Admin Menu
          </Typography>
        </Box>
        <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />

        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                selected={location.pathname === item.path}
                sx={{
                  color: "#fff",
                  "&.Mui-selected": { backgroundColor: "rgba(255,255,255,0.2)" },
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
                }}
              >
                <ListItemIcon sx={{ color: "#fff" }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* 🔹 Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f4f6f8",
          p: 3,
          mt: 8,
          minHeight: "100vh",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
