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
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          overflow: 'hidden',
        }}
      >
        {/* Image Section */}
        <Box
          sx={{
            height: 200,
            background: 'linear-gradient(135deg, rgba(176, 101, 0, 0.4) 0%, rgba(218, 165, 32, 0.4) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <Business sx={{ fontSize: 80, color: 'primary.contrastText', opacity: 0.5 }} />
          
          {/* Project Type Badge */}
          <Chip
            label={getProjectTypeLabel()}
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: 'primary.main',
              color: 'white',
              fontWeight: 600,
            }}
          />
        </Box>

        {/* Content */}
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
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
