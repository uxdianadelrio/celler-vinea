import React from "react";
import { Typography, Box } from "@mui/material";

export default function PageTitle({ title, subtitle }) {
  return (
    <Box
      sx={{
        textAlign: "center",
        mt: { xs: 4, md: 6 }, // espacio desde la navbar
        mb: 6,                // espacio hacia el contenido
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontFamily: '"Playfair Display", serif',
          fontWeight: 700,
          mb: 1,
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography
          sx={{
            maxWidth: 650,
            mx: "auto",
            color: "text.secondary",
            fontSize: 16,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
