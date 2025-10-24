import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function Dashboard() {
  const stats = [
    { title: "Total Products", value: 124 },
    { title: "Orders Today", value: 23 },
    { title: "Revenue", value: "$1,240" },
    { title: "Users Online", value: 56 },
  ];

  return (
    <>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Dashboard Overview
      </Typography>
      <Grid container spacing={3}>
        {stats.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="subtitle2" color="textSecondary">
                  {item.title}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
