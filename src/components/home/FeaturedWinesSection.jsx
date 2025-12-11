import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import WineCard from "../shared/WineCard";

const wines = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1733248113944-c4f7dc132dac?q=80&w=1080",
    title: "Cabernet Reserve",
    subtitle: "Cabernet Sauvignon",
    price: "€89,00",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1695048475495-6535686c473c?q=80&w=1080",
    title: "Chardonnay Estate",
    subtitle: "Chardonnay",
    price: "€65,00",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1733248113944-c4f7dc132dac?q=80&w=1080",
    title: "Pinot Noir Classic",
    subtitle: "Pinot Noir",
    price: "€72,00",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1695048475495-6535686c473c?q=80&w=1080",
    title: "Sauvignon Blanc",
    subtitle: "Sauvignon Blanc",
    price: "€58,00",
  },
];

export default function FeaturedWinesSection() {
  return (
    <Box sx={{ my: { xs: 6, md: 10 } }}>
      <Typography
        variant="h4"
        align="center"
        sx={{
          mb: 1,
          fontWeight: 600,
          fontFamily: '"Playfair Display", serif',
        }}
      >
        Featured Wines
      </Typography>

      <Typography
        align="center"
        color="text.secondary"
        sx={{ maxWidth: 600, mx: "auto", mb: 6 }}
      >
        Discover our carefully curated selection of premium wines, each bottle
        telling a unique story of craftsmanship and terroir.
      </Typography>

      <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
        <Grid
          container
          spacing={4}
          justifyContent="center"
          alignItems="stretch"
        >
          {wines.map((wine) => (
            <Grid
              key={wine.id}
              item
              xs={12}
              sm={6}
              md={3}  // 4 columnas en desktop
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Box sx={{ width: 260 }}>
                <WineCard
                  image={wine.image}
                  title={wine.title}
                  subtitle={wine.subtitle}
                  price={wine.price}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
