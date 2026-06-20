"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Divider,
  Stack,
  IconButton,
  TextField,
  Paper,
  Alert
} from '@mui/material';
import {
  DeleteOutlined as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingBagOutlined,
  LocalActivityOutlined,
  ArrowForward as ArrowIcon
} from '@mui/icons-material';
import { useStore } from '@/context/StoreContext';

export default function Cart() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    activePromo,
    applyPromoCode,
    removePromoCode
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
    0
  );

  let discount = 0;
  if (activePromo) {
    if (activePromo.type === 'percent') {
      discount = Math.round(subtotal * (activePromo.value / 100));
    } else {
      discount = activePromo.value;
    }
  }

  const finalTotal = Math.max(0, subtotal - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;

    const res = applyPromoCode(promoInput);
    if (res.success) {
      setPromoMessage({ type: 'success', text: res.message });
      setPromoInput('');
    } else {
      setPromoMessage({ type: 'error', text: res.message });
    }

    setTimeout(() => setPromoMessage(null), 5000);
  };

  const formattedINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  if (cart.length === 0) {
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
          <ShoppingBagOutlined sx={{ fontSize: 64, color: 'text.secondary', mb: 3 }} />
          <Typography variant="h4" sx={{ fontWeight: 300, mb: 1 }}>
            Your Shopping Bag is Empty
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Explore Chittu Collections and add sarees, kurtis, or jewels to your bag.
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
        Shopping Bag
      </Typography>

      <Grid container spacing={4}>
        {/* CART LIST */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={3}>
            {cart.map((item, idx) => {
              const itemPrice = item.product.discountPrice || item.product.price;
              const lineTotal = itemPrice * item.quantity;

              return (
                <Paper
                  key={`${item.product.id}-${item.selectedSize || 'none'}`}
                  sx={{
                    p: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 0,
                    backgroundColor: '#FFFFFF'
                  }}
                >
                  <Grid sx={{ alignItems: 'center' }} container spacing={3}>
                    {/* Thumbnail */}
                    <Grid size={{ xs: 12, sm: 2.5 }}>
                      <Box
                        sx={{
                          position: 'relative',
                          width: '100%',
                          pt: '130%',
                          border: '1px solid',
                          borderColor: 'divider',
                          overflow: 'hidden'
                        }}
                      >
                        <Box
                          component="img"
                          src={item.product.images[0]}
                          alt={item.product.title}
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                      </Box>
                    </Grid>

                    {/* Content Details */}
                    <Grid size={{ xs: 12, sm: 5.5 }}>
                      <Typography
                        variant="caption"
                        sx={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, color: 'secondary.main', display: 'block', mb: 0.5 }}
                      >
                        {item.product.category}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        component={Link}
                        href={`/product/${item.product.slug}`}
                        sx={{ fontWeight: 700, textDecoration: 'none', color: 'text.primary', '&:hover': { color: 'secondary.main' }, display: 'block', mb: 1 }}
                      >
                        {item.product.title}
                      </Typography>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Size: <strong>{item.selectedSize || 'Free Size'}</strong>
                      </Typography>

                      {/* Customization Details if applicable */}
                      {item.customBlouseDetails && (
                        <Box sx={{ mt: 1.5, p: 1.5, borderLeft: '2px solid #3D4A3E', backgroundColor: '#FAF9F6' }}>
                          <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'secondary.main', mb: 0.5 }}>
                            Custom Aari Work
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                            Sleeves: {item.customBlouseDetails.sleeveType === 'short' ? 'Short (5")' : item.customBlouseDetails.sleeveType === 'elbow' ? 'Elbow (10")' : 'Full (22")'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                            Back Neck: {item.customBlouseDetails.backNeck.replace('-', ' ').toUpperCase()}
                          </Typography>
                          {item.customBlouseDetails.notes && (
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontStyle: 'italic' }}>
                              Notes: "{item.customBlouseDetails.notes}"
                            </Typography>
                          )}
                        </Box>
                      )}
                    </Grid>

                    {/* Quantity Selector */}
                    <Grid size={{ xs: 6, sm: 2 }} sx={{ display: 'flex', justifyContent: 'center' }}>
                      <Stack direction="row" sx={{ border: '1px solid', borderColor: 'divider', alignItems: 'center' }}>
                        <IconButton
                          size="small"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedSize)}
                          sx={{ borderRadius: 0 }}
                        >
                          <RemoveIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                        <Typography variant="body2" sx={{ px: 2, fontWeight: 700 }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedSize)}
                          sx={{ borderRadius: 0 }}
                          disabled={item.quantity >= item.product.inventory}
                        >
                          <AddIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Stack>
                    </Grid>

                    {/* Price and delete button */}
                    <Grid size={{ xs: 6, sm: 2 }} sx={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {formattedINR(lineTotal)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ({formattedINR(itemPrice)} each)
                      </Typography>
                      <IconButton
                        color="inherit"
                        onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                        sx={{ mt: 1, '&:hover': { color: 'error.main' } }}
                        title="Remove Item"
                      >
                        <DeleteIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Paper>
              );
            })}
          </Stack>
        </Grid>

        {/* CART SUMMARY */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper
            sx={{
              p: 4,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: '#FFFFFF',
              position: 'sticky',
              top: 110
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 3 }}>
              Order Summary
            </Typography>

            <Stack spacing={2} sx={{ mb: 3 }}>
              <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>{formattedINR(subtotal)}</Typography>
              </Stack>
              <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                <Typography variant="body2" color="text.secondary">Estimated Shipping</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: 'secondary.main', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>Free</Typography>
              </Stack>

              {activePromo && (
                <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                  <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1}>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 700 }}>Discount ({activePromo.code})</Typography>
                    <IconButton size="small" onClick={removePromoCode} sx={{ p: 0.2, color: 'error.main' }} title="Remove Coupon">
                      <DeleteIcon sx={{ fontSize: 14 }} />
                    </IconButton>
                  </Stack>
                  <Typography variant="body2" color="success.main" sx={{ fontWeight: 700 }}>
                    -{formattedINR(discount)}
                  </Typography>
                </Stack>
              )}

              <Divider sx={{ my: 1 }} />

              <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Total Estimate</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 900, color: 'text.primary', fontSize: '1.2rem' }}>
                  {formattedINR(finalTotal)}
                </Typography>
              </Stack>
            </Stack>

            <Divider sx={{ mb: 3 }} />

            {/* Promo coupon input form */}
            <Box component="form" onSubmit={handleApplyPromo} sx={{ mb: 3 }}>
              <Typography variant="caption" sx={{ display: 'block', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'text.secondary', mb: 1 }}>
                Have a coupon code?
              </Typography>
              <Stack direction="row" spacing={1}>
                <TextField
                  placeholder="e.g. CHITTU10"
                  size="small"
                  fullWidth
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />
                <Button
                  type="submit"
                  variant="outlined"
                  startIcon={<LocalActivityOutlined />}
                  sx={{ px: 2, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.7rem' }}
                >
                  Apply
                </Button>
              </Stack>
            </Box>

            {promoMessage && (
              <Alert severity={promoMessage.type} icon={false} sx={{ mb: 3, borderRadius: 0, py: 0.5, fontSize: '0.75rem' }}>
                {promoMessage.text}
              </Alert>
            )}

            <Button
              component={Link}
              href="/checkout"
              variant="contained"
              fullWidth
              endIcon={<ArrowIcon />}
              sx={{ py: 1.8 }}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
