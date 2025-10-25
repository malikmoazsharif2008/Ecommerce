// src/pages/Checkout.jsx
import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../context/firebase";
import { getAuth } from "firebase/auth"; // ✅ Added for user email
import {
  Container,
  TextField,
  Button,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Box,
  Alert,
} from "@mui/material";
import { useCart } from "../context/CartContext"; // ✅ if you have CartContext

export default function Checkout() {
  const { cartItems, clearCart } = useCart(); // get cart items
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    payment: "COD",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = async () => {
    if (!form.name || !form.address || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    const auth = getAuth();
    const user = auth.currentUser;

    setLoading(true);
    try {
      await addDoc(collection(db, "orders"), {
        ...form,
        cartItems,
        total: cartItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
        createdAt: Timestamp.now(),
        userEmail: user ? user.email : "guest", // ✅ Save logged-in user's email
      });
      setSuccess(true);
      clearCart();
    } catch (err) {
      console.error("Error saving order:", err);
      alert("Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom textAlign="center">
        🧾 Checkout
      </Typography>

      {success ? (
        <Alert severity="success" sx={{ mt: 3 }}>
          ✅ Order placed successfully! Thank you for shopping.
        </Alert>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 3 }}>
          <TextField
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
            fullWidth
            multiline
          />
          <TextField
            label="Phone Number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            fullWidth
          />

          <Box>
            <FormLabel>Payment Method</FormLabel>
            <RadioGroup
              name="payment"
              value={form.payment}
              onChange={handleChange}
              row
            >
              <FormControlLabel
                value="COD"
                control={<Radio />}
                label="Cash on Delivery"
              />
              <FormControlLabel
                value="Card"
                control={<Radio />}
                label="Credit/Debit Card"
              />
            </RadioGroup>
          </Box>

          <Button
            variant="contained"
            color="primary"
            onClick={handleOrder}
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </Button>
        </Box>
      )}
    </Container>
  );
}
