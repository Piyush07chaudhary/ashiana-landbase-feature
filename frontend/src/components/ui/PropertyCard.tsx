'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  IconButton,
  Button,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  LocationOn,
  SquareFoot,
  Bed,
  Bathtub,
  DirectionsCar,
  CheckCircle,
  Schedule,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  Property,
  FlatDetails,
  HouseDetails,
  VillaDetails,
  FarmhouseDetails,
  LandDetails,
} from '@/types/property';

interface PropertyCardProps {
  property: Property;
  onFavorite?: (id: string) => void;
  onViewDetails?: (property: Property) => void;
  isFavorite?: boolean;
}

const CARD_MIN_HEIGHT = 440;
const IMAGE_HEIGHT = 220;

export default function PropertyCard({
  property,
  onFavorite,
  onViewDetails,
  isFavorite = false,
}: PropertyCardProps) {
  const formatPrice = (price: number, unit: string): string => {
    if (unit === 'per-month') {
      if (price >= 100000) return `₹${(price / 100000).toFixed(1)}L/mo`;
      return `₹${price.toLocaleString('en-IN')}/mo`;
    }
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`;
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const getPropertyTypeLabel = (): string => {
    switch (property.propertyType) {
      case 'flat':
        return (property.details as FlatDetails).bhkType.toUpperCase();
      case 'house':
        return `${(property.details as HouseDetails).storeys} Storey House`;
      case 'villa':
        return 'Villa';
      case 'farmhouse':
        return 'Farmhouse';
      case 'land': {
        const l = (property.details as LandDetails).landType;
        return `${l.charAt(0).toUpperCase() + l.slice(1)} Land`;
      }
      default:
        return property.propertyType;
    }
  };

  const getPropertyFeatures = (): { icon: React.ReactNode; label: string }[] => {
    switch (property.propertyType) {
      case 'flat': {
        const d = property.details as FlatDetails;
        return [
          { icon: <Bed sx={{ fontSize: 17 }} />, label: d.bhkType.toUpperCase() },
          { icon: <SquareFoot sx={{ fontSize: 17 }} />, label: `${property.area} sqft` },
        ];
      }
      case 'house': {
        const d = property.details as HouseDetails;
        return [
          { icon: <Bed sx={{ fontSize: 17 }} />, label: `${d.bedrooms} Beds` },
          { icon: <Bathtub sx={{ fontSize: 17 }} />, label: `${d.bathrooms} Baths` },
          { icon: <DirectionsCar sx={{ fontSize: 17 }} />, label: `${d.parking} Parking` },
        ];
      }
      case 'villa': {
        const d = property.details as VillaDetails;
        return [
          { icon: <Bed sx={{ fontSize: 17 }} />, label: `${d.bedrooms} Beds` },
          { icon: <Bathtub sx={{ fontSize: 17 }} />, label: `${d.bathrooms} Baths` },
          { icon: <SquareFoot sx={{ fontSize: 17 }} />, label: `${property.area} sqft` },
        ];
      }
      case 'farmhouse': {
        const d = property.details as FarmhouseDetails;
        return [
          { icon: <Bed sx={{ fontSize: 17 }} />, label: `${d.bedrooms} Beds` },
          {
            icon: <SquareFoot sx={{ fontSize: 17 }} />,
            label: `${(property.area / 43560).toFixed(1)} Acres`,
          },
        ];
      }
      case 'land': {
        const d = property.details as LandDetails;
        return [
          { icon: <SquareFoot sx={{ fontSize: 17 }} />, label: `${d.plotSize} ${d.plotUnit}` },
        ];
      }
      default:
        return [];
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      viewport={{ once: true, margin: '-50px' }}
      style={{ height: '100%' }}
    >
      <Card
        sx={{
          height: '100%',
          minHeight: CARD_MIN_HEIGHT,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          cursor: 'pointer',
          borderRadius: 3,
          overflow: 'hidden',
          transition: 'box-shadow 0.3s ease, transform 0.3s ease',
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 20px 50px rgba(18,112,182,0.15)',
          },
        }}
      >
        {/* Image Section — fixed height */}
        <Box sx={{ position: 'relative', flexShrink: 0, height: IMAGE_HEIGHT }}>
          <CardMedia
            component="div"
            sx={{
              height: IMAGE_HEIGHT,
              background:
                'linear-gradient(135deg, rgba(18,112,182,0.25) 0%, rgba(112,122,150,0.25) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Subtle diagonal pattern overlay */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(18,112,182,0.04) 0, rgba(18,112,182,0.04) 1px, transparent 0, transparent 50%)',
                backgroundSize: '12px 12px',
              }}
            />
            <Typography variant="h6" color="text.secondary" sx={{ opacity: 0.5, zIndex: 1 }}>
              Property Image
            </Typography>
          </CardMedia>

          {/* Listing + Featured badges */}
          <Box sx={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 0.75 }}>
            <Chip
              label={property.listingType === 'buy' ? 'For Sale' : 'For Rent'}
              size="small"
              sx={{
                backgroundColor: property.listingType === 'buy' ? '#1270b6' : '#707a96',
                color: 'white',
                fontWeight: 700,
                fontSize: '0.72rem',
                letterSpacing: 0.4,
              }}
            />
            {property.featured && (
              <Chip
                label="Featured"
                size="small"
                sx={{
                  backgroundColor: 'rgba(18,112,182,0.92)',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                }}
              />
            )}
          </Box>

          {/* Favorite Button */}
          <IconButton
            onClick={(e) => {
              e.stopPropagation();
              onFavorite?.(property.id);
            }}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(4px)',
              width: 36,
              height: 36,
              '&:hover': { backgroundColor: 'rgba(255,255,255,1)', transform: 'scale(1.1)' },
              transition: 'all 0.2s ease',
            }}
          >
            {isFavorite ? (
              <Favorite sx={{ color: '#e53935', fontSize: 18 }} />
            ) : (
              <FavoriteBorder sx={{ fontSize: 18 }} />
            )}
          </IconButton>

          {/* Ready to Move Badge */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 12,
              left: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              backgroundColor: property.readyToMove
                ? 'rgba(46,125,50,0.9)'
                : 'rgba(237,108,2,0.9)',
              backdropFilter: 'blur(4px)',
              color: 'white',
              px: 1.5,
              py: 0.4,
              borderRadius: 1.5,
            }}
          >
            {property.readyToMove ? (
              <CheckCircle sx={{ fontSize: 14 }} />
            ) : (
              <Schedule sx={{ fontSize: 14 }} />
            )}
            <Typography variant="caption" fontWeight={700} sx={{ fontSize: '0.7rem' }}>
              {property.readyToMove ? 'Ready to Move' : 'Under Construction'}
            </Typography>
          </Box>
        </Box>

        {/* Content Section — grows to fill remaining card height */}
        <CardContent
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            p: 2.5,
            '&:last-child': { pb: 2.5 },
          }}
        >
          {/* Property Type chip */}
          <Chip
            label={getPropertyTypeLabel()}
            size="small"
            variant="outlined"
            sx={{
              alignSelf: 'flex-start',
              mb: 1.5,
              fontSize: '0.72rem',
              fontWeight: 600,
              borderColor: 'primary.main',
              color: 'primary.main',
            }}
          />

          {/* Title — always 2 lines */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 1,
              fontSize: '1rem',
              lineHeight: 1.45,
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              minHeight: '2.9em', // reserves space for exactly 2 lines
            }}
          >
            {property.title}
          </Typography>

          {/* Location */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
            <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {property.location}, {property.city}
            </Typography>
          </Box>

          {/* Features — fixed height row */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              mb: 2.5,
              flexWrap: 'wrap',
              minHeight: 28,
            }}
          >
            {getPropertyFeatures().map((feature, i) => (
              <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Box sx={{ color: 'primary.main', display: 'flex' }}>{feature.icon}</Box>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.82rem' }}>
                  {feature.label}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Price & CTA — pinned to bottom */}
          <Box
            sx={{
              mt: 'auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pt: 1.5,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                fontSize: '1.2rem',
                background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {formatPrice(property.price, property.priceUnit)}
            </Typography>
            <Button
              variant="contained"
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails?.(property);
              }}
              sx={{
                borderRadius: 2,
                px: 2,
                py: 0.75,
                fontSize: '0.8rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                '&:hover': { background: 'linear-gradient(135deg, #0d5a94 0%, #5a6680 100%)' },
              }}
            >
              View Details
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
