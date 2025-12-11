import React, { useEffect, useState } from 'react';
import { Box, Button, Typography, Stack } from '@mui/material';

const STORAGE_KEY = 'vinea-cookie-banner';

function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setOpen(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setOpen(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setOpen(false);
  };

  if (!open) return null;

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        p: 3,
        maxWidth: 360,
        borderRadius: 3,
        bgcolor: 'background.paper',
        boxShadow: 4,
        zIndex: 1300,
      }}
    >
      <Typography variant="body2" sx={{ mb: 2 }}>
        We use cookies to enhance your experience on our website.
      </Typography>

      <Stack direction="row" spacing={1} justifyContent="flex-end">
        <Button size="small" variant="outlined" onClick={decline}>
          Decline
        </Button>
        <Button size="small" variant="contained" onClick={accept}>
          Accept
        </Button>
      </Stack>
    </Box>
  );
}

export default CookieBanner;
