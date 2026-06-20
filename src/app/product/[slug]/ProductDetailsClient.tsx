"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Rating,
  Stack,
  Divider,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  TextField,
  IconButton,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
} from "@mui/material";
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingBagOutlined,
  Straighten as SizeIcon,
  Brush as CustomizeIcon,
  ArrowBack as BackIcon,
} from "@mui/icons-material";
import { Product } from "@/data/mockData";
import { useStore } from "@/context/StoreContext";
import gsap from "gsap";

export default function ProductDetailsClient({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [sleeveType, setSleeveType] = useState("elbow");
  const [backNeck, setBackNeck] = useState("u-neck");
  const [customNotes, setCustomNotes] = useState("");
  const [customizationEnabled, setCustomizationEnabled] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
    }
  }, []);

  const isWishlisted = wishlist.includes(product.id);
  const isOutOfStock = product.inventory === 0;
  const isLowStock = product.inventory > 0 && product.inventory < 5;

  const handleAddToCart = () => {
    const blouseDetails = customizationEnabled
      ? { sleeveType, backNeck, notes: customNotes }
      : undefined;
    addToCart(product, quantity, selectedSize || undefined, blouseDetails);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 4000);
  };

  const fmt = (val: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images,
    description: product.description,
    sku: product.id,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.discountPrice || product.price,
      itemCondition: "https://schema.org/NewCondition",
      availability:
        product.inventory > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      priceValidUntil: "2027-01-01",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewsCount || 10,
    },
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }} ref={containerRef}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <Button
        component={Link}
        href="/catalog"
        startIcon={<BackIcon />}
        sx={{
          mb: 4,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          fontSize: "0.75rem",
          color: "text.secondary",
        }}
      >
        Back to Catalog
      </Button>

      <Grid container spacing={6}>
        {/* Gallery */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Grid container spacing={2}>
            {product.images.length > 1 && (
              <Grid size={{ xs: 2 }}>
                <Stack spacing={2}>
                  {product.images.map((img, i) => (
                    <Box
                      key={i}
                      onClick={() => setSelectedImage(img)}
                      sx={{
                        width: "100%",
                        pt: "100%",
                        position: "relative",
                        cursor: "pointer",
                        border: "1px solid",
                        borderColor:
                          selectedImage === img ? "secondary.main" : "divider",
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        component="img"
                        src={img}
                        alt={`${product.title} thumbnail ${i}`}
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              </Grid>
            )}
            <Grid size={{ xs: product.images.length > 1 ? 10 : 12 }}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  pt: "130%",
                  border: "1px solid",
                  borderColor: "divider",
                  overflow: "hidden",
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Box
                  component="img"
                  src={selectedImage}
                  alt={product.title}
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                    "&:hover": { transform: "scale(1.04)" },
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Grid>

        {/* Product Info */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant="caption"
            sx={{
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontWeight: 700,
              color: "secondary.main",
              display: "block",
              mb: 1,
            }}
          >
            {product.category}
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 300,
              fontSize: { xs: "2rem", sm: "2.5rem" },
              mb: 2,
              lineHeight: 1.2,
            }}
          >
            {product.title}
          </Typography>

          <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: "center" }}>
            <Rating value={product.rating} precision={0.1} readOnly size="small" />
            <Typography variant="body2" color="text.secondary">
              ({product.reviewsCount} reviews)
            </Typography>
          </Stack>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
            {product.discountPrice ? (
              <>
                <Typography variant="h4" sx={{ fontWeight: 700, color: "secondary.main" }}>
                  {fmt(product.discountPrice)}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ textDecoration: "line-through", color: "text.secondary", fontSize: "1.1rem" }}
                >
                  {fmt(product.price)}
                </Typography>
              </>
            ) : (
              <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary" }}>
                {fmt(product.price)}
              </Typography>
            )}
          </Box>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
            {product.description}
          </Typography>

          <Divider sx={{ mb: 4 }} />

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <Box sx={{ mb: 4 }}>
              <Stack direction="row" sx={{ mb: 2, alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Select Size
                </Typography>
                {product.category !== "jewels" && (
                  <Button
                    size="small"
                    startIcon={<SizeIcon />}
                    onClick={() => setSizeGuideOpen(true)}
                    sx={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", color: "text.secondary" }}
                  >
                    Size Guide
                  </Button>
                )}
              </Stack>
              <Stack direction="row" spacing={1.5} sx={{ flexWrap: "wrap", gap: 1 }}>
                {product.sizes.map((sz) => (
                  <Button
                    key={sz}
                    variant={selectedSize === sz ? "contained" : "outlined"}
                    onClick={() => setSelectedSize(sz)}
                    sx={{
                      minWidth: 50,
                      py: 1,
                      px: 2,
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      backgroundColor: selectedSize === sz ? "secondary.main" : "transparent",
                      color: selectedSize === sz ? "secondary.contrastText" : "text.primary",
                      borderColor: selectedSize === sz ? "secondary.main" : "divider",
                    }}
                  >
                    {sz}
                  </Button>
                ))}
              </Stack>
            </Box>
          )}

          {/* Aari Work Customization */}
          {product.customBlouseEligible && (
            <Box sx={{ p: 3, border: "1px solid", borderColor: "divider", mb: 4, backgroundColor: "#FAF9F6" }}>
              <Stack direction="row" sx={{ mb: 2, alignItems: "center", justifyContent: "space-between" }}>
                <Stack sx={{ alignItems: "center" }} direction="row" spacing={1}>
                  <CustomizeIcon sx={{ color: "secondary.main", fontSize: 18 }} />
                  <Typography variant="body2" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Custom Aari Work Blouse
                  </Typography>
                </Stack>
                <Button
                  size="small"
                  onClick={() => setCustomizationEnabled(!customizationEnabled)}
                  sx={{ fontSize: "0.7rem", fontWeight: 700, color: customizationEnabled ? "error.main" : "secondary.main" }}
                >
                  {customizationEnabled ? "Remove Customization" : "Add Embroidery (+ ₹1,500)"}
                </Button>
              </Stack>
              {customizationEnabled ? (
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Sleeve Type</InputLabel>
                      <Select value={sleeveType} label="Sleeve Type" onChange={(e) => setSleeveType(e.target.value)} sx={{ borderRadius: 0 }}>
                        <MenuItem value="short">Short Sleeves (5 inch)</MenuItem>
                        <MenuItem value="elbow">Elbow Sleeves (10 inch)</MenuItem>
                        <MenuItem value="full">Full Length (22 inch)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Back Neck Design</InputLabel>
                      <Select value={backNeck} label="Back Neck Design" onChange={(e) => setBackNeck(e.target.value)} sx={{ borderRadius: 0 }}>
                        <MenuItem value="u-neck">Classic U-Neck</MenuItem>
                        <MenuItem value="boat-neck">Boat Neck</MenuItem>
                        <MenuItem value="leaf-neck">Leaf Neck Cut</MenuItem>
                        <MenuItem value="queen-anne">Queen Anne Style</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      placeholder="Add notes (e.g., matching red beads, floral vine pattern, custom arm size: 12 inch)"
                      size="small"
                      fullWidth
                      multiline
                      rows={2}
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                    />
                  </Grid>
                </Grid>
              ) : (
                <Typography variant="caption" color="text.secondary">
                  This item is eligible for custom bridal/festive hand Aari embroidery stitching.
                </Typography>
              )}
            </Box>
          )}

          {/* Add to Cart */}
          <Stack spacing={2} sx={{ mb: 4 }}>
            {isOutOfStock ? (
              <Button disabled variant="contained" fullWidth size="large">
                Out Of Stock
              </Button>
            ) : (
              <Stack direction="row" spacing={2}>
                <FormControl size="small" sx={{ width: 80 }}>
                  <Select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} sx={{ borderRadius: 0 }}>
                    {[...Array(Math.min(10, product.inventory))].map((_, i) => (
                      <MenuItem key={i + 1} value={i + 1}>{i + 1}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  onClick={handleAddToCart}
                  startIcon={<ShoppingBagOutlined />}
                  sx={{ flexGrow: 1, py: 1.8 }}
                >
                  Add To Shopping Bag
                </Button>
                <IconButton
                  onClick={() => toggleWishlist(product.id)}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 0,
                    width: 54,
                    height: 54,
                    color: isWishlisted ? "#D32F2F" : "text.primary",
                  }}
                >
                  {isWishlisted ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
              </Stack>
            )}
            {isLowStock && (
              <Alert severity="warning" icon={false} sx={{ borderRadius: 0, py: 0.5 }}>
                ⚠️ Only {product.inventory} items left in stock.
              </Alert>
            )}
            {addedNotice && (
              <Alert severity="success" icon={false} sx={{ borderRadius: 0, py: 0.5 }}>
                🎉 Added to bag!{" "}
                <Link href="/cart" style={{ fontWeight: 700, color: "#3D4A3E" }}>
                  View Bag
                </Link>
              </Alert>
            )}
          </Stack>
        </Grid>
      </Grid>

      {/* Size Guide Modal */}
      <Modal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", sm: 500 },
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
            p: 4,
          }}
        >
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 300, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Garment Size Guide
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Measurements in inches. Sarees are standard 5.5m with 1m blouse material.
          </Typography>
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 0 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#FAF9F6" }}>
                  <TableCell sx={{ fontWeight: 700 }}>Size</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Bust</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Waist</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Hip</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  ["S", "34–35", "26–27", "36–37"],
                  ["M", "36–37", "28–29", "38–39"],
                  ["L", "38–40", "30–32", "40–42"],
                  ["XL", "41–43", "33–35", "43–45"],
                  ["XXL", "44–46", "36–38", "46–48"],
                ].map(([sz, b, w, h]) => (
                  <TableRow key={sz}>
                    <TableCell>{sz}</TableCell>
                    <TableCell>{b}</TableCell>
                    <TableCell>{w}</TableCell>
                    <TableCell>{h}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Button variant="contained" onClick={() => setSizeGuideOpen(false)} sx={{ mt: 3, float: "right" }}>
            Close Guide
          </Button>
        </Box>
      </Modal>
    </Container>
  );
}
