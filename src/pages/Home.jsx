// src/pages/Home.jsx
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
import { collection, getDocs } from "firebase/firestore";
import { db } from "../context/firebase";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ✅ for add to cart

  // ✅ Fetch products from Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(data);
      } catch (error) {
        console.error("❌ Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 🛍️ Loading and UI
  return (
    <Container sx={{ mt: 5 }}>
      <Typography
        variant="h4"
        gutterBottom
        fontWeight="bold"
        textAlign="center"
      >
        🛍️ Featured Products
      </Typography>

      {loading ? (
        <div className="flex justify-center mt-10">
          <CircularProgress />
        </div>
      ) : products.length === 0 ? (
        <Typography textAlign="center" mt={5}>
          No products found 😔
        </Typography>
      ) : (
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
                    "https://via.placeholder.com/200?text=No+Image"
                  }
                  alt={product.name}
                />
                <CardContent>
                  <Typography variant="h6" noWrap>
                    {product.name}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    variant="body2"
                    noWrap
                  >
                    {product.description}
                  </Typography>
                  <Typography color="green" fontWeight="bold" sx={{ mt: 1 }}>
                    Rs. {product.price?.toLocaleString()}
                  </Typography>
                </CardContent>
                <CardActions>
                  {/* ✅ Add to Cart */}
                  <Button
                    size="small"
                    variant="contained"
                    color="primary"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </Button>

                  {/* ✅ View Details */}
                  <Button
                    size="small"
                    variant="outlined"
                    color="secondary"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    View
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
