import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

function Footer() {
  return (
    <Box sx={{ mt: 8, py: 4, borderTop: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
      <Stack direction="row" spacing={3} justifyContent="center" sx={{ mb: 2 }}>
        <Typography component={RouterLink} to="/" sx={{ textDecoration: 'none', color: 'text.secondary' }}>
          Home
        </Typography>
        <Typography component={RouterLink} to="/history" sx={{ textDecoration: 'none', color: 'text.secondary' }}>
          Story
        </Typography>
        <Typography component={RouterLink} to="/pricing" sx={{ textDecoration: 'none', color: 'text.secondary' }}>
          Pricing
        </Typography>
        <Typography component={RouterLink} to="/contact" sx={{ textDecoration: 'none', color: 'text.secondary' }}>
          Contact
        </Typography>
      </Stack>

      <Typography variant="caption" color="text.secondary">
        © 2025 Signature Wines. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
