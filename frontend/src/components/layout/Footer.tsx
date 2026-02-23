'use client';

import React from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  YouTube,
  Phone,
  Email,
  LocationOn,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const footerLinks = {
  'Quick Links': [
    { label: 'Home', href: '/' },
    { label: 'Properties', href: '/#properties' },
    { label: 'Upcoming Projects', href: '/#projects' },
    { label: 'Contact Us', href: '/#contact' },
  ],
  'Property Types': [
    { label: 'Flats & Apartments', href: '/?type=flat' },
    { label: 'Independent Houses', href: '/?type=house' },
    { label: 'Villas', href: '/?type=villa' },
    { label: 'Farmhouses', href: '/?type=farmhouse' },
    { label: 'Land & Plots', href: '/?type=land' },
  ],
  'Services': [
    { label: 'Buy Property', href: '/?listing=buy' },
    { label: 'Rent Property', href: '/?listing=rent' },
    { label: 'Sell Your Property', href: '/#contact' },
    { label: 'EMI Calculator', href: '/#emi' },
  ],
};

const socialLinks = [
  { icon: <Facebook />, href: '#', label: 'Facebook' },
  { icon: <Twitter />, href: '#', label: 'Twitter' },
  { icon: <Instagram />, href: '#', label: 'Instagram' },
  { icon: <LinkedIn />, href: '#', label: 'LinkedIn' },
  { icon: <YouTube />, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'background.paper',
        borderTop: 1,
        borderColor: 'divider',
        pt: 12,
        pb: 6,

      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          {/* Brand Section */}
          <Grid size={{ xs: 12, md: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                }}
              >
                Ashiana Landbase
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 300 }}>
                Your trusted partner in finding the perfect property. We bring you the finest residential and commercial properties across India.
              </Typography>

              {/* Contact Info */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone sx={{ color: 'primary.main', fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary">
                    +91 98765 43210
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Email sx={{ color: 'primary.main', fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary">
                    info@ashianalandbase.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <LocationOn sx={{ color: 'primary.main', fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary">
                    123, Business Avenue, Sector 62,<br />
                    Gurgaon, Haryana 122018
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links], index) => (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  sx={{ mb: 2, color: 'text.primary' }}
                >
                  {title}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      style={{ textDecoration: 'none' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          transition: 'color 0.2s',
                          '&:hover': {
                            color: 'primary.main',
                          },
                        }}
                      >
                        {link.label}
                      </Typography>
                    </Link>
                  ))}
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary" textAlign="center">
            © 2026 Ashiana Landbase. All rights reserved.
          </Typography>

          {/* Social Links */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            {socialLinks.map((social) => (
              <motion.div
                key={social.label}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconButton
                  href={social.href}
                  aria-label={social.label}
                  sx={{
                    color: 'text.secondary',
                    transition: 'all 0.2s',
                    '&:hover': {
                      color: 'primary.main',
                      backgroundColor: 'rgba(176, 101, 0, 0.1)',
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
