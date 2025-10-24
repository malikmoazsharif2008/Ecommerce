import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  LinearProgress,
} from "@mui/material";
import { db, storage } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    imageUrl: "",
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleChange = (e) =>
    setProduct({ ...product, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) return alert("Please select an image first.");
    setUploading(true);

    const storageRef = ref(storage, `products/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(prog);
      },
      (error) => {
        console.error(error);
        setUploading(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((url) => {
          setProduct((prev) => ({ ...prev, imageUrl: url }));
          setUploading(false);
        });
      }
    );
  };

  const handleSubmit = async () => {
    if (!product.name || !product.price || !product.imageUrl)
      return alert("Please fill all fields and upload image first.");

    try {
      await addDoc(collection(db, "products"), product);
      alert("✅ Product added successfully!");
      setProduct({ name: "", price: "", description: "", imageUrl: "" });
      setFile(null);
      setProgress(0);
    } catch (error) {
      console.error("Error adding product: ", error);
    }
  };

  return (
    <Card
      sx={{
        maxWidth: 600,
        mx: "auto",
        borderRadius: 3,
        boxShadow: 4,
        p: 2,
      }}
    >
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          ➕ Add New Product
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Product Name"
            name="name"
            value={product.name}
            onChange={handleChange}
          />
          <TextField
            label="Price"
            name="price"
            value={product.price}
            onChange={handleChange}
          />
          <TextField
            label="Description"
            name="description"
            value={product.description}
            onChange={handleChange}
            multiline
            rows={3}
          />

          <Button variant="outlined" component="label">
            {file ? "Change Image" : "Upload Image"}
            <input type="file" hidden onChange={handleFileChange} accept="image/*" />
          </Button>

          {uploading && (
            <>
              <Typography variant="body2">
                Uploading... {Math.round(progress)}%
              </Typography>
              <LinearProgress variant="determinate" value={progress} />
            </>
          )}

          {!uploading && file && !product.imageUrl && (
            <Button variant="contained" color="primary" onClick={handleUpload}>
              Upload Now
            </Button>
          )}

          {product.imageUrl && (
            <Box>
              <Typography variant="body2">Preview:</Typography>
              <img
                src={product.imageUrl}
                alt="Product"
                style={{
                  width: "100%",
                  maxHeight: 200,
                  objectFit: "cover",
                  borderRadius: 8,
                  marginTop: 8,
                }}
              />
            </Box>
          )}

          <Button variant="contained" color="success" onClick={handleSubmit}>
            Add Product
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
