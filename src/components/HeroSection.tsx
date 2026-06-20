"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Box, Container, Grid, Typography, Button, Stack } from "@mui/material";
import { ArrowForward as ArrowIcon, Phone as PhoneIcon } from "@mui/icons-material";
import type { HomePageContent, SiteSettings } from "@/data/mockData";
import gsap from "gsap";

export default function HeroSection({
  cms,
  store,
}: {
  cms: HomePageContent;
  store: SiteSettings;
}) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const hero = cms.hero;
  const secondaryHref =
    hero?.secondaryCta?.href === "phone"
      ? `tel:${store.phone.replace(/\s+/g, "")}`
      : hero?.secondaryCta?.href || `tel:${store.phone.replace(/\s+/g, "")}`;

  useEffect(() => {
    if (!heroRef.current) return;
    const els = heroRef.current.querySelectorAll(".reveal-text");
    gsap.fromTo(
      els,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.2, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <Box
      ref={heroRef}
      sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid",
        borderColor: "divider",
        py: { xs: 8, md: 0 },
      }}
    >
      <Container maxWidth="lg">
        <Grid sx={{ alignItems: "center" }} container spacing={6}>
          <Grid size={{ xs: 12, md: 6 }} sx={{ zIndex: 2 }}>
            <Typography
              variant="caption"
              className="reveal-text"
              sx={{
                display: "block",
                textTransform: "uppercase",
                letterSpacing: "0.25em",
                fontWeight: 700,
                color: "secondary.main",
                mb: 2,
                fontSize: "0.8rem",
              }}
            >
              {hero?.eyebrow}
            </Typography>
            <Typography
              variant="h1"
              className="reveal-text"
              sx={{
                fontSize: { xs: "3rem", sm: "4rem", md: "4.8rem" },
                color: "text.primary",
                lineHeight: 1.1,
                mb: 3,
                fontWeight: 300,
                whiteSpace: "pre-line",
              }}
            >
              {hero?.heading}
            </Typography>
            <Typography
              variant="body1"
              className="reveal-text"
              sx={{
                color: "text.secondary",
                fontSize: "1.05rem",
                mb: 5,
                maxWidth: 480,
                lineHeight: 1.7,
              }}
            >
              {hero?.body}
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              className="reveal-text"
            >
              <Button
                component={Link}
                href={hero?.primaryCta?.href || "/catalog"}
                variant="contained"
                endIcon={<ArrowIcon />}
                sx={{ px: 4, py: 1.8, fontWeight: 700, letterSpacing: "0.15em", fontSize: "0.75rem" }}
              >
                {hero?.primaryCta?.label}
              </Button>
              <Button
                component="a"
                href={secondaryHref}
                variant="outlined"
                startIcon={<PhoneIcon />}
                sx={{ px: 4, py: 1.8, fontWeight: 700, letterSpacing: "0.15em", fontSize: "0.75rem" }}
              >
                {hero?.secondaryCta?.label}
              </Button>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              className="reveal-text"
              sx={{
                position: "relative",
                width: "100%",
                height: { xs: 350, sm: 500 },
                overflow: "hidden",
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "#FAF9F6",
              }}
            >
              <Box
                component="img"
                src={
                  hero?.image ||
                  cms.heroImage ||
                  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop"
                }
                alt="Elegant Indian saree clothing model showcase"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: "scale(1.02)",
                  transition: "transform 10s ease-out",
                  "&:hover": { transform: "scale(1.08)" },
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
