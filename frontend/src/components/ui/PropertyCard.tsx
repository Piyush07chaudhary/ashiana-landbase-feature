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
import { Property, FlatDetails, HouseDetails, VillaDetails, FarmhouseDetails, LandDetails } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  onFavorite?: (id: string) => void;
  isFavorite?: boolean;
}

export default function PropertyCard({ property, onFavorite, isFavorite = false }: PropertyCardProps) {
  const formatPrice = (price: number, unit: string): string => {
    if (unit === 'per-month') {
      if (price >= 100000) {
        return `₹${(price / 100000).toFixed(1)}L/mo`;
      }
      return `₹${price.toLocaleString('en-IN')}/mo`;
    }
    
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} L`;
    }
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const getPropertyTypeLabel = (): string => {
    switch (property.propertyType) {
      case 'flat':
        const flatDetails = property.details as FlatDetails;
        return flatDetails.bhkType.toUpperCase();
      case 'house':
        const houseDetails = property.details as HouseDetails;
        return `${houseDetails.storeys} Storey House`;
      case 'villa':
        return 'Villa';
      case 'farmhouse':
        return 'Farmhouse';
      case 'land':
        const landDetails = property.details as LandDetails;
        return `${landDetails.landType.charAt(0).toUpperCase() + landDetails.landType.slice(1)} Land`;
      default:
        return property.propertyType;
    }
  };

  const getPropertyFeatures = () => {
    const features: { icon: React.ReactNode; label: string }[] = [];
    
    switch (property.propertyType) {
      case 'flat':
        const flatDetails = property.details as FlatDetails;
        features.push({ icon: <Bed sx={{ fontSize: 18 }} />, label: flatDetails.bhkType.toUpperCase() });
        features.push({ icon: <SquareFoot sx={{ fontSize: 18 }} />, label: `${property.area} sqft` });
        break;
      case 'house':
        const houseDetails = property.details as HouseDetails;
        features.push({ icon: <Bed sx={{ fontSize: 18 }} />, label: `${houseDetails.bedrooms} Beds` });
        features.push({ icon: <Bathtub sx={{ fontSize: 18 }} />, label: `${houseDetails.bathrooms} Baths` });
        features.push({ icon: <DirectionsCar sx={{ fontSize: 18 }} />, label: `${houseDetails.parking} Parking` });
        break;
      case 'villa':
        const villaDetails = property.details as VillaDetails;
        features.push({ icon: <Bed sx={{ fontSize: 18 }} />, label: `${villaDetails.bedrooms} Beds` });
        features.push({ icon: <Bathtub sx={{ fontSize: 18 }} />, label: `${villaDetails.bathrooms} Baths` });
        features.push({ icon: <SquareFoot sx={{ fontSize: 18 }} />, label: `${property.area} sqft` });
        break;
      case 'farmhouse':
        const farmhouseDetails = property.details as FarmhouseDetails;
        features.push({ icon: <Bed sx={{ fontSize: 18 }} />, label: `${farmhouseDetails.bedrooms} Beds` });
        features.push({ icon: <SquareFoot sx={{ fontSize: 18 }} />, label: `${(property.area / 43560).toFixed(1)} Acres` });
        break;
      case 'land':
        const landDetails = property.details as LandDetails;
        features.push({ icon: <SquareFoot sx={{ fontSize: 18 }} />, label: `${landDetails.plotSize} ${landDetails.plotUnit}` });
        break;
    }
    
    return features;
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
          position: 'relative',
          cursor: 'pointer',
        }}
      >
        {/* Image Section */}
        <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="div"
            sx={{
              height: 200,
              background: 'linear-gradient(135deg, rgba(176, 101, 0, 0.3) 0%, rgba(218, 165, 32, 0.3) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h6" color="text.secondary">
              Property Image
            </Typography>
          </CardMedia>

          {/* Badges */}
          <Box sx={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 1 }}>
            <Chip
              label={property.listingType === 'buy' ? 'For Sale' : 'For Rent'}
              size="small"
              sx={{
                backgroundColor: property.listingType === 'buy' ? 'primary.main' : 'secondary.main',
                color: 'white',
                fontWeight: 600,
              }}
            />
            {property.featured && (
              <Chip
                label="Featured"
                size="small"
                sx={{
                  backgroundColor: 'secondary.main',
                  color: 'white',
                  fontWeight: 600,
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
              backgroundColor: 'rgba(255,255,255,0.9)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,1)',
              },
            }}
          >
            {isFavorite ? (
              <Favorite sx={{ color: 'error.main' }} />
            ) : (
              <FavoriteBorder />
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
              backgroundColor: property.readyToMove ? 'success.main' : 'warning.main',
              color: 'white',
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
            }}
          >
            {property.readyToMove ? (
              <CheckCircle sx={{ fontSize: 16 }} />
            ) : (
              <Schedule sx={{ fontSize: 16 }} />
            )}
            <Typography variant="caption" fontWeight={600}>
              {property.readyToMove ? 'Ready to Move' : 'Under Construction'}
            </Typography>
          </Box>
        </Box>

        {/* Content Section */}
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Property Type */}
          <Chip
            label={getPropertyTypeLabel()}
            size="small"
            variant="outlined"
            sx={{ alignSelf: 'flex-start', mb: 1 }}
          />

          {/* Title */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {property.title}
          </Typography>

          {/* Location */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
            <LocationOn sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {property.location}, {property.city}
            </Typography>
          </Box>

          {/* Features */}
          <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            {getPropertyFeatures().map((feature, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Box sx={{ color: 'primary.main' }}>{feature.icon}</Box>
                <Typography variant="body2" color="text.secondary">
                  {feature.label}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Price & Actions */}
          <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: 'primary.main',
              }}
            >
              {formatPrice(property.price, property.priceUnit)}
            </Typography>
            <Button variant="contained" size="small">
              View Details
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
