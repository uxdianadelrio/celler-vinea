import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from '@mui/material';

function WineCard({ title, subtitle, price, image }) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        boxShadow:
          '0 18px 45px rgba(15, 15, 15, 0.08)',
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#FFFFFF',
      }}
    >
      
      <Box
        sx={{
          position: 'relative',
          pt: '140%', 
          overflow: 'hidden',
        }}
      >
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          px: 3,
          pb: 3,
          pt: 2,
        }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontSize: 11,
              color: 'text.secondary',
            }}
          >
            {subtitle}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              mt: 0.5,
              fontWeight: 500,
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            sx={{ mt: 0.5, fontWeight: 500 }}
          >
            {price}
          </Typography>
        </Box>

        <Box sx={{ mt: 2 }}>
          <Button
            size="small"
            sx={{
              textTransform: 'none',
              fontSize: 12,
              px: 0,
              color: '#5A122A',
            }}
          >
            View Details →
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default WineCard;
