import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Chip,
  Stack,
} from '@mui/material';

function OfferCard({ title, description, price, label, cta }) {
  return (
    <Paper
      sx={{
        p: { xs: 3, md: 4 },
        backgroundImage:
          'linear-gradient(135deg, #E8D7AB 0%, #FFFFFF 60%, #FFFFFF 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
      elevation={0}
    >
      {label && (
        <Chip
          label={label}
          size="small"
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            bgcolor: '#5A122A',
            color: '#FFFFFF',
            '& .MuiChip-label': { fontSize: 11 },
          }}
        />
      )}

      <Stack spacing={2} sx={{ mt: 1 }}>
        <Typography variant="h4" sx={{ fontSize: 20 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>

        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography
            variant="h5"
            sx={{
              color: '#5A122A',
              fontFamily: "'Playfair Display','Times New Roman',serif",
            }}
          >
            {price}
          </Typography>
          <Button variant="outlined" color="primary">
            {cta}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

function SpecialOffersSection() {
  return (
    <Box sx={{ my: 8 }}>
      
      <Typography
        variant="h4"
        align="center"
        sx={{
          mb: 1,
          fontWeight: 600,
          fontFamily: '"Playfair Display", serif',
        }}
      >
        Special Offers
      </Typography>

      <Typography
        variant="body1"
        align="center"
        color="text.secondary"
        sx={{ maxWidth: 600, mx: 'auto', mb: 6 }}
      >
       
      </Typography>

      <Box
        sx={{
          maxWidth: 900,
          mx: 'auto',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 3,
        }}
      >
        <OfferCard
          title="Collector's Reserve 2018"
          label="Limited Edition"
          description="An exceptional vintage from our oldest vines. Only 500 bottles produced. Notes of dark cherry, oak, and subtle spice."
          price="€195,00"
          cta="Learn More"
        />

        <OfferCard
          title="Vineyard Tour & Tasting"
          label="Member Exclusive"
          description="Join us for an intimate experience at our estate. Private tour, barrel tasting, and a selection of our finest wines."
          price="€150,00"
          cta="Book Now"
        />
      </Box>
    </Box>
  );
}

export default SpecialOffersSection;
