"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Container,
  Typography,
  Grid,
  Button,
  Paper,
  Box
} from '@mui/material';
import {
  FavoriteBorder as FavoriteIcon,
  ShoppingBagOutlined
} from '@mui/icons-material';
import { getProducts } from '@/sanity/client';
import { Product } from '@/data/mockData';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useStore();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then((res) => {
      setAllProducts(res);
    });
  }, []);

  useEffect(() => {
    const items = allProducts.filter((p) => wishlist.includes(p.id));
    setWishlistItems(items);
  }, [allProducts, wishlist]);

  if (wishlist.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 12, textAlign: 'center' }}>
        <Paper
          elevation={0}
          sx={{
            p: 8,
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: '#FFFFFF',
            borderRadius: 0
          }}
        >
          <FavoriteIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 3 }} />
          <Typography variant="h4" sx={{ fontWeight: 300, mb: 1 }}>
            Your Wishlist is Empty
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Save your favorite sarees, kurtis, and jewels here for quick access later.
          </Typography>
          <Button component={Link} href="/catalog" variant="contained" sx={{ px: 4, py: 1.5 }}>
            Go to Catalog
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      <Typography variant="h2" sx={{ fontSize: '2.5rem', fontWeight: 300, mb: 6 }}>
        My Wishlist
      </Typography>

      <Grid container spacing={3}>
        {wishlistItems.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
