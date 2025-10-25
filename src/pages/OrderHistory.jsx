import { useEffect, useState } from "react";
import { db } from "../context/firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Divider,
  CircularProgress,
  Box,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();
  const user = auth.currentUser;

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const q = query(
          collection(db, "orders"),
          where("userEmail", "==", user.email),
          orderBy("createdAt", "desc")
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (loading)
    return (
      <Container sx={{ textAlign: "center", mt: 5 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading your orders...</Typography>
      </Container>
    );

  if (orders.length === 0)
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h5">You have no orders yet 😔</Typography>
      </Container>
    );

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        📦 Your Orders
      </Typography>
      {orders.map((order) => (
        <Card key={order.id} sx={{ mb: 3, p: 2, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h6">
              Order ID: {order.id}
            </Typography>
            <Typography color="text.secondary">
              Placed on: {order.createdAt.toDate().toLocaleString()}
            </Typography>
            <Typography sx={{ mt: 1 }}>
              <strong>Name:</strong> {order.name}
            </Typography>
            <Typography>
              <strong>Address:</strong> {order.address}
            </Typography>
            <Typography>
              <strong>Phone:</strong> {order.phone}
            </Typography>
            <Typography>
              <strong>Payment:</strong> {order.paymentMethod}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" fontWeight="bold">
              Items:
            </Typography>
            <List dense>
              {order.items.map((item, idx) => (
                <ListItem key={idx}>
                  <ListItemText
                    primary={`${item.name} (x${item.quantity})`}
                    secondary={`Rs. ${(item.price * item.quantity).toLocaleString()}`}
                  />
                </ListItem>
              ))}
            </List>

            <Typography variant="h6" color="green" sx={{ mt: 2 }}>
              Total: Rs. {order.total.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
