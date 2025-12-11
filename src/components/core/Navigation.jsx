import React from 'react';
import { Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

function Navigation({ navItems, isActive }) {
  return (
    <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
      {navItems.map((item) => (
        <Button
          key={item.to}
          component={RouterLink}
          to={item.to}
          sx={{
            textTransform: 'none',
            fontSize: 14,
            color: isActive(item.to) ? 'primary.main' : 'text.secondary',
          }}
        >
          {item.label}
        </Button>
      ))}
    </Box>
  );
}

export default Navigation;
