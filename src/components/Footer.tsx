"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  TextField,
  Button,
  Divider,
  Rating
} from '@mui/material';
import {
  Phone as PhoneIcon,
  Room as RoomIcon,
  AccessTime as AccessTimeIcon,
  Star as StarIcon,
  Send as SendIcon
} from '@mui/icons-material';
import { STORE_DETAILS } from '@/data/mockData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid',
        borderColor: 'divider',
        pt: 8,
        pb: 4,
        color: 'text.primary',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {/* Column 1: Brand Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                mb: 2,
                fontSize: '1.1rem'
              }}
            >
              Chittu Collections
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 320 }}>
              {STORE_DETAILS.description}
            </Typography>

            {/* Google Rating Badge */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#FAF9F6',
                  p: 1.5,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 900, mr: 1, fontSize: '1rem', display: 'flex', alignItems: 'center' }}>
                  {STORE_DETAILS.rating}
                  <StarIcon sx={{ color: '#E4A853', fontSize: 18, ml: 0.5 }} />
                </Typography>
                <Box>
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, fontSize: '0.7rem', color: 'text.primary', textTransform: 'uppercase' }}>
                    Google Reviews
                  </Typography>
                  <Rating value={4.7} precision={0.1} readOnly size="small" sx={{ fontSize: '0.75rem' }} />
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Column 2: Quick Links */}
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                mb: 2,
                color: 'text.primary'
              }}
            >
              Collections
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography component={Link} href="/catalog?category=sarees" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
                Sarees
              </Typography>
              <Typography component={Link} href="/catalog?category=kurtis" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
                Branded Kurtis
              </Typography>
              <Typography component={Link} href="/catalog?category=kids" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
                Kids Traditional
              </Typography>
              <Typography component={Link} href="/catalog?category=jewels" variant="body2" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
                Jewelry Set
              </Typography>
            </Box>
          </Grid>

          {/* Column 3: Contact & Hours */}
          <Grid size={{ xs: 6, md: 3 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                mb: 2,
                color: 'text.primary'
              }}
            >
              Store Information
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <RoomIcon sx={{ color: 'secondary.main', fontSize: 20, mt: 0.3 }} />
                <Typography variant="body2" color="text.secondary">
                  {STORE_DETAILS.address}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary" component="a" href={`tel:${STORE_DETAILS.phone.replace(/\s+/g, '')}`} sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
                  {STORE_DETAILS.phone}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <AccessTimeIcon sx={{ color: 'secondary.main', fontSize: 20, mt: 0.3 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
                    {STORE_DETAILS.hours.status}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Mon - Sat: {STORE_DETAILS.hours.weekdays}<br />
                    Sun: {STORE_DETAILS.hours.sunday}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Column 4: Newsletter */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                mb: 2,
                color: 'text.primary'
              }}
            >
              Newsletter
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Subscribe to get alerts on new unique sarees arrivals & discount coupons.
            </Typography>
            {subscribed ? (
              <Typography variant="body2" sx={{ color: 'secondary.main', fontWeight: 700 }}>
                Thank you for subscribing!
              </Typography>
            ) : (
              <Box component="form" onSubmit={handleSubscribe} sx={{ display: 'flex', gap: 0.5 }}>
                <TextField
                  placeholder="Your email address"
                  size="small"
                  variant="outlined"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{
                    flexGrow: 1,
                    '& .MuiInputBase-input': { fontSize: '0.8rem', py: 1.5 }
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  aria-label="Subscribe"
                  sx={{
                    p: 1.5,
                    minWidth: 50,
                    backgroundColor: 'primary.main',
                    border: '1px solid',
                    borderColor: 'primary.main',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      color: 'primary.main'
                    }
                  }}
                >
                  <SendIcon sx={{ fontSize: 16 }} />
                </Button>
              </Box>
            )}
          </Grid>
        </Grid>

        <Divider />

        {/* Footer Bottom */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', pt: 4, pb: 1, gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} Chittu Collections. All Rights Reserved. Crafted with Elegance in Neyveli, India.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Typography component={Link} href="/catalog" variant="caption" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
              Sarees Catalog
            </Typography>
            <Typography component={Link} href="/blog" variant="caption" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
              Fashion Blog
            </Typography>
            <Typography component={Link} href="/wishlist" variant="caption" color="text.secondary" sx={{ textDecoration: 'none', '&:hover': { color: 'secondary.main' } }}>
              Wishlist
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
