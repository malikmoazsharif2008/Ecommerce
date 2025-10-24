import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db, storage } from "../firebase";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setProduct(docSnap.data());
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => setProduct({ ...product, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    await updateDoc(doc(db, "products", id), product);
    alert("✅ Product updated successfully!");
    navigate("/admin/manage-products");
  };

  return (
    <Card sx={{ maxWidth: 600, mx: "auto", borderRadius: 3, boxShadow: 4 }}>
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          ✏️ Edit Product
        </Typography>

        <Stack spacing={2}>
          <TextField label="Product Name" name="name" value={product.name} onChange={handleChange} />
          <TextField label="Price" name="price" value={product.price} onChange={handleChange} />
          <TextField label="Image URL" name="image" value={product.image} onChange={handleChange} />
          <TextField
            label="Description"
            name="description"
            value={product.description}
            onChange={handleChange}
            multiline
            rows={3}
          />
          <Button variant="contained" color="primary" onClick={handleUpdate}>
            Update Product
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
