"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Container
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingBagOutlined,
  FavoriteBorderOutlined,
  Close as CloseIcon,
  PersonOutlineOutlined
} from '@mui/icons-material';
import { useStore } from '@/context/StoreContext';
import { getSettings } from '@/sanity/client';
import { MOCK_SITE_SETTINGS } from '@/data/mockData';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist, role, setRole } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementText, setAnnouncementText] = useState(MOCK_SITE_SETTINGS.announcementBar);

  useEffect(() => {
    getSettings().then(({ siteSettings }) => {
      if (siteSettings?.announcementBar) setAnnouncementText(siteSettings.announcementBar);
    });
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Catalog', path: '/catalog' },
    { title: 'Blogs', path: '/blog' },
  ];

  // If role is manager or admin, show Dashboard in nav links
  const activeNavLinks = [...navLinks];
  if (role === 'manager' || role === 'admin') {
    activeNavLinks.push({ title: 'Dashboard', path: '/dashboard' });
  }

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleRoleChange = (event: any) => {
    const newRole = event.target.value as 'user' | 'manager' | 'admin';
    setRole(newRole);
    if (newRole === 'user' && pathname === '/dashboard') {
      router.push('/');
    } else if (newRole === 'admin' && pathname === '/dashboard') {
      router.push('/dashboard');
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <Box
        sx={{
          backgroundColor: 'secondary.main',
          color: 'secondary.contrastText',
          py: 1,
          px: 2,
          textAlign: 'center',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          fontWeight: 500,
          position: 'relative',
          zIndex: 1201,
        }}
      >
        {announcementText}
      </Box>

      {/* Main AppBar */}
      <AppBar
        position="sticky"
        color="default"
        elevation={0}
        sx={{
          backgroundColor: 'background.default',
          borderBottom: '1px solid',
          borderColor: 'divider',
          zIndex: 1200,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: 80 }}>
            {/* Mobile Menu Icon */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' }, mr: 1 }}
            >
              <MenuIcon />
            </IconButton>

            {/* Logo */}
            <Typography
              variant="h5"
              component={Link}
              href="/"
              sx={{
                fontWeight: 900,
                letterSpacing: '0.1em',
                textDecoration: 'none',
                color: 'text.primary',
                fontFamily: "'Satoshi', sans-serif",
                textTransform: 'uppercase',
                fontSize: { xs: '1.1rem', sm: '1.4rem' },
                display: 'flex',
                alignItems: 'center',
                mr: 2
              }}
            >
              Chittu Collections
            </Typography>

            {/* Desktop Navigation */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
              {activeNavLinks.map((link) => {
                const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
                return (
                  <Typography
                    key={link.title}
                    component={Link}
                    href={link.path}
                    sx={{
                      textDecoration: 'none',
                      color: isActive ? 'secondary.main' : 'text.primary',
                      fontSize: '0.85rem',
                      fontWeight: isActive ? 700 : 500,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      position: 'relative',
                      paddingBottom: '4px',
                      transition: 'color 0.2s ease',
                      '&:after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: isActive ? '100%' : 0,
                        height: '1px',
                        backgroundColor: '#3D4A3E',
                        transition: 'width 0.2s ease'
                      },
                      '&:hover': {
                        color: 'secondary.main',
                        '&:after': {
                          width: '100%'
                        }
                      }
                    }}
                  >
                    {link.title}
                  </Typography>
                );
              })}
            </Box>

            {/* Action Items & Role Switcher */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 2 } }}>
              {/* Role Select Trigger for easy review */}
              <FormControl size="small" variant="standard" sx={{ minWidth: 90, display: { xs: 'none', sm: 'inline-flex' } }}>
                <Select
                  value={role}
                  onChange={handleRoleChange}
                  displayEmpty
                  inputProps={{ 'aria-label': 'Role Switcher' }}
                  sx={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: 'secondary.main',
                    '&:before, &:after': { border: 'none !important' },
                  }}
                >
                  <MenuItem value="user" sx={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 500 }}>👤 User View</MenuItem>
                  <MenuItem value="manager" sx={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 500 }}>💼 Manager</MenuItem>
                  <MenuItem value="admin" sx={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 500 }}>⚙️ Admin</MenuItem>
                </Select>
              </FormControl>

              {/* Wishlist Link */}
              <IconButton
                component={Link}
                href="/wishlist"
                color="inherit"
                title="Wishlist"
                sx={{
                  transition: 'transform 0.2s ease',
                  '&:hover': { transform: 'scale(1.05)', color: 'secondary.main' }
                }}
              >
                <Badge badgeContent={wishlistCount} color="secondary">
                  <FavoriteBorderOutlined sx={{ fontSize: 24 }} />
                </Badge>
              </IconButton>

              {/* Cart Link */}
              <IconButton
                component={Link}
                href="/cart"
                color="inherit"
                title="Shopping Bag"
                sx={{
                  transition: 'transform 0.2s ease',
                  '&:hover': { transform: 'scale(1.05)', color: 'secondary.main' }
                }}
              >
                <Badge badgeContent={cartCount} color="secondary">
                  <ShoppingBagOutlined sx={{ fontSize: 24 }} />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280, backgroundColor: 'background.default' },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Menu
          </Typography>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ pt: 2 }}>
          {activeNavLinks.map((link) => {
            const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
            return (
              <ListItem key={link.title} disablePadding>
                <ListItemButton
                  component={Link}
                  href={link.path}
                  onClick={handleDrawerToggle}
                  sx={{
                    py: 1.5,
                    px: 3,
                    borderLeft: isActive ? '3px solid #3D4A3E' : '3px solid transparent',
                    backgroundColor: isActive ? 'rgba(61, 74, 62, 0.04)' : 'transparent',
                  }}
                >
                  <ListItemText
                    primary={
                      <Typography
                        sx={{
                          fontSize: '0.9rem',
                          fontWeight: isActive ? 700 : 500,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: isActive ? 'secondary.main' : 'text.primary',
                        }}
                      >
                        {link.title}
                      </Typography>
                    }
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
        <Box sx={{ mt: 'auto', p: 3, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant="caption" sx={{ display: 'block', mb: 1, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em', color: 'text.secondary' }}>
            Testing Role Switcher
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={role}
              onChange={handleRoleChange}
              sx={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}
            >
              <MenuItem value="user">👤 Normal User</MenuItem>
              <MenuItem value="manager">💼 Manager View</MenuItem>
              <MenuItem value="admin">⚙️ Admin View</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Drawer>
    </>
  );
}
