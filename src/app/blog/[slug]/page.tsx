"use client";

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Button,
  Stack,
  Chip,
  Divider,
  Grid,
  Paper
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  CalendarToday as DateIcon,
  AccessTime as TimeIcon,
  LocalMallOutlined as MallIcon
} from '@mui/icons-material';
import { getBlogs } from '@/sanity/client';
import { BlogPost } from '@/data/mockData';
import gsap from 'gsap';

export default function BlogDetails() {
  const { slug } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);

  const articleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    getBlogs().then((res) => {
      const found = res.find((p) => p.slug === slug);
      if (found) {
        setPost(found);
      }
    });
  }, [slug]);

  // GSAP Fade-in entrance
  useEffect(() => {
    if (articleRef.current && post) {
      gsap.fromTo(
        articleRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      );
    }
  }, [post]);

  if (!post) {
    return (
      <Container sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="body1">Loading article details...</Typography>
      </Container>
    );
  }

  // JSON-LD Article Schema
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": post.image,
    "datePublished": new Date(post.date).toISOString(),
    "description": post.excerpt,
    "author": {
      "@type": "Organization",
      "name": "Chittu Collections"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Chittu Collections",
      "logo": {
        "@type": "ImageObject",
        "url": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop"
      }
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }} ref={articleRef}>
      {/* Schema Injection */}
      <script
        type="application/ld-json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Back Button */}
      <Button
        component={Link}
        href="/blog"
        startIcon={<BackIcon />}
        sx={{ mb: 4, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem', color: 'text.secondary' }}
      >
        Back to Blogs
      </Button>

      {/* Header Info */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" spacing={2} sx={{ mb: 2, alignItems: 'center' }}>
          <Chip
            label={post.category}
            size="small"
            sx={{
              borderRadius: 0,
              fontSize: '0.7rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              backgroundColor: 'rgba(61, 74, 62, 0.06)',
              color: 'secondary.main'
            }}
          />
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', color: 'text.secondary' }}>
            <DateIcon sx={{ fontSize: 13 }} />
            <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>{post.date}</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', color: 'text.secondary' }}>
            <TimeIcon sx={{ fontSize: 13 }} />
            <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>{post.readTime}</Typography>
          </Stack>
        </Stack>

        <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', sm: '3rem' }, fontWeight: 300, mb: 3, lineHeight: 1.2 }}>
          {post.title}
        </Typography>
      </Box>

      {/* Featured Cover Image */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          pt: '55%',
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
          mb: 6,
          backgroundColor: '#FFFFFF'
        }}
      >
        <Box
          component="img"
          src={post.image}
          alt={post.title}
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

      {/* Article Body Content */}
      <Box
        sx={{
          fontSize: '1rem',
          lineHeight: 1.8,
          color: 'text.primary',
          mb: 8,
          '& p': { mb: 3 },
          '& h3': { fontSize: '1.4rem', fontWeight: 700, mt: 4, mb: 2, color: 'text.primary' },
          '& ul, & ol': { pl: 3, mb: 3 },
          '& li': { mb: 1 }
        }}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <Divider sx={{ mb: 5 }} />

      {/* Boutique Promo Block Footer */}
      <Paper
        sx={{
          p: 4,
          border: '1px solid',
          borderColor: 'divider',
          backgroundColor: '#FAF9F6',
          borderRadius: 0,
          textAlign: 'center'
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 300, mb: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Explore Our Unique Traditional Wear
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
          Looking for premium silk sarees or customizable Aari work bridal blouses? Browse Chittu Collections boutique catalog.
        </Typography>
        <Button
          component={Link}
          href="/catalog"
          variant="contained"
          startIcon={<MallIcon />}
          sx={{ px: 4, py: 1.5 }}
        >
          Browse Our Catalog
        </Button>
      </Paper>
    </Container>
  );
}
