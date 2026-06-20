import React from "react";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Rating,
  Stack,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import {
  ArrowForward as ArrowIcon,
  Star as StarIcon,
  Phone as PhoneIcon,
  Room as RoomIcon,
  BrushOutlined as EmbroideryIcon,
} from "@mui/icons-material";
import {
  MOCK_HOME_PAGE,
  MOCK_PRODUCTS,
  MOCK_REVIEWS,
  MOCK_SITE_SETTINGS,
  type Cta,
  type HomePageContent,
} from "@/data/mockData";
import {
  fetchHomePageFromSanity,
  fetchProductsFromSanity,
  fetchReviewsFromSanity,
  fetchSiteSettingsFromSanity,
  isSanityConfigured,
} from "@/sanity/serverClient";
import ProductCard from "@/components/ProductCard";
import HeroSection from "@/components/HeroSection";

function mergeHomePageContent(content: HomePageContent | null): HomePageContent {
  return {
    ...MOCK_HOME_PAGE,
    ...content,
    hero: { ...MOCK_HOME_PAGE.hero, ...content?.hero },
    categoryShowcase: {
      ...MOCK_HOME_PAGE.categoryShowcase,
      ...content?.categoryShowcase,
      categories: content?.categoryShowcase?.categories?.length
        ? content.categoryShowcase.categories
        : MOCK_HOME_PAGE.categoryShowcase?.categories,
    },
    featuredProducts: { ...MOCK_HOME_PAGE.featuredProducts, ...content?.featuredProducts },
    aariWork: { ...MOCK_HOME_PAGE.aariWork, ...content?.aariWork },
    reviewsSection: { ...MOCK_HOME_PAGE.reviewsSection, ...content?.reviewsSection },
    storeVisit: { ...MOCK_HOME_PAGE.storeVisit, ...content?.storeVisit },
    seo: { ...MOCK_HOME_PAGE.seo, ...content?.seo },
  };
}

function getCtaHref(cta: Cta | undefined, phone: string, fallback: string) {
  if (cta?.href === "phone") return `tel:${phone.replace(/\s+/g, "")}`;
  return cta?.href || fallback;
}

