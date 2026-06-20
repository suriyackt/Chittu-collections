"use client";

import React from 'react';
import Link from 'next/link';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
  Button
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingBagOutlined
} from '@mui/icons-material';
import { Product } from '@/data/mockData';
import { useStore } from '@/context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.price);

  const formattedDiscountPrice = product.discountPrice
    ? new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(product.discountPrice)
    : null;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.sizes ? product.sizes[0] : undefined);
  };

  const isLowStock = product.inventory > 0 && product.inventory < 5;
  const isOutOfStock = product.inventory === 0;

  return (
    <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none' }}>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          border: '1px solid',
          borderColor: 'divider',
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: 'secondary.main',
            '& .quick-add-btn': {
              opacity: 1,
              transform: 'translateY(0)'
            },
            '& .card-image': {
              transform: 'scale(1.05)'
            }
          }
        }}
      >
        {/* Wishlist Button */}
        <IconButton
          onClick={handleWishlistClick}
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            backgroundColor: 'rgba(250, 249, 246, 0.8)',
            zIndex: 10,
            backdropFilter: 'blur(4px)',
            '&:hover': {
              backgroundColor: 'background.default',
              color: 'secondary.main'
            }
          }}
          aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          {isWishlisted ? (
            <FavoriteIcon sx={{ color: '#D32F2F', fontSize: 20 }} />
          ) : (
            <FavoriteBorderIcon sx={{ color: 'text.primary', fontSize: 20 }} />
          )}
        </IconButton>

        {/* Low Stock / Out of Stock Badges */}
        {isOutOfStock ? (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: 'error.main',
              color: 'error.contrastText',
              px: 1.5,
              py: 0.5,
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              zIndex: 10
            }}
          >
            Out Of Stock
          </Box>
        ) : isLowStock ? (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: 'secondary.main',
              color: 'secondary.contrastText',
              px: 1.5,
              py: 0.5,
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              zIndex: 10
            }}
          >
            Only {product.inventory} Left
          </Box>
        ) : null}

        {/* Image Area */}
        <Box sx={{ overflow: 'hidden', position: 'relative', pt: '135%' }}>
          <CardMedia
            component="img"
            image={product.images[0]}
            alt={product.title}
            className="card-image"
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

          {/* Quick Add Overlay */}
          {!isOutOfStock && (
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                p: 2,
                background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 100%)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 5
              }}
            >
              <Button
                variant="contained"
                className="quick-add-btn"
                onClick={handleQuickAdd}
                startIcon={<ShoppingBagOutlined sx={{ fontSize: 16 }} />}
                sx={{
                  opacity: 0,
                  transform: 'translateY(10px)',
                  transition: 'all 0.3s ease',
                  fontSize: '0.7rem',
                  py: 1,
                  px: 2,
                  backgroundColor: '#FFFFFF',
                  color: '#1E1E1E',
                  border: 'none',
                  '&:hover': {
                    backgroundColor: '#1E1E1E',
                    color: '#FFFFFF'
                  }
                }}
              >
                Quick Add
              </Button>
            </Box>
          )}
        </Box>

        {/* Info Area */}
        <CardContent sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography
            variant="caption"
            sx={{
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontWeight: 700,
              color: 'text.secondary',
              fontSize: '0.65rem'
            }}
          >
            {product.category}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              fontSize: '0.95rem',
              color: 'text.primary',
              lineHeight: 1.3,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {product.title}
          </Typography>

          {/* Price Block */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 'auto' }}>
            {formattedDiscountPrice ? (
              <>
                <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'secondary.main' }}>
                  {formattedDiscountPrice}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    textDecoration: 'line-through',
                    color: 'text.secondary',
                    fontSize: '0.85rem'
                  }}
                >
                  {formattedPrice}
                </Typography>
              </>
            ) : (
              <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'text.primary' }}>
                {formattedPrice}
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>
    </Link>
  );
}
