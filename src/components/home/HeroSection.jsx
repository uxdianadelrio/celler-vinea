import React from 'react';
import { Box, Typography, Button } from '@mui/material';

function HeroSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        height: { xs: '70vh', md: '80vh' },
        overflow: 'hidden',
      }}
    >
      
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url(https://images.unsplash.com/photo-1760681554226-197f4c977e42?auto=format&fit=crop&w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'scale(1.02)',
        }}
      />
      
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(0,0,0,0.35)',
        }}
      />
      
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#FFFFFF',
          px: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            mb: 2,
            fontSize: { xs: 40, md: 52 },
          }}
        >
          VINEA
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            maxWidth: 480,
            mb: 4,
            fontSize: { xs: 14, md: 16 },
            opacity: 0.9,
          }}
        >
          Crafted with tradition, passion, and excellence.
        </Typography>
        <Button
          variant="contained"
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: 0,
            bgcolor: '#5A122A',
            '&:hover': {
              bgcolor: '#4a0f22',
            },
          }}
        >
          Explore Collection
        </Button>
      </Box>
    </Box>
  );
}

export default HeroSection;
