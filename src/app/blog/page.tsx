"use client";

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import {
  Container,
  Typography,
  Grid,
  Box,
  Card,
  CardMedia,
  CardContent,
  Button,
  Stack,
  Chip,
  Paper,
  TextField,
  InputAdornment
} from '@mui/material';
import {
  ArrowForward as ArrowIcon,
  Search as SearchIcon,
  CalendarToday as DateIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material';
import { getBlogs } from '@/sanity/client';
import { BlogPost } from '@/data/mockData';
import gsap from 'gsap';

export default function BlogList() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [filteredBlogs, setFilteredBlogs] = useState<BlogPost[]>([]);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    getBlogs().then((res) => {
      setBlogs(res);
      setFilteredBlogs(res);
    });
  }, []);

  // Filter blog posts
  useEffect(() => {
    let result = [...blogs];

    if (selectedCategory !== 'all') {
      result = result.filter((post) => post.category === selectedCategory);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (post) => post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q)
      );
    }

    setFilteredBlogs(result);
  }, [blogs, selectedCategory, searchQuery]);

  // GSAP Reveal Animations
  useEffect(() => {
    if (gridRef.current && filteredBlogs.length > 0) {
      const cards = gridRef.current.querySelectorAll('.blog-card-item');
      gsap.killTweensOf(cards);
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out'
        }
      );
    }
  }, [filteredBlogs]);

  const categories = ['all', 'Saree Care', 'Custom Embroidery', 'Styling Guides'];

  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      {/* Title & Introduction */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: '0.25em', fontWeight: 700, color: 'secondary.main', display: 'block', mb: 1.5 }}>
          Chittu Collections Journal
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', sm: '3.5rem' }, fontWeight: 300, mb: 2 }}>
          Fashion & Care Blogs
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto', lineHeight: 1.6 }}>
          Discover fabric care tips, Aari embroidery patterns custom ideas, and seasonal Indian fashion style guides curated by our boutique.
        </Typography>
      </Box>

      {/* FILTER PANEL */}
      <Grid container spacing={3} sx={{ mb: 6, alignItems: 'center', justifyContent: 'space-between' }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 1 }} className="hide-scrollbar">
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat === 'all' ? 'All Articles' : cat}
                onClick={() => setSelectedCategory(cat)}
                sx={{
                  borderRadius: 0,
                  cursor: 'pointer',
                  py: 2,
                  px: 1,
                  fontSize: '0.8rem',
                  fontWeight: selectedCategory === cat ? 700 : 400,
                  backgroundColor: selectedCategory === cat ? 'secondary.main' : 'rgba(0,0,0,0.02)',
                  color: selectedCategory === cat ? 'secondary.contrastText' : 'text.primary',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? 'secondary.main' : 'divider',
                  '&:hover': {
                    backgroundColor: selectedCategory === cat ? 'secondary.main' : 'rgba(61, 74, 62, 0.08)'
                  }
                }}
              />
            ))}
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            placeholder="Search articles..."
            size="small"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary', fontSize: 18 }} />
                  </InputAdornment>
                ),
              }
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
          />
        </Grid>
      </Grid>

      {/* BLOGS GRID */}
      {filteredBlogs.length > 0 ? (
        <Grid container spacing={4} ref={gridRef}>
          {filteredBlogs.map((post) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={post.id} className="blog-card-item">
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: 'secondary.main',
                    '& .blog-card-image': {
                      transform: 'scale(1.04)'
                    }
                  }
                }}
              >
                {/* Image Cover */}
                <Box sx={{ overflow: 'hidden', position: 'relative', pt: '60%' }}>
                  <CardMedia
                    component="img"
                    image={post.image}
                    alt={post.title}
                    className="blog-card-image"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                  />
                </Box>

                {/* Content */}
                <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <Chip
                      label={post.category}
                      size="small"
                      sx={{
                        borderRadius: 0,
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        backgroundColor: 'rgba(61, 74, 62, 0.06)',
                        color: 'secondary.main'
                      }}
                    />
                    <Stack direction="row" spacing={0.5} sx={{ color: 'text.secondary', alignItems: 'center' }}>
                      <TimeIcon sx={{ fontSize: 12 }} />
                      <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>
                        {post.readTime}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Typography
                    variant="h5"
                    component={Link}
                    href={`/blog/${post.slug}`}
                    sx={{
                      fontWeight: 700,
                      fontSize: '1.15rem',
                      lineHeight: 1.3,
                      textDecoration: 'none',
                      color: 'text.primary',
                      '&:hover': { color: 'secondary.main' },
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                    }}
                  >
                    {post.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.6,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                    }}
                  >
                    {post.excerpt}
                  </Typography>

                  <Stack direction="row" sx={{ mt: 'auto', pt: 2, borderTop: '1px solid', borderColor: 'divider', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <DateIcon sx={{ fontSize: 12 }} />
                      {post.date}
                    </Typography>
                    <Button
                      component={Link}
                      href={`/blog/${post.slug}`}
                      endIcon={<ArrowIcon sx={{ fontSize: 12 }} />}
                      sx={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        p: 0,
                        color: 'secondary.main',
                        '&:hover': { backgroundColor: 'transparent', color: 'primary.main' }
                      }}
                    >
                      Read More
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Paper sx={{ p: 8, textAlign: 'center', border: '1px solid', borderColor: 'divider', backgroundColor: '#FFFFFF', borderRadius: 0 }}>
          <Typography variant="h5" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
            No Articles Found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try choosing another blog category tag or check your spelling in search.
          </Typography>
        </Paper>
      )}
    </Container>
  );
}
