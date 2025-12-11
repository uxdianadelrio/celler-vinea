import React from 'react';
import { Box, Container } from '@mui/material';
import HeroSection from '../../components/home/HeroSection';
import FeaturedWinesSection from '../../components/home/FeaturedWinesSection';
import SpecialOffersSection from '../../components/home/SpecialOffersSection';

function HomePage() {
  return (
    <Box>
      
      <Box
        sx={{
          position: 'relative',
          left: '50%',
          right: '50%',
          marginLeft: '-50vw',
          marginRight: '-50vw',
          width: '100vw',
        }}
      >
        <HeroSection />
      </Box>

      
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 6, md: 8 },
        }}
      >
        <FeaturedWinesSection />
        <SpecialOffersSection />
      </Container>
    </Box>
  );
}

export default HomePage;