export default async function Home() {
  const [products, reviews, siteSettings, homePage] = await Promise.all([
    isSanityConfigured ? fetchProductsFromSanity().catch(() => MOCK_PRODUCTS) : Promise.resolve(MOCK_PRODUCTS),
    isSanityConfigured ? fetchReviewsFromSanity().catch(() => MOCK_REVIEWS) : Promise.resolve(MOCK_REVIEWS),
    isSanityConfigured ? fetchSiteSettingsFromSanity().catch(() => null) : Promise.resolve(null),
    isSanityConfigured ? fetchHomePageFromSanity().catch(() => null) : Promise.resolve(null),
  ]);

  const store = siteSettings ?? MOCK_SITE_SETTINGS;
  const cms = mergeHomePageContent(homePage);
  const categoryShowcase = cms.categoryShowcase;
  const featuredProductsSection = cms.featuredProducts;
  const aariWork = cms.aariWork;
  const reviewsSection = cms.reviewsSection;
  const storeVisit = cms.storeVisit;
  const categoryCards = categoryShowcase?.categories ?? [];
  const featuredProducts = products?.length
    ? products.filter((p) => p.isFeatured).slice(0, 4)
    : MOCK_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const displayReviews = reviews?.length ? reviews : MOCK_REVIEWS;

  return (
    <Box sx={{ overflow: "hidden", backgroundColor: "background.default" }}>

      {/* 1. HERO — client component for GSAP */}
      <HeroSection cms={cms} store={store} />

      {/* 2. CATEGORIES */}
      <Box sx={{ py: 12, borderBottom: "1px solid", borderColor: "divider" }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 6, textAlign: "center" }}>
            <Typography
              variant="caption"
              sx={{ textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "secondary.main", display: "block", mb: 1.5 }}
            >
              {categoryShowcase?.eyebrow}
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: "2rem", sm: "2.5rem" }, mb: 2, fontWeight: 300 }}>
              {categoryShowcase?.heading}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 450, mx: "auto" }}>
              {categoryShowcase?.body}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {categoryCards.map((cat) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={cat.slug}>
                <Link href={`/catalog?category=${cat.slug}`} style={{ textDecoration: "none" }}>
                  <Box
                    sx={{
                      position: "relative",
                      height: 400,
                      overflow: "hidden",
                      border: "1px solid",
                      borderColor: "divider",
                      "&:hover": {
                        "& .cat-img-bg": { transform: "scale(1.08)" },
                        "& .cat-details": { backgroundColor: "#FFFFFF", borderColor: "secondary.main" },
                      },
                    }}
                  >
                    <Box
                      className="cat-img-bg"
                      component="img"
                      src={cat.image}
                      alt={cat.title}
                      sx={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
                    />
                    <Box
                      className="cat-details"
                      sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        m: 2,
                        p: 2.5,
                        backgroundColor: "rgba(255,255,255,0.95)",
                        border: "1px solid",
                        borderColor: "divider",
                        backdropFilter: "blur(4px)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "text.primary", letterSpacing: "0.05em", textTransform: "uppercase", mb: 0.5 }}>
                        {cat.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontSize: "0.7rem" }}>
                        {cat.subtitle}
                      </Typography>
                    </Box>
                  </Box>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 3. FEATURED PRODUCTS */}
      <Box sx={{ py: 12, borderBottom: "1px solid", borderColor: "divider", backgroundColor: "#FFFFFF" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "flex-end" },
              mb: 6,
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "secondary.main", display: "block", mb: 1 }}>
                {featuredProductsSection?.eyebrow}
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: "2rem", sm: "2.5rem" }, fontWeight: 300 }}>
                {featuredProductsSection?.heading}
              </Typography>
            </Box>
            <Button href={featuredProductsSection?.cta?.href || "/catalog"} variant="outlined" endIcon={<ArrowIcon />} sx={{ fontWeight: 700, letterSpacing: "0.1em", py: 1.2 }}>
              {featuredProductsSection?.cta?.label}
            </Button>
          </Box>

          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. AARI WORK SECTION */}
      <Box sx={{ py: 12, backgroundColor: "#FAF9F6", borderBottom: "1px solid", borderColor: "divider" }}>
        <Container maxWidth="lg">
          <Box sx={{ backgroundColor: "#FFFFFF", border: "1px solid", borderColor: "divider", p: { xs: 4, md: 8 } }}>
            <Grid sx={{ alignItems: "center" }} container spacing={6}>
              <Grid size={{ xs: 12, md: 7 }}>
                <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: "center" }}>
                  <EmbroideryIcon sx={{ color: "secondary.main", fontSize: 28 }} />
                  <Typography variant="caption" sx={{ textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "secondary.main" }}>
                    {aariWork?.eyebrow}
                  </Typography>
                </Stack>
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, mb: 3, fontWeight: 300, lineHeight: 1.2, whiteSpace: "pre-line" }}>
                  {aariWork?.heading}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7, maxWidth: 580 }}>
                  {aariWork?.body}
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <Button href={getCtaHref(aariWork?.primaryCta, store.phone, "/catalog?category=sarees")} variant="contained" sx={{ px: 4, py: 1.5 }}>
                    {aariWork?.primaryCta?.label}
                  </Button>
                  <Button component="a" href={getCtaHref(aariWork?.secondaryCta, store.phone, `tel:${store.phone.replace(/\s+/g, "")}`)} variant="outlined" sx={{ px: 4, py: 1.5 }}>
                    {aariWork?.secondaryCta?.label}
                  </Button>
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 5 }}>
                <Box sx={{ width: "100%", height: 380, overflow: "hidden", border: "1px solid", borderColor: "divider" }}>
                  <Box
                    component="img"
                    src={aariWork?.image || "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop"}
                    alt="Aari embroidery workspace"
                    sx={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s ease", "&:hover": { transform: "scale(1.03)" } }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* 5. REVIEWS */}
      <Box sx={{ py: 12, borderBottom: "1px solid", borderColor: "divider", backgroundColor: "#FFFFFF" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography variant="caption" sx={{ textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "secondary.main", display: "block", mb: 1 }}>
              {reviewsSection?.eyebrow}
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: "2rem", sm: "2.5rem" }, fontWeight: 300, mb: 2 }}>
              {reviewsSection?.heading}
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1 }}>
              <Rating value={store.rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {store.rating} / 5 Stars · Google Reviews
              </Typography>
            </Box>
          </Box>

          <Grid container spacing={3}>
            {displayReviews.map((rev) => (
              <Grid size={{ xs: 12, md: 4 }} key={rev.id}>
                <Card sx={{ height: "100%", display: "flex", flexDirection: "column", p: 1 }}>
                  <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 3 }}>
                    <Box>
                      <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                        {[...Array(5)].map((_, i) => (
                          <StarIcon key={i} sx={{ color: i < Math.floor(rev.rating) ? "#E4A853" : "divider", fontSize: 16 }} />
                        ))}
                      </Stack>
                      <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic", lineHeight: 1.6 }}>
                        "{rev.content}"
                      </Typography>
                    </Box>
                    <Box>
                      <Divider sx={{ mb: 2 }} />
                      <Stack sx={{ alignItems: "center", justifyContent: "space-between" }} direction="row">
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{rev.author}</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontSize: "0.65rem", fontWeight: 700 }}>
                          {rev.source}
                        </Typography>
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 6. STORE LOCATOR */}
      <Box sx={{ py: 12, backgroundColor: "#FAF9F6" }}>
        <Container maxWidth="lg">
          <Grid sx={{ alignItems: "center" }} container spacing={6}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  p: { xs: 4, md: 6 },
                  border: "1px solid",
                  borderColor: "divider",
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                <Typography variant="h3" sx={{ fontSize: "1.8rem", fontWeight: 300 }}>
                  {storeVisit?.heading}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {storeVisit?.body}
                </Typography>
                <Divider />
                <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                  <RoomIcon sx={{ color: "secondary.main", fontSize: 24, mt: 0.2 }} />
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>Address</Typography>
                    <Typography variant="body2" color="text.secondary">{store.address}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <PhoneIcon sx={{ color: "secondary.main", fontSize: 24 }} />
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.1 }}>Call Us</Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      component="a"
                      href={`tel:${store.phone.replace(/\s+/g, "")}`}
                      sx={{ textDecoration: "none", "&:hover": { color: "secondary.main" } }}
                    >
                      {store.phone}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  height: 400,
                  width: "100%",
                  border: "1px solid",
                  borderColor: "divider",
                  backgroundColor: "#E5E0DA",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <Box
                  component="img"
                  src={storeVisit?.mapImage || "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop"}
                  alt="Map background"
                  sx={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) brightness(0.95)", opacity: 0.4 }}
                />
                <Box
                  sx={{
                    zIndex: 2,
                    p: 4,
                    textAlign: "center",
                    backgroundColor: "rgba(255,255,255,0.95)",
                    border: "1px solid",
                    borderColor: "divider",
                    maxWidth: 320,
                  }}
                >
                  <RoomIcon sx={{ color: "#D32F2F", fontSize: 36, mb: 1.5 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>Chittu Collections</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
                    Indira Nagar, Neyveli, Tamil Nadu 607308
                  </Typography>
                  <Button
                    variant="contained"
                    component="a"
                    href={store.googleMapsUrl || "https://maps.google.com/?q=Chittu+Collections+Neyveli"}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ fontSize: "0.65rem", py: 1 }}
                  >
                    Open Google Maps
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
