import React from "react";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
} from "@mui/material";

import PageTitle from "../../components/shared/PageTitle";

const wines = [
  {
    id: 1,
    name: "Cabernet Reserve",
    category: "Reserve Collection",
    year: "2019",
    price: "€89,00",
    description:
      "Full-bodied red with notes of dark cherry, blackcurrant and subtle oak.",
    image:
      "https://images.unsplash.com/photo-1733248113944-c4f7dc132dac?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    name: "Chardonnay Estate",
    category: "Estate Selection",
    year: "2020",
    price: "€65,00",
    description:
      "Crisp and elegant, with hints of apple, pear and vanilla.",
    image:
      "https://images.unsplash.com/photo-1695048475495-6535686c473c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    name: "Pinot Noir Classic",
    category: "Classic Series",
    year: "2021",
    price: "€72,00",
    description:
      "Silky texture with red fruit flavours and earthy undertones.",
    image:
      "https://images.unsplash.com/photo-1733248113944-c4f7dc132dac?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    name: "Sauvignon Blanc",
    category: "Young Vintage",
    year: "2022",
    price: "€58,00",
    description:
      "Refreshing and vibrant with citrus and tropical aromas.",
    image:
      "https://images.unsplash.com/photo-1695048475495-6535686c473c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    name: "Vintner's Selection Merlot",
    category: "Special Edition",
    year: "2018",
    price: "€95,00",
    description:
      "Rich and complex with plum, chocolate and spice.",
    image:
      "https://images.unsplash.com/photo-1733248113944-c4f7dc132dac?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    name: "Riesling Reserve",
    category: "Reserve Collection",
    year: "2020",
    price: "€68,00",
    description:
      "Off-dry white with floral aromas and stone-fruit flavours.",
    image:
      "https://images.unsplash.com/photo-1695048475495-6535686c473c?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function PricingPage() {
  return (
    <Box sx={{ width: "100%", bgcolor: "background.default" }}>
      <PageTitle
        title="Pricing & Collection"
        subtitle="Explore our carefully curated selection of premium wines, each representing the finest expression of our craft and terroir."
      />

      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, md: 0 },
          pb: 8,
          display: "grid",
          gap: 4,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
          },
        }}
      >
        {wines.map((w) => (
          <Card
            key={w.id}
            sx={{
              borderRadius: 4,
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            <Box
              sx={{
                width: "100%",
                position: "relative",
                aspectRatio: "4 / 5",
                overflow: "hidden",
              }}
            >
              <CardMedia
                component="img"
                image={w.image}
                alt={w.name}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>

            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                pb: 0,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "text.secondary",
                  }}
                >
                  {w.category}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {w.year}
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: 18,
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                {w.name}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  minHeight: 40,
                }}
              >
                {w.description}
              </Typography>
            </CardContent>

            <CardActions
              sx={{
                px: 2.5,
                pb: 2.5,
                pt: 1,
                mt: "auto",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography sx={{ fontWeight: 600, color: "#5A122A" }}>
                  {w.price}
                </Typography>

                <Button
                  sx={{
                    textTransform: "none",
                    color: "#5A122A",
                  }}
                >
                  Request Details →
                </Button>
              </Box>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

