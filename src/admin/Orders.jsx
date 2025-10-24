import React from "react";
import { Typography, Box } from "@mui/material";

export default function Orders() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        📦 Orders
      </Typography>
      <Typography variant="body1">No orders available yet.</Typography>
    </Box>
  );
}
