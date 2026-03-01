'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  LinearProgress,
} from '@mui/material';
import {
  LocationOn,
  CalendarToday,
  Apartment,
  Business,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { UpcomingProject } from '@/types/property';

interface ProjectCardProps {
  project: UpcomingProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const formatPrice = (price: number): string => {
    if (price >= 10000000) {
      return `${(price / 10000000).toFixed(1)} Cr`;
    } else if (price >= 100000) {
      return `${(price / 100000).toFixed(0)} L`;
    }
    return `${price / 1000}K`;
  };

  const getProjectTypeLabel = (): string => {
    switch (project.projectType) {
      case 'apartment-complex':
        return 'Apartment Complex';
      case 'duplex-society':
        return 'Duplex Society';
      case 'township':
        return 'Township';
      case 'commercial-complex':
        return 'Commercial Complex';
      case 'villa-community':
        return 'Villa Community';
      default:
        return project.projectType;
    }
  };

  const getCompletionProgress = (): number => {
    const expectedDate = new Date(project.expectedCompletion);
    const createdDate = new Date(project.createdAt);
    const currentDate = new Date();

    const totalDuration = expectedDate.getTime() - createdDate.getTime();
    const elapsed = currentDate.getTime() - createdDate.getTime();

    return Math.min(Math.max((elapsed / totalDuration) * 100, 5), 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      viewport={{ once: true, margin: '-50px' }}
      style={{ height: '100%' }}
    >
      <Card
        sx={{
          height: '100%',
          minHeight: 440,
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          overflow: 'hidden',
          borderRadius: 3,
          transition: 'box-shadow 0.3s ease, transform 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 50px rgba(18,112,182,0.15)',
          },
        }}
      >
        {/* Image Section — fixed height */}
        <Box
          sx={{
            height: 210,
            flexShrink: 0,
            background: 'linear-gradient(135deg, rgba(18,112,182,0.3) 0%, rgba(112,122,150,0.3) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Diagonal pattern */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(112,122,150,0.05) 0, rgba(112,122,150,0.05) 1px, transparent 0, transparent 50%)',
              backgroundSize: '12px 12px',
            }}
          />
          <Business sx={{ fontSize: 72, color: 'rgba(18,112,182,0.35)', zIndex: 1 }} />

          {/* Project Type Badge */}
          <Chip
            label={getProjectTypeLabel()}
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: '#1270b6',
              color: 'white',
              fontWeight: 700,
              fontSize: '0.72rem',
              zIndex: 2,
            }}
          />
        </Box>

        {/* Content */}
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5, '&:last-child': { pb: 2.5 } }}>
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              fontSize: '1rem',
              lineHeight: 1.45,
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              minHeight: '2.9em',
              mb: 1,
            }}
          >
            {project.title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <LocationOn sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {project.location}, {project.city}
            </Typography>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {project.description}
          </Typography>

          {/* Highlights */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {project.highlights.slice(0, 3).map((highlight) => (
              <Chip
                key={highlight}
                label={highlight}
                size="small"
                variant="outlined"
              />
            ))}
          </Box>

          {/* Progress */}
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Construction Progress
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {Math.round(getCompletionProgress())}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={getCompletionProgress()}
              sx={{
                height: 6,
                borderRadius: 3,
                backgroundColor: 'rgba(176, 101, 0, 0.1)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: 'secondary.main',
                  borderRadius: 3,
                },
              }}
            />
          </Box>

          {/* Footer */}
          <Box sx={{ mt: 'auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  Expected: {new Date(project.expectedCompletion).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Apartment sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  {project.totalUnits} Units
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Starting from
                </Typography>
                <Typography variant="h6" fontWeight={700} color="primary.main">
                  ₹{formatPrice(project.priceRange.min)}
                </Typography>
              </Box>
              <Button variant="contained" size="small">
                Learn More
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
