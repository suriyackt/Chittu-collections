"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Container,
  Typography,
  Box,
  Paper,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Stack,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert,
  Divider
} from '@mui/material';
import {
  LockOutlined as LockIcon,
  LocalShippingOutlined as OrderIcon,
  Inventory2Outlined as InventoryIcon,
  ConfirmationNumberOutlined as CouponIcon,
  PlusOne as PlusIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { useStore, SimulatedOrder } from '@/context/StoreContext';
import { PromoCode } from '@/data/mockData';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 4 }}>{children}</Box>}
    </div>
  );
}

export default function Dashboard() {
  const {
    role,
    orders,
    products,
    updateProductStock,
    updateOrderStatus,
    createPromoCode
  } = useStore();

  const [tabValue, setTabValue] = useState(0);

  // Stock Edit State
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [tempStockValue, setTempStockValue] = useState<number>(0);

  // New Promo Code Form State
  const [newPromoCode, setNewPromoCode] = useState('');
  const [promoType, setPromoType] = useState<'percent' | 'flat'>('percent');
  const [promoValue, setPromoValue] = useState<number>(10);
  const [promoMinOrder, setPromoMinOrder] = useState<number>(1000);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Stock Management
  const handleEditStockClick = (id: string, currentStock: number) => {
    setEditingStockId(id);
    setTempStockValue(currentStock);
  };

  const handleSaveStock = (id: string) => {
    updateProductStock(id, tempStockValue);
    setEditingStockId(null);
  };

  // Promo Code Management
  const handleCreatePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromoCode.trim()) return;

    const promo: PromoCode = {
      code: newPromoCode.trim().toUpperCase(),
      type: promoType,
      value: promoValue,
      minOrder: promoMinOrder
    };

    createPromoCode(promo);
    setPromoSuccess(`Promo Code "${promo.code}" created successfully!`);
    setNewPromoCode('');
    setPromoValue(10);
    setPromoMinOrder(1000);
    setTimeout(() => setPromoSuccess(null), 5000);
  };

  const formattedINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // 1. ACCESS DENIED CHECK
  if (role === 'user') {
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
          <LockIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 1 }} />
          <Typography variant="h4" sx={{ fontWeight: 300, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Access Denied
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 450 }}>
            This custom dashboard contains administrative controls and is restricted to store Managers and Administrators only.
          </Typography>
          <Alert severity="info" icon={false} sx={{ borderRadius: 0, py: 0.5, my: 1 }}>
            💡 To test this page, change your active role to <strong>Manager</strong> or <strong>Admin</strong> in the role switcher located at the top-right of the header.
          </Alert>
          <Button component={Link} href="/" variant="outlined">
            Back to Home
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      {/* Title */}
      <Box sx={{ mb: 6, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
        <Box>
          <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, color: 'secondary.main', display: 'block', mb: 1 }}>
            Chittu Collections Management Portal
          </Typography>
          <Typography variant="h2" sx={{ fontSize: '2.5rem', fontWeight: 300 }}>
            {role === 'admin' ? 'Administrator' : 'Manager'} Dashboard
          </Typography>
        </Box>
        <Chip
          label={`Active Access: ${role.toUpperCase()}`}
          sx={{
            borderRadius: 0,
            fontWeight: 700,
            textTransform: 'uppercase',
            backgroundColor: 'secondary.main',
            color: 'secondary.contrastText',
            fontSize: '0.75rem',
            letterSpacing: '0.05em'
          }}
        />
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="Dashboard Manager Tabs"
          textColor="inherit"
          indicatorColor="secondary"
          sx={{
            '& .MuiTab-root': {
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              pb: 2
            }
          }}
        >
          <Tab icon={<OrderIcon sx={{ mr: 1, fontSize: 18 }} />} iconPosition="start" label="Orders placed" />
          <Tab icon={<InventoryIcon sx={{ mr: 1, fontSize: 18 }} />} iconPosition="start" label="Inventory Stock" />
          <Tab icon={<CouponIcon sx={{ mr: 1, fontSize: 18 }} />} iconPosition="start" label="Promo Coupons" />
        </Tabs>
      </Box>

      {/* TAB 1: ORDERS PANEL */}
      <CustomTabPanel value={tabValue} index={0}>
        <Typography variant="h4" sx={{ fontWeight: 300, mb: 3 }}>
          Orders Monitor ({orders.length} orders total)
        </Typography>

        {orders.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center', border: '1px solid', borderColor: 'divider', borderRadius: 0 }}>
            <Typography variant="body1" color="text.secondary">
              No orders have been placed in this session yet. Go to the Catalog, add items to your cart, and complete Checkout to simulate orders!
            </Typography>
          </Paper>
        ) : (
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 0 }}>
            <Table>
              <TableHead sx={{ backgroundColor: '#FAF9F6' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Order ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Customer details</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Items purchased</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Grand Total</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell sx={{ fontWeight: 700, color: 'secondary.main' }}>
                      {order.id}
                      <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', fontWeight: 400 }}>
                        {order.createdAt}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{order.customerName}</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>{order.customerPhone}</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', maxWidth: 200 }}>
                        {order.customerAddress}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack spacing={1}>
                        {order.items.map((item, idx) => (
                          <Box key={idx}>
                            <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                              • {item.product.title} <strong>x{item.quantity}</strong> ({item.selectedSize || 'Free'})
                            </Typography>
                            {item.customBlouseDetails && (
                              <Typography variant="caption" color="secondary.main" sx={{ display: 'block', pl: 1.5, fontSize: '0.7rem' }}>
                                Aari Work: Sleeves={item.customBlouseDetails.sleeveType}, Neck={item.customBlouseDetails.backNeck}
                              </Typography>
                            )}
                          </Box>
                        ))}
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {formattedINR(order.total)}
                      {order.promoCodeApplied && (
                        <Chip label={order.promoCodeApplied} size="small" sx={{ display: 'block', mt: 0.5, fontSize: '0.6rem', height: 16 }} />
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={order.status}
                        size="small"
                        color={
                          order.status === 'Delivered'
                            ? 'success'
                            : order.status === 'Shipped'
                            ? 'primary'
                            : order.status === 'Cancelled'
                            ? 'error'
                            : 'warning'
                        }
                        sx={{ borderRadius: 0, fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        {order.status === 'Pending' && (
                          <Button size="small" variant="outlined" onClick={() => updateOrderStatus(order.id, 'Shipped')} sx={{ fontSize: '0.65rem', py: 0.5 }}>
                            Ship Pack
                          </Button>
                        )}
                        {order.status === 'Shipped' && (
                          <Button size="small" variant="contained" onClick={() => updateOrderStatus(order.id, 'Delivered')} sx={{ fontSize: '0.65rem', py: 0.5 }}>
                            Deliver
                          </Button>
                        )}
                        {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
                          <Button size="small" color="error" onClick={() => updateOrderStatus(order.id, 'Cancelled')} sx={{ fontSize: '0.65rem', py: 0.5 }}>
                            Cancel
                          </Button>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CustomTabPanel>

      {/* TAB 2: INVENTORY STOCK PANEL */}
      <CustomTabPanel value={tabValue} index={1}>
        <Typography variant="h4" sx={{ fontWeight: 300, mb: 3 }}>
          Boutique Stock Inventory
        </Typography>

        <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 0 }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#FAF9F6' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Product Title</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Stock Count</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Edit Stock</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => {
                const isOutOfStock = product.inventory === 0;
                const isLowStock = product.inventory > 0 && product.inventory < 5;

                return (
                  <TableRow key={product.id}>
                    <TableCell>
                      <Stack sx={{ alignItems: 'center' }} direction="row" spacing={2}>
                        <Box sx={{ width: 40, height: 50, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
                          <Box component="img" src={product.images[0]} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </Box>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>{product.title}</Typography>
                          <Typography variant="caption" color="text.secondary">ID: {product.id}</Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                      {product.category}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {formattedINR(product.discountPrice || product.price)}
                    </TableCell>
                    <TableCell>
                      {editingStockId === product.id ? (
                        <TextField
                          type="number"
                          size="small"
                          value={tempStockValue}
                          onChange={(e) => setTempStockValue(Number(e.target.value))}
                          sx={{ width: 80, '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                          slotProps={{ htmlInput: { min: 0 } }}
                        />
                      ) : (
                        <Stack sx={{ alignItems: 'center' }} direction="row" spacing={1}>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            {product.inventory}
                          </Typography>
                          {isOutOfStock ? (
                            <Chip label="Out of Stock" size="small" color="error" sx={{ height: 16, fontSize: '0.6rem', borderRadius: 0 }} />
                          ) : isLowStock ? (
                            <Chip label="Low Stock" size="small" color="warning" sx={{ height: 16, fontSize: '0.6rem', borderRadius: 0 }} />
                          ) : null}
                        </Stack>
                      )}
                    </TableCell>
                    <TableCell>
                      {editingStockId === product.id ? (
                        <Stack direction="row" spacing={1}>
                          <Button size="small" variant="contained" onClick={() => handleSaveStock(product.id)} sx={{ fontSize: '0.65rem' }}>
                            Save
                          </Button>
                          <Button size="small" variant="outlined" onClick={() => setEditingStockId(null)} sx={{ fontSize: '0.65rem' }}>
                            Cancel
                          </Button>
                        </Stack>
                      ) : (
                        <Button size="small" variant="outlined" onClick={() => handleEditStockClick(product.id, product.inventory)} sx={{ fontSize: '0.65rem' }}>
                          Edit Count
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </CustomTabPanel>

      {/* TAB 3: PROMO COUPONS PANEL */}
      <CustomTabPanel value={tabValue} index={2}>
        <Grid container spacing={4}>
          {/* Create Promo Coupon */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper sx={{ p: 4, border: '1px solid', borderColor: 'divider', backgroundColor: '#FFFFFF' }}>
              <Typography variant="h5" sx={{ fontWeight: 300, mb: 3 }}>
                Generate New Coupon
              </Typography>

              {promoSuccess && (
                <Alert severity="success" icon={false} sx={{ mb: 3, borderRadius: 0, py: 0.5 }}>
                  {promoSuccess}
                </Alert>
              )}

              <Box component="form" onSubmit={handleCreatePromo} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  label="Coupon Code *"
                  placeholder="e.g. FESTIVE50"
                  required
                  value={newPromoCode}
                  onChange={(e) => setNewPromoCode(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />

                <FormControl fullWidth>
                  <InputLabel id="promo-type-label">Discount Type</InputLabel>
                  <Select
                    labelId="promo-type-label"
                    value={promoType}
                    label="Discount Type"
                    onChange={(e) => setPromoType(e.target.value as any)}
                    sx={{ borderRadius: 0 }}
                  >
                    <MenuItem value="percent">Percentage (%)</MenuItem>
                    <MenuItem value="flat">Flat Discount (₹)</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  label={promoType === 'percent' ? "Discount Percentage (%)" : "Flat Discount Value (₹)"}
                  type="number"
                  required
                  value={promoValue}
                  onChange={(e) => setPromoValue(Number(e.target.value))}
                  slotProps={{ htmlInput: { min: 1 } }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />

                <TextField
                  label="Minimum Order Value (₹)"
                  type="number"
                  value={promoMinOrder}
                  onChange={(e) => setPromoMinOrder(Number(e.target.value))}
                  slotProps={{ htmlInput: { min: 0 } }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
                />

                <Button type="submit" variant="contained" startIcon={<AddIcon />} sx={{ py: 1.5 }}>
                  Create Coupon
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Active Promo Codes List */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper sx={{ p: 4, border: '1px solid', borderColor: 'divider', backgroundColor: '#FFFFFF', height: '100%' }}>
              <Typography variant="h5" sx={{ fontWeight: 300, mb: 3 }}>
                Active Session Coupons
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                These codes are eligible on the checkout summary order review block.
              </Typography>

              <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 0 }}>
                <Table size="small">
                  <TableHead sx={{ backgroundColor: '#FAF9F6' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Coupon Code</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Discount Value</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Min Order Value</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'secondary.main' }}>CHITTU10</TableCell>
                      <TableCell>10% Off</TableCell>
                      <TableCell>₹1,500</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'secondary.main' }}>FESTIVE500</TableCell>
                      <TableCell>₹500 Off</TableCell>
                      <TableCell>₹5,000</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'secondary.main' }}>WELCOME100</TableCell>
                      <TableCell>₹100 Off</TableCell>
                      <TableCell>₹999</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Grid>
      </CustomTabPanel>
    </Container>
  );
}
