import React from "react";
import { Box, Typography, Grid, Card } from "@mui/material";

import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import FavoriteIcon from "@mui/icons-material/Favorite";
import WineBarIcon from "@mui/icons-material/WineBar";
import SpaIcon from "@mui/icons-material/Spa";

import PageTitle from "../../components/shared/PageTitle";

const values = [
  {
    icon: EmojiEventsIcon,
    title: "Quality",
    description:
      "Every bottle represents our commitment to excellence and meticulous attention to detail.",
  },
  {
    icon: FavoriteIcon,
    title: "Heritage",
    description:
      "Four generations of winemaking tradition passed down through our family.",
  },
  {
    icon: WineBarIcon,
    title: "Craftsmanship",
    description:
      "Artisanal methods combined with modern techniques to create exceptional wines.",
  },
  {
    icon: SpaIcon,
    title: "Sustainability",
    description:
      "Organic practices and environmental stewardship for future generations.",
  },
];

export default function HistoryPage() {
  return (
    <Box sx={{ width: "100%", pb: 10 }}>
      <PageTitle
        title="Our Story"
        subtitle="A legacy of passion, tradition, and the pursuit of excellence."
      />

      <Box
        sx={{
          display: "flex",
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 3, md: 6 },
          mb: 12,
          gap: 6,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              mb: 2,
            }}
          >
            A Legacy Rooted in Tradition
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Our journey began in 1892 when our great-grandfather planted the
            first vines on what would become our family estate. Nestled in the
            heart of a pristine valley, our vineyards have witnessed over a
            century of dedication to the art of winemaking.
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Each generation has brought their own innovation while honoring the
            traditions that make our wines distinctive. We believe that great
            wine is made in the vineyard, and our commitment to sustainable
            practices ensures that our land will continue to produce exceptional
            grapes for generations to come.
          </Typography>

          <Typography color="text.secondary">
            Today, we combine time-honored techniques with modern precision to
            craft wines that express the unique character of our terroir. Every
            bottle tells the story of our passion, our heritage, and our
            unwavering pursuit of excellence.
          </Typography>
        </Box>

        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1701596744958-b494dcffe375?q=80&w=1200"
            alt="Wine cellar with barrels"
            sx={{
              width: "100%",
              height: 260,
              objectFit: "cover",
              borderRadius: 3,
              boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
            }}
          />

          <Box
            component="img"
            src="https://images.unsplash.com/photo-1761067673447-77c9a6849def?q=80&w=1200"
            alt="Vineyard landscape"
            sx={{
              width: "100%",
              height: 260,
              objectFit: "cover",
              borderRadius: 3,
              boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
            }}
          />
        </Box>
      </Box>

      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
          }}
        >
          Our Core Values
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          The principles that guide every decision we make, from vineyard to
          bottle.
        </Typography>
      </Box>

      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          px: { xs: 3, md: 0 },
          mb: 12,
        }}
      >
        <Grid container spacing={4} justifyContent="center">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <Grid item xs={12} sm={6} key={value.title}>
                <Card
                  elevation={0}
                  sx={{
                    p: 4,
                    height: 260,
                    textAlign: "center",
                    borderRadius: 4,
                    backgroundColor: "#FAF5EE",
                    border: "1px solid #E8DCC7",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: 70,
                      height: 70,
                      borderRadius: "50%",
                      backgroundColor: "#E8D7AB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    <Icon sx={{ color: "#5A122A", fontSize: 32 }} />
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 600,
                      mb: 1,
                      fontSize: 20,
                    }}
                  >
                    {value.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ maxWidth: 300 }}
                  >
                    {value.description}
                  </Typography>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
}

