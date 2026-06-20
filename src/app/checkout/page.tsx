"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Divider,
  Stack,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Paper,
  Alert
} from '@mui/material';
import {
  CheckCircleOutlined as SuccessIcon,
  CreditCardOffOutlined as CardOffIcon,
  LocalShippingOutlined as CodIcon,
  ArrowBack as BackIcon,
  ShoppingBagOutlined
} from '@mui/icons-material';
import { useStore, SimulatedOrder } from '@/context/StoreContext';

export default function Checkout() {
  const { cart, activePromo, submitOrder } = useStore();

  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('cod'); // Frozen to COD
  const [placedOrder, setPlacedOrder] = useState<SimulatedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !address.trim() || !city.trim() || !pinCode.trim()) {
      setError('Please fill in all required fields (marked with *).');
      return;
    }

    if (cart.length === 0) {
      setError('Your shopping bag is empty.');
      return;
    }

    try {
      const fullAddress = `${address}, ${city} - ${pinCode}, India`;
      const order = submitOrder({
        name,
        email,
        phone,
        address: fullAddress
      });
      setPlacedOrder(order);
      setError(null);
    } catch (err) {
      setError('An error occurred while placing the order. Please try again.');
    }
  };

  const formattedINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // SUCCESS SCREEN
  if (placedOrder) {
    return (
      <Container maxWidth="md" sx={{ py: 12, textAlign: 'center' }}>
        <Paper
          elevation={0}
          sx={{
            p: 8,
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: '#FFFFFF',
            borderRadius: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3
          }}
        >
          <SuccessIcon sx={{ fontSize: 72, color: 'success.main' }} />
          <Typography variant="h3" sx={{ fontWeight: 300, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Order Placed Successfully!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 450 }}>
            Thank you for shopping at Chittu Collections. Your order has been registered and is being processed.
          </Typography>

          <Box
            sx={{
              p: 3,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: '#FAF9F6',
              width: '100%',
              maxWidth: 480,
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
              mt: 2
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              ORDER ID: <span style={{ color: '#3D4A3E' }}>{placedOrder.id}</span>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Customer: <strong>{placedOrder.customerName}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Phone: <strong>{placedOrder.customerPhone}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Delivery Address: <strong>{placedOrder.customerAddress}</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Payment Method: <strong>{placedOrder.paymentMethod} (COD)</strong>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Total Amount: <strong>{formattedINR(placedOrder.total)}</strong>
            </Typography>
          </Box>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
            A manager will call you at {placedOrder.customerPhone} to verify the delivery details before dispatching.
          </Typography>

          <Button component={Link} href="/catalog" variant="contained" sx={{ px: 4, py: 1.5, mt: 3 }}>
            Continue Shopping
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      <Button
        component={Link}
        href="/cart"
        startIcon={<BackIcon />}
        sx={{ mb: 4, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem', color: 'text.secondary' }}
      >
        Return to Shopping Bag
      </Button>

      <Typography variant="h2" sx={{ fontSize: '2.5rem', fontWeight: 300, mb: 6 }}>
        Checkout Details
      </Typography>

      <Grid container spacing={5}>
        {/* BILLING / SHIPPING FORM */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper
            component="form"
            onSubmit={handlePlaceOrder}
            sx={{
              p: 4,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              gap: 3.5
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Shipping Details
            </Typography>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  label="Full Name *"
                  fullWidth
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Phone Number *"
                  fullWidth
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 88709 79503"
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Email Address (Optional)"
                  fullWidth
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  label="Street Address *"
                  fullWidth
                  multiline
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House No, Street Name, Back side of school, Indira Nagar"
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="City / Town *"
                  fullWidth
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Neyveli"
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Pin Code *"
                  fullWidth
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="607308"
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />
              </Grid>
            </Grid>

            <Divider />

            {/* PAYMENT METHODS (FROZEN TO COD) */}
            <FormControl component="fieldset">
              <FormLabel component="legend" sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'text.primary', mb: 2 }}>
                Payment Method
              </FormLabel>
              <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                {/* Cash on Delivery (Active) */}
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    mb: 2,
                    borderColor: paymentMethod === 'cod' ? 'secondary.main' : 'divider',
                    backgroundColor: paymentMethod === 'cod' ? 'rgba(61, 74, 62, 0.02)' : 'transparent',
                    borderRadius: 0
                  }}
                >
                  <FormControlLabel
                    value="cod"
                    control={<Radio sx={{ color: 'secondary.main', '&.Mui-checked': { color: 'secondary.main' } }} />}
                    label={
                      <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1}>
                        <CodIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
                        <Box sx={{ ml: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            Cash on Delivery (COD)
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Pay with cash upon package delivery. Available in Neyveli and surrounding areas.
                          </Typography>
                        </Box>
                      </Stack>
                    }
                  />
                </Paper>

                {/* Credit/Debit Card (Disabled) */}
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    mb: 2,
                    borderColor: 'divider',
                    opacity: 0.5,
                    backgroundColor: 'rgba(0,0,0,0.02)',
                    borderRadius: 0
                  }}
                >
                  <FormControlLabel
                    value="card"
                    disabled
                    control={<Radio />}
                    label={
                      <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1}>
                        <CardOffIcon sx={{ fontSize: 20 }} />
                        <Box sx={{ ml: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                            Credit / Debit Card (Online Gateway)
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Online card gateway is temporarily disabled. Please use COD.
                          </Typography>
                        </Box>
                      </Stack>
                    }
                  />
                </Paper>

                {/* UPI (Disabled) */}
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    borderColor: 'divider',
                    opacity: 0.5,
                    backgroundColor: 'rgba(0,0,0,0.02)',
                    borderRadius: 0
                  }}
                >
                  <FormControlLabel
                    value="upi"
                    disabled
                    control={<Radio />}
                    label={
                      <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1}>
                        <CardOffIcon sx={{ fontSize: 20 }} />
                        <Box sx={{ ml: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                            UPI (GooglePay, PhonePe, Paytm)
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            UPI gateway is disabled. Please checkout with COD.
                          </Typography>
                        </Box>
                      </Stack>
                    }
                  />
                </Paper>
              </RadioGroup>
            </FormControl>

            {error && (
              <Alert severity="error" icon={false} sx={{ borderRadius: 0, py: 0.5 }}>
                {error}
              </Alert>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ py: 1.8 }}
            >
              Place Order (Cash on Delivery)
            </Button>
          </Paper>
        </Grid>

        {/* ORDER REVIEW SUMMARY */}
        <Grid size={{ xs: 12, lg: 5 }}>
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
              Review Your Order
            </Typography>

            {/* List items briefly */}
            <Stack spacing={2.5} sx={{ mb: 3, maxHeight: 280, overflowY: 'auto', pr: 1 }} className="hide-scrollbar">
              {cart.map((item) => {
                const price = item.product.discountPrice || item.product.price;
                return (
                  <Stack sx={{ alignItems: 'center' }} key={`${item.product.id}-${item.selectedSize}`} direction="row" spacing={2}>
                    <Box
                      sx={{
                        width: 50,
                        height: 65,
                        border: '1px solid',
                        borderColor: 'divider',
                        overflow: 'hidden',
                        position: 'relative'
                      }}
                    >
                      <Box component="img" src={item.product.images[0]} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                        {item.product.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Qty: {item.quantity} | Size: {item.selectedSize || 'Free'}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {formattedINR(price * item.quantity)}
                    </Typography>
                  </Stack>
                );
              })}
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Stack spacing={2}>
              <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>{formattedINR(subtotal)}</Typography>
              </Stack>
              <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                <Typography variant="body2" color="text.secondary">Estimated Shipping</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: 'secondary.main', fontSize: '0.75rem' }}>Free</Typography>
              </Stack>
              {activePromo && (
                <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                  <Typography variant="body2" color="success.main" sx={{ fontWeight: 700 }}>Discount ({activePromo.code})</Typography>
                  <Typography variant="body2" color="success.main" sx={{ fontWeight: 700 }}>
                    -{formattedINR(discount)}
                  </Typography>
                </Stack>
              )}

              <Divider sx={{ my: 1 }} />

              <Stack sx={{ justifyContent: 'space-between' }} direction="row">
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Total</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 900, fontSize: '1.2rem' }}>
                  {formattedINR(finalTotal)}
                </Typography>
              </Stack>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
