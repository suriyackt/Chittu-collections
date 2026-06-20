"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Slider,
  Stack,
  Button,
  Chip,
  Paper,
  InputAdornment,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  ClearAll as ClearIcon,
} from "@mui/icons-material";
import { Product } from "@/data/mockData";
import ProductCard from "@/components/ProductCard";
import gsap from "gsap";

const CATEGORIES = [
  { label: "All Items", value: "all" },
  { label: "Sarees", value: "sarees" },
  { label: "Kurtis", value: "kurtis" },
  { label: "Kids Wear", value: "kids" },
  { label: "Jewelry", value: "jewels" },
];

export default function CatalogContent({ initialProducts }: { initialProducts: Product[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const maxPrice = initialProducts.reduce((m, p) => (p.price > m ? p.price : m), 10000);
  const [priceRange, setPriceRange] = useState<number[]>([0, Math.ceil(maxPrice)]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);

  const gridRef = useRef<HTMLDivElement | null>(null);

  // Sync URL params on mount
  useEffect(() => {
    const cat = searchParams.get("category");
    const q = searchParams.get("search");
    if (cat) setCategory(cat);
    if (q) setSearch(q);
  }, [searchParams]);

  // Filter + sort whenever inputs change
  useEffect(() => {
    let result = [...initialProducts];

    if (category !== "all") result = result.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    result = result.filter((p) => {
      const price = p.discountPrice || p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    if (sortBy === "price-low") result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    else if (sortBy === "price-high") result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "best-selling") result = result.filter((p) => p.bestSelling);
    else if (sortBy === "favourites") result = result.filter((p) => p.isFavourite);
    else result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));

    setFilteredProducts(result);
  }, [initialProducts, category, search, priceRange, sortBy]);

  // GSAP stagger on grid change
  useEffect(() => {
    if (!gridRef.current || filteredProducts.length === 0) return;
    const cards = gridRef.current.querySelectorAll(".grid-card-item");
    gsap.killTweensOf(cards);
    gsap.fromTo(cards, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.5, ease: "power2.out" });
  }, [filteredProducts]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    cat === "all" ? params.delete("category") : params.set("category", cat);
    router.replace(`/catalog?${params.toString()}`);
  };

  const clearAll = () => {
    setCategory("all");
    setSearch("");
    setPriceRange([0, Math.ceil(maxPrice)]);
    setSortBy("featured");
    router.replace("/catalog");
  };

  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      <Box sx={{ mb: 6 }}>
        <Typography variant="caption" sx={{ textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "secondary.main", display: "block", mb: 1 }}>
          Chittu Collection Catalog
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: "2.2rem", sm: "3rem" }, fontWeight: 300, mb: 1 }}>
          Browse Elegance
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Premium silks, custom Aari embroidery blouses, traditional pavadais, and antique matte jewelry sets.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Filters */}
        <Grid size={{ xs: 12, lg: 3 }}>
          <Paper
            sx={{ p: 3.5, border: "1px solid", borderColor: "divider", display: "flex", flexDirection: "column", gap: 4, position: "sticky", top: 110, backgroundColor: "#FFFFFF" }}
          >
            <Stack sx={{ alignItems: "center", justifyContent: "space-between" }} direction="row">
              <Stack sx={{ alignItems: "center" }} direction="row" spacing={1}>
                <FilterIcon sx={{ fontSize: 20, color: "secondary.main" }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Filters
                </Typography>
              </Stack>
              <Button size="small" onClick={clearAll} startIcon={<ClearIcon />} sx={{ fontSize: "0.7rem", fontWeight: 700, color: "text.secondary", p: 0.5 }}>
                Clear All
              </Button>
            </Stack>

            <Box>
              <Typography variant="caption" sx={{ textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.1em", display: "block", mb: 2, color: "text.secondary" }}>
                Categories
              </Typography>
              <Stack spacing={1}>
                {CATEGORIES.map((cat) => (
                  <Chip
                    key={cat.value}
                    label={cat.label}
                    onClick={() => handleCategoryChange(cat.value)}
                    sx={{
                      borderRadius: 0,
                      justifyContent: "flex-start",
                      py: 2,
                      px: 1,
                      cursor: "pointer",
                      fontSize: "0.8rem",
                      fontWeight: category === cat.value ? 700 : 400,
                      backgroundColor: category === cat.value ? "secondary.main" : "rgba(0,0,0,0.02)",
                      color: category === cat.value ? "secondary.contrastText" : "text.primary",
                      border: "1px solid",
                      borderColor: category === cat.value ? "secondary.main" : "divider",
                    }}
                  />
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="caption" sx={{ textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.1em", display: "block", mb: 2, color: "text.secondary" }}>
                Price Range (₹)
              </Typography>
              <Slider
                value={priceRange}
                onChange={(_, v) => setPriceRange(v as number[])}
                valueLabelDisplay="auto"
                min={0}
                max={Math.ceil(maxPrice)}
                sx={{ color: "secondary.main", "& .MuiSlider-thumb": { borderRadius: 0 } }}
              />
              <Stack direction="row" sx={{ mt: 1, justifyContent: "space-between" }}>
                <Typography variant="caption" color="text.secondary">₹{priceRange[0]}</Typography>
                <Typography variant="caption" color="text.secondary">₹{priceRange[1]}</Typography>
              </Stack>
            </Box>
          </Paper>
        </Grid>

        {/* Products */}
        <Grid size={{ xs: 12, lg: 9 }}>
          <Paper sx={{ p: 2, border: "1px solid", borderColor: "divider", mb: 4, backgroundColor: "#FFFFFF" }}>
            <Grid sx={{ alignItems: "center", justifyContent: "space-between" }} container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  placeholder="Search sarees, kurtis, embroidery…"
                  size="small"
                  fullWidth
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: "text.secondary", fontSize: 18 }} /></InputAdornment> } }}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 0 } }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl size="small" fullWidth>
                  <InputLabel>Sort By</InputLabel>
                  <Select value={sortBy} label="Sort By" onChange={(e) => setSortBy(e.target.value)} sx={{ borderRadius: 0 }}>
                    <MenuItem value="featured">Featured Picks</MenuItem>
                    <MenuItem value="best-selling">Best Selling</MenuItem>
                    <MenuItem value="favourites">Staff Favourites</MenuItem>
                    <MenuItem value="price-low">Price: Low to High</MenuItem>
                    <MenuItem value="price-high">Price: High to Low</MenuItem>
                    <MenuItem value="rating">Average Rating</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Paper>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Showing {filteredProducts.length} items
          </Typography>

          {filteredProducts.length > 0 ? (
            <Grid container spacing={3} ref={gridRef}>
              {filteredProducts.map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id} className="grid-card-item" sx={{ willChange: "transform, opacity" }}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Paper sx={{ p: 8, textAlign: "center", border: "1px solid", borderColor: "divider", backgroundColor: "#FFFFFF", borderRadius: 0 }}>
              <Typography variant="h5" sx={{ fontWeight: 500, mb: 1, color: "text.secondary" }}>No Products Found</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Try adjusting your filters or clear them to see all products.
              </Typography>
              <Button variant="contained" onClick={clearAll}>Reset Filters</Button>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
