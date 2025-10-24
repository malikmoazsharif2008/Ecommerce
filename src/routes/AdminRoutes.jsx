import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../admin/Dashboard";
import ManageProducts from "../admin/ManageProducts";
import AddProduct from "../admin/AddProduct";
import EditProduct from "../admin/EditProduct";
import Orders from "../admin/Orders";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/manage-products" element={<ManageProducts />} />
      <Route path="/add-product" element={<AddProduct />} />
      <Route path="/edit-product" element={<EditProduct />} />
      <Route path="/orders" element={<Orders />} />
    </Routes>
  );
}
