'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  IconButton,
  Divider,
  Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {
  Verified,
  People,
  HomeWork,
  TrendingUp,
  LocationCity,
  Handshake,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

const stats = [
  { icon: <HomeWork />, value: '1000+', label: 'Properties Sold' },
  { icon: <People />, value: '2000+', label: 'Happy Clients' },
  { icon: <LocationCity />, value: '5+', label: 'Cities Covered' },
  { icon: <TrendingUp />, value: '10+', label: 'Years Experience' },
];

const values = ['Trust', 'Transparency', 'Long-Term Value', 'Client-First'];

const AboutModal: React.FC<AboutModalProps> = ({ open, onClose }) => (
  <AnimatePresence>
    {open && (
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          component: motion.div,
          initial: { opacity: 0, y: 30, scale: 0.96 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: 20, scale: 0.96 },
          transition: { type: 'spring', stiffness: 300, damping: 28 },
          sx: { borderRadius: 4, overflow: 'hidden' },
        }}
      >
        {/* Gradient Header */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
            px: 4,
            pt: 4,
            pb: 5,
            position: 'relative',
          }}
        >
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              color: 'white',
              backgroundColor: 'rgba(255,255,255,0.15)',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.28)' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Verified sx={{ color: 'rgba(255,255,255,0.9)', fontSize: 20 }} />
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(255,255,255,0.85)',
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              Est. 2014
            </Typography>
          </Box>
          <Typography variant="h4" fontWeight={800} sx={{ color: '#fff', mb: 0.5 }}>
            Ashiana Landbase
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)' }}>
            Trusted Real Estate Agency &amp; Consultancy
          </Typography>
        </Box>

        <DialogContent sx={{ px: 4, pt: 4, pb: 3 }}>
          {/* Stats Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 2,
              mb: 3,
            }}
          >
            {stats.map((stat) => (
              <Box
                key={stat.label}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  p: 2,
                  borderRadius: 2,
                  background:
                    'linear-gradient(135deg, rgba(18,112,182,0.07) 0%, rgba(112,122,150,0.07) 100%)',
                  border: '1px solid',
                  borderColor: 'rgba(112,122,150,0.18)',
                }}
              >
                <Box sx={{ color: 'primary.main', display: 'flex' }}>{stat.icon}</Box>
                <Box>
                  <Typography variant="h6" fontWeight={700} sx={{ lineHeight: 1.1 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* About */}
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
            Full-service real estate agency specialising in residential, commercial, and
            industrial properties across India. With over a decade of experience, we
            collaborate with developers and investors to deliver long-term value.
          </Typography>

          {/* Values */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1.5 }}>
            <Handshake fontSize="small" sx={{ color: 'primary.main' }} />
            <Typography
              variant="caption"
              fontWeight={600}
              color="text.secondary"
              sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
            >
              Our Values
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {values.map((v) => (
              <Chip
                key={v}
                label={v}
                size="small"
                sx={{
                  backgroundColor: 'rgba(112,122,150,0.12)',
                  color: 'primary.main',
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            ))}
          </Box>
        </DialogContent>
      </Dialog>
    )}
  </AnimatePresence>
);

export default AboutModal;
