import { useCart } from "../context/CartContext";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Grid,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, clearCart, setCart } = useCart();
  const navigate = useNavigate();

  // ✅ Update quantity functions
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0)
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h5" align="center">
          Your cart is empty 😔
        </Typography>
      </Container>
    );

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        🛒 Your Cart
      </Typography>

      <Grid container spacing={3}>
        {cart.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={item.imageURL}
                alt={item.name}
              />
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography color="text.secondary">
                  Rs. {item.price.toLocaleString()}
                </Typography>

                {/* ✅ Quantity controls */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 1,
                  }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => decreaseQty(item.id)}
                  >
                    −
                  </Button>
                  <Typography>{item.quantity}</Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => increaseQty(item.id)}
                  >
                    +
                  </Button>
                </Box>
              </CardContent>

              <CardActions>
                <Button
                  color="error"
                  variant="outlined"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ✅ Total & Checkout section */}
      <Box
        sx={{
          mt: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h5">
          Total: Rs. {total.toLocaleString()}
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button variant="outlined" color="error" onClick={clearCart}>
            Clear Cart
          </Button>

          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
