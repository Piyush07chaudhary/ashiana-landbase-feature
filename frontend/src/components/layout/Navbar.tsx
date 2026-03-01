'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme as useMuiTheme,
  Container,
  Tooltip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Apartment as ApartmentIcon,
  ContactMail as ContactIcon,
  Calculate as CalculateIcon,
  AdminPanelSettings as AdminIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import AboutModal from './AboutModal';
import { useTheme } from '@/context/ThemeContext';
import EMICalculator from '@/components/ui/EMICalculator';

const navItems = [
  { label: 'Home', href: '/', icon: <HomeIcon /> },
  { label: 'Properties', href: '/#properties', icon: <ApartmentIcon /> },
  { label: 'Contact', href: '/#contact', icon: <ContactIcon /> },
  { label: 'Admin', href: '/admin', icon: <AdminIcon /> },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [emiOpen, setEmiOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const { mode, toggleTheme } = useTheme();
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 280, pt: 2 }}>
      <Box sx={{ px: 3, pb: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: 'primary.main',
          }}
        >
          Ashiana Landbase
        </Typography>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              {...(item.href.startsWith('/#') || item.href === '/' ? {} : { component: Link, href: item.href })}
              onClick={() => {
                handleDrawerToggle();
                if (item.href === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (item.href.startsWith('/#')) {
                  const id = item.href.replace('/#', '');
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              sx={{
                mx: 1,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                },
              }}
            >
              <Box sx={{ mr: 2, display: 'flex', color: 'primary.main' }}>{item.icon}</Box>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => {
              setEmiOpen(true);
              handleDrawerToggle();
            }}
            sx={{
              mx: 1,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'secondary.main',
                color: 'secondary.contrastText',
              },
            }}
          >
            <Box sx={{ mr: 2, display: 'flex', color: 'secondary.main' }}>
              <CalculateIcon />
            </Box>
            <ListItemText primary="EMI Calculator" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: 'rgba(30, 30, 30, 0.92)', // lighter black
          backdropFilter: 'blur(10px)',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 0, sm: 2 } }}>
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                <Image src="/ashiana-logo.jpg" alt="Ashiana Landbase Logo" width={160} height={48} style={{ borderRadius: 8, height: 64, width: 'auto', objectFit: 'contain' }} />
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Button
                      {...(item.href.startsWith('/#') || item.href === '/' ? {} : { component: Link, href: item.href })}
                      startIcon={item.icon}
                      onClick={(e: React.MouseEvent) => {
                        if (item.href === '/') {
                          e.preventDefault();
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        } else if (item.href.startsWith('/#')) {
                          e.preventDefault();
                          const id = item.href.replace('/#', '');
                          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      sx={{
                        color: '#fff',
                        fontWeight: 600,
                        fontSize: '1.05rem',
                        px: 2.5,
                        py: 1,
                        borderRadius: 2,
                        backgroundColor: 'rgba(112,122,150,0.08)',
                        '&:hover': {
                          backgroundColor: 'rgba(112,122,150,0.18)',
                          color: '#1270b6',
                        },
                      }}
                    >
                      {item.label}
                    </Button>
                  </motion.div>
                ))}

                {/* About Us Button */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.35 }}
                >
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{
                      ml: 1,
                      borderRadius: 2,
                      fontWeight: 600,
                      fontSize: '1.05rem',
                      px: 2.5,
                      py: 1,
                      backgroundColor: 'rgba(112,122,150,0.08)',
                      color: '#fff',
                      boxShadow: '0 4px 12px rgba(112,122,150,0.10)',
                      '&:hover': {
                        backgroundColor: 'rgba(112,122,150,0.18)',
                        color: '#1270b6',
                      },
                    }}
                    onClick={() => setAboutOpen(true)}
                  >
                    About Us
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<CalculateIcon />}
                    onClick={() => setEmiOpen(true)}
                    sx={{
                      ml: 1,
                      boxShadow: '0 4px 12px rgba(218, 165, 32, 0.3)',
                    }}
                  >
                    EMI Calculator
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                >
                  <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
                    <IconButton
                      onClick={toggleTheme}
                      sx={{
                        ml: 1,
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(112,122,150,0.12)',
                        color: '#fff',
                        border: '2px solid rgba(112,122,150,0.3)',
                        '&:hover': {
                          backgroundColor: 'rgba(112,122,150,0.25)',
                          color: '#1270b6',
                        },
                      }}
                    >
                      {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                    </IconButton>
                  </Tooltip>
                </motion.div>
              </Box>
            )}

            {/* Mobile Menu */}
            {isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
                  <IconButton onClick={toggleTheme}>
                    {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                  </IconButton>
                </Tooltip>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ color: 'text.primary' }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
            backgroundColor: 'background.paper',
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* EMI Calculator Modal */}
      <EMICalculator open={emiOpen} onClose={() => setEmiOpen(false)} />

      {/* About Us Modal */}
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </>
  );
}

