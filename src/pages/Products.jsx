// src/pages/Products.jsx
import { db } from "../context/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom"; // 👈 added for navigation
import { useCart } from "../context/CartContext"; // 👈 added for Add to Cart

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // 👈 for routing
  const { addToCart } = useCart(); // 👈 for cart function

  // 🔹 Fetch products from Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsData);
      } catch (error) {
        console.error("❌ Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 🕑 Loading state
  if (loading)
    return (
      <Container sx={{ textAlign: "center", mt: 10 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }} color="text.secondary">
          Loading products...
        </Typography>
      </Container>
    );

  // ❌ No product found
  if (products.length === 0)
    return (
      <Container sx={{ textAlign: "center", mt: 10 }}>
        <Typography variant="h6" color="text.secondary">
          No products found 😔
        </Typography>
      </Container>
    );

  // ✅ Product Grid
  return (
    <Container sx={{ mt: 5 }}>
      <Typography
        variant="h4"
        gutterBottom
        fontWeight="bold"
        textAlign="center"
      >
        🛒 All Products
      </Typography>

      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card
              sx={{
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-5px)" },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={
                  product.imageURL ||
                  "https://via.placeholder.com/300x200?text=No+Image"
                }
                alt={product.name}
              />
              <CardContent>
                <Typography variant="h6" noWrap>
                  {product.name}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  noWrap
                  sx={{ mb: 1 }}
                >
                  {product.description || "No description available"}
                </Typography>
                <Typography color="green" fontWeight="bold">
                  Rs. {product.price?.toLocaleString() || 0}
                </Typography>
              </CardContent>
              <CardActions sx={{ display: "flex", gap: 1 }}>
                <Button
                  size="small"
                  variant="contained"
                  color="primary"
                  fullWidth
                  onClick={() => navigate(`/product/${product.id}`)} // ✅ opens ProductDetail
                >
                  View Details
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="secondary"
                  fullWidth
                  onClick={() => addToCart(product)} // ✅ adds to cart
                >
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
