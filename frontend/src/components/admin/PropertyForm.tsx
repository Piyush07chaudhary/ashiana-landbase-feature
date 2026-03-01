'use client';

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Switch,
  FormControlLabel,
  Snackbar,
  Alert,
  CircularProgress,
  InputAdornment,
  Grid,
  Autocomplete,
} from '@mui/material';
import {
  Add,
  Save,
  AttachMoney,
  SquareFoot,
  LocationOn,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Property, PropertyType, ListingType } from '@/types/property';
import { indianCities, amenitiesList } from '@/data/mockData';

interface PropertyFormProps {
  onSubmit: (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Property;
}

export default function PropertyForm({ onSubmit, initialData }: PropertyFormProps) {
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({ open: false, message: '', severity: 'success' });

  // Basic fields
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [propertyType, setPropertyType] = useState<PropertyType>(initialData?.propertyType || 'flat');
  const [listingType, setListingType] = useState<ListingType>(initialData?.listingType || 'buy');
  const [price, setPrice] = useState(initialData?.price || 0);
  const [priceUnit, setPriceUnit] = useState<'total' | 'per-month' | 'per-sqft'>(initialData?.priceUnit || 'total');
  const [area, setArea] = useState(initialData?.area || 0);
  const [location, setLocation] = useState(initialData?.location || '');
  const [city, setCity] = useState(initialData?.city || '');
  const [state, setState] = useState(initialData?.state || '');
  const [pincode, setPincode] = useState(initialData?.pincode || '');
  const [readyToMove, setReadyToMove] = useState<boolean>(initialData?.readyToMove ?? true);
  const [possessionDate, setPossessionDate] = useState(initialData?.possessionDate || '');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(initialData?.amenities || []);
  const [featured, setFeatured] = useState(initialData?.featured || false);

  // Flat-specific
  const [bhkType, setBhkType] = useState('2bhk');
  const [floor, setFloor] = useState(1);
  const [totalFloors, setTotalFloors] = useState(10);
  const [furnishing, setFurnishing] = useState<'unfurnished' | 'semi-furnished' | 'fully-furnished'>('semi-furnished');

  // House/Villa/Farmhouse
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [parking, setParking] = useState(1);
  const [storeys, setStoreys] = useState(2);
  const [gardenArea, setGardenArea] = useState(500);
  const [swimmingPool, setSwimmingPool] = useState(false);

  // Farmhouse
  const [farmArea, setFarmArea] = useState(43560);
  const [hasOrchard, setHasOrchard] = useState(false);
  const [hasPond, setHasPond] = useState(false);
  const [hasStables, setHasStables] = useState(false);

  // Land
  const [plotSize, setPlotSize] = useState(2000);
  const [plotUnit, setPlotUnit] = useState<'sqft' | 'sqm' | 'acre' | 'hectare'>('sqft');
  const [landType, setLandType] = useState<'residential' | 'commercial' | 'agricultural' | 'industrial'>('residential');
  const [isFenced, setIsFenced] = useState(false);

  const getPropertyDetails = () => {
    switch (propertyType) {
      case 'flat':
        return { bhkType, floor, totalFloors, furnishing };
      case 'house':
        return { storeys, bedrooms, bathrooms, parking };
      case 'villa':
        return { bedrooms, bathrooms, gardenArea, swimmingPool, parking };
      case 'farmhouse':
        return { bedrooms, farmArea, hasOrchard, hasPond, hasStables };
      case 'land':
        return { plotSize, plotUnit, landType, isFenced };
      default:
        return {};
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const propertyData = {
      title,
      description,
      propertyType,
      listingType,
      price,
      priceUnit,
      area,
      areaUnit: 'sqft' as const,
      location,
      city,
      state,
      pincode,
      readyToMove,
      possessionDate: readyToMove ? undefined : possessionDate,
      amenities: selectedAmenities,
      images: ['/placeholder-property.jpg'],
      details: getPropertyDetails(),
      featured,
    };

    onSubmit(propertyData as Omit<Property, 'id' | 'createdAt' | 'updatedAt'>);

    setLoading(false);
    setSnackbar({
      open: true,
      message: 'Property added successfully!',
      severity: 'success',
    });
  };

  return (
    <Paper
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      sx={{ p: 4, borderRadius: 3 }}
    >
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {initialData ? 'Edit Property' : 'Add New Property'}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Fill in the details to list a new property
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Basic Information */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Basic Information
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Listing Type</InputLabel>
              <Select
                value={listingType}
                label="Listing Type"
                onChange={(e) => setListingType(e.target.value as ListingType)}
              >
                <MenuItem value="buy">For Sale</MenuItem>
                <MenuItem value="rent">For Rent</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Property Type</InputLabel>
              <Select
                value={propertyType}
                label="Property Type"
                onChange={(e) => setPropertyType(e.target.value as PropertyType)}
              >
                <MenuItem value="flat">Flat / Apartment</MenuItem>
                <MenuItem value="house">Independent House</MenuItem>
                <MenuItem value="villa">Villa</MenuItem>
                <MenuItem value="farmhouse">Farmhouse</MenuItem>
                <MenuItem value="land">Land / Plot</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={12}>
            <TextField
              label="Property Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              required
              placeholder="e.g., Luxurious 3BHK Apartment in Gurgaon"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              multiline
              rows={4}
              required
              placeholder="Describe the property features, location benefits, etc."
            />
          </Grid>

          {/* Pricing */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 2 }}>
              Pricing & Area
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              label="Price"
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              fullWidth
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AttachMoney />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <FormControl fullWidth>
              <InputLabel>Price Unit</InputLabel>
              <Select
                value={priceUnit}
                label="Price Unit"
                onChange={(e) => setPriceUnit(e.target.value as typeof priceUnit)}
              >
                <MenuItem value="total">Total Price</MenuItem>
                <MenuItem value="per-month">Per Month</MenuItem>
                <MenuItem value="per-sqft">Per Sq.Ft</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              label="Area (sq.ft)"
              type="number"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              fullWidth
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SquareFoot />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {/* Location */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 2 }}>
              Location
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Locality / Area"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              fullWidth
              required
              placeholder="e.g., Sector 56"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOn />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Autocomplete
              options={indianCities}
              value={city}
              onChange={(_, value) => setCity(value || '')}
              renderInput={(params) => (
                <TextField {...params} label="City" required />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="State"
              value={state}
              onChange={(e) => setState(e.target.value)}
              fullWidth
              required
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              fullWidth
              required
            />
          </Grid>

          {/* Property-specific fields */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 2 }}>
              Property Details
            </Typography>
          </Grid>

          {/* Flat-specific fields */}
          {propertyType === 'flat' && (
            <>
              <Grid size={{ xs: 12, md: 3 }}>
                <FormControl fullWidth>
                  <InputLabel>BHK Type</InputLabel>
                  <Select value={bhkType} label="BHK Type" onChange={(e) => setBhkType(e.target.value)}>
                    <MenuItem value="1rk">1 RK</MenuItem>
                    <MenuItem value="1bhk">1 BHK</MenuItem>
                    <MenuItem value="2bhk">2 BHK</MenuItem>
                    <MenuItem value="3bhk">3 BHK</MenuItem>
                    <MenuItem value="4bhk">4 BHK</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Floor Number"
                  type="number"
                  value={floor}
                  onChange={(e) => setFloor(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Total Floors"
                  type="number"
                  value={totalFloors}
                  onChange={(e) => setTotalFloors(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <FormControl fullWidth>
                  <InputLabel>Furnishing</InputLabel>
                  <Select value={furnishing} label="Furnishing" onChange={(e) => setFurnishing(e.target.value as typeof furnishing)}>
                    <MenuItem value="unfurnished">Unfurnished</MenuItem>
                    <MenuItem value="semi-furnished">Semi-Furnished</MenuItem>
                    <MenuItem value="fully-furnished">Fully Furnished</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </>
          )}

          {/* House-specific fields */}
          {propertyType === 'house' && (
            <>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Number of Storeys"
                  type="number"
                  value={storeys}
                  onChange={(e) => setStoreys(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Bedrooms"
                  type="number"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Bathrooms"
                  type="number"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Parking Spaces"
                  type="number"
                  value={parking}
                  onChange={(e) => setParking(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
            </>
          )}

          {/* Villa-specific fields */}
          {propertyType === 'villa' && (
            <>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Bedrooms"
                  type="number"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Bathrooms"
                  type="number"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Garden Area (sq.ft)"
                  type="number"
                  value={gardenArea}
                  onChange={(e) => setGardenArea(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Parking Spaces"
                  type="number"
                  value={parking}
                  onChange={(e) => setParking(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={swimmingPool}
                      onChange={(e) => setSwimmingPool(e.target.checked)}
                    />
                  }
                  label="Swimming Pool"
                />
              </Grid>
            </>
          )}

          {/* Farmhouse-specific fields */}
          {propertyType === 'farmhouse' && (
            <>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Bedrooms"
                  type="number"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Farm Area (sq.ft)"
                  type="number"
                  value={farmArea}
                  onChange={(e) => setFarmArea(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 2 }}>
                <FormControlLabel
                  control={<Switch checked={hasOrchard} onChange={(e) => setHasOrchard(e.target.checked)} />}
                  label="Has Orchard"
                />
              </Grid>
              <Grid size={{ xs: 12, md: 2 }}>
                <FormControlLabel
                  control={<Switch checked={hasPond} onChange={(e) => setHasPond(e.target.checked)} />}
                  label="Has Pond"
                />
              </Grid>
              <Grid size={{ xs: 12, md: 2 }}>
                <FormControlLabel
                  control={<Switch checked={hasStables} onChange={(e) => setHasStables(e.target.checked)} />}
                  label="Has Stables"
                />
              </Grid>
            </>
          )}

          {/* Land-specific fields */}
          {propertyType === 'land' && (
            <>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Plot Size"
                  type="number"
                  value={plotSize}
                  onChange={(e) => setPlotSize(Number(e.target.value))}
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <FormControl fullWidth>
                  <InputLabel>Size Unit</InputLabel>
                  <Select value={plotUnit} label="Size Unit" onChange={(e) => setPlotUnit(e.target.value as typeof plotUnit)}>
                    <MenuItem value="sqft">Sq.Ft</MenuItem>
                    <MenuItem value="sqm">Sq.M</MenuItem>
                    <MenuItem value="acre">Acre</MenuItem>
                    <MenuItem value="hectare">Hectare</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <FormControl fullWidth>
                  <InputLabel>Land Type</InputLabel>
                  <Select value={landType} label="Land Type" onChange={(e) => setLandType(e.target.value as typeof landType)}>
                    <MenuItem value="residential">Residential</MenuItem>
                    <MenuItem value="commercial">Commercial</MenuItem>
                    <MenuItem value="agricultural">Agricultural</MenuItem>
                    <MenuItem value="industrial">Industrial</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <FormControlLabel
                  control={<Switch checked={isFenced} onChange={(e) => setIsFenced(e.target.checked)} />}
                  label="Is Fenced"
                />
              </Grid>
            </>
          )}

          {/* Amenities */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 2 }}>
              Amenities
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {amenitiesList.map((amenity) => (
                <Chip
                  key={amenity}
                  label={amenity}
                  onClick={() => {
                    setSelectedAmenities((prev) =>
                      prev.includes(amenity)
                        ? prev.filter((a) => a !== amenity)
                        : [...prev, amenity]
                    );
                  }}
                  variant={selectedAmenities.includes(amenity) ? 'filled' : 'outlined'}
                  color={selectedAmenities.includes(amenity) ? 'primary' : 'default'}
                  sx={{ cursor: 'pointer' }}
                />
              ))}
            </Box>
          </Grid>

          {/* Availability */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 2 }}>
              Availability
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={readyToMove}
                  onChange={(e) => setReadyToMove(e.target.checked)}
                />
              }
              label="Ready to Move"
            />
          </Grid>
          {!readyToMove && (
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                label="Expected Possession Date"
                type="date"
                value={possessionDate}
                onChange={(e) => setPossessionDate(e.target.value)}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          )}
          <Grid size={{ xs: 12, md: 4 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
              }
              label="Mark as Featured"
            />
          </Grid>

          {/* Submit Button */}
          <Grid size={12}>
            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Save />}
                  sx={{
                    px: 4,
                    background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                  }}
                >
                  {loading ? 'Saving...' : initialData ? 'Update Property' : 'Add Property'}
                </Button>
              </motion.div>
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
}
