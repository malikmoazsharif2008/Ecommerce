// src/pages/ProductDetail.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../context/firebase";
import { useCart } from "../context/CartContext"; // 👈 added
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // 👈 added

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() }); // ✅ add id too
        } else {
          console.log("❌ No such product!");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <Container sx={{ textAlign: "center", mt: 10 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }} color="text.secondary">
          Loading product...
        </Typography>
      </Container>
    );

  if (!product)
    return (
      <Container sx={{ textAlign: "center", mt: 10 }}>
        <Typography variant="h6" color="text.secondary">
          Product not found 😔
        </Typography>
      </Container>
    );

  return (
    <Container sx={{ mt: 5 }}>
      <Grid container spacing={4} justifyContent="center">
        {/* Product Image */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              boxShadow: 4,
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <CardMedia
              component="img"
              height="400"
              image={
                product.imageURL ||
                "https://via.placeholder.com/400x300?text=No+Image"
              }
              alt={product.name}
            />
          </Card>
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <Card sx={{ boxShadow: 0 }}>
            <CardContent>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                {product.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {product.description || "No description available"}
              </Typography>
              <Typography
                variant="h5"
                color="green"
                fontWeight="bold"
                gutterBottom
              >
                Rs. {product.price?.toLocaleString() || 0}
              </Typography>
              <Button
                variant="contained"
                color="primary"
                size="large"
                sx={{ mt: 2 }}
                onClick={() => addToCart(product)} // ✅ working now
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
