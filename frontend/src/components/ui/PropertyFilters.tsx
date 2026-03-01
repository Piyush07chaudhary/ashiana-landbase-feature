'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormControlLabel,
  Checkbox,
  ToggleButton,
  ToggleButtonGroup,
  InputAdornment,
  Autocomplete,
  Divider,
} from '@mui/material';
import {
  ExpandMore,
  FilterList,
  Clear,
  Search,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { PropertyFilters, PropertyType, ListingType } from '@/types/property';
import { indianCities } from '@/data/mockData';

interface PropertyFiltersProps {
  filters: PropertyFilters;
  onFilterChange: (filters: PropertyFilters) => void;
  onReset: () => void;
}



const bhkOptions = ['1rk', '1bhk', '2bhk', '3bhk', '4bhk', '5bhk'];
const landTypes = ['residential', 'commercial', 'agricultural', 'industrial'];
const storeysOptions = [1, 2, 3, 4, 5];

// Property type structure for nested filters
const propertyTypeStructure = [
  {
    category: 'Residential',
    types: [
      { type: 'flat', label: 'Flat', subtypes: ['1RK', '1BHK', '2BHK', '3BHK', '4BHK', '5BHK'] },
      { type: 'house', label: 'House', subtypes: ['Storeys'] },
      { type: 'villa', label: 'Villa' },
      { type: 'farmhouse', label: 'Farmhouse' },
      { type: 'floors', label: 'Floors' },
    ],
  },
  {
    category: 'Commercial',
    types: [
      { type: 'retail', label: 'Retail' },
      { type: 'shops', label: 'Shops' },
      { type: 'office', label: 'Office Space' },
      { type: 'studio', label: 'Studio Apartment' },
      { type: 'showroom', label: 'Showroom' },
    ],
  },
  {
    category: 'Industrial',
    types: [
      { type: 'warehouse', label: 'Warehouse' },
      { type: 'factory', label: 'Factory' },
      { type: 'industrialplot', label: 'Industrial Plot' },
    ],
  },
];

// Helper to cast typeObj.type to PropertyType
const asPropertyType = (type: string) => type as PropertyType;

export default function PropertyFiltersComponent({ filters, onFilterChange, onReset }: PropertyFiltersProps) {
  const [expandedPanels, setExpandedPanels] = useState<Set<string>>(new Set(['panel1']));
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleAccordionChange = (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedPanels((prev) => {
      const next = new Set(prev);
      if (isExpanded) {
        next.add(panel);
      } else {
        next.delete(panel);
      }
      return next;
    });
  };

  // Determine area config based on selected property category
  const areaConfig = useMemo(() => {
    if (selectedCategory === 'Commercial') {
      return { min: 100, max: 100000, step: 500, unit: 'sqft', label: 'Area (sq.ft)' };
    }
    // Check if any land-type property is selected
    const landTypes = ['land'];
    const industrialTypes = ['warehouse', 'factory', 'industrialplot'];
    const hasLand = filters.propertyType?.some((t) => landTypes.includes(t));
    const hasIndustrial = selectedCategory === 'Industrial' || filters.propertyType?.some((t) => industrialTypes.includes(t));
    if (hasLand || hasIndustrial) {
      return { min: 50, max: 10000, step: 50, unit: 'sq.yd', label: 'Area (sq. yards)' };
    }
    // Default: Residential
    return { min: 500, max: 15000, step: 100, unit: 'sqft', label: 'Area (sq.ft)' };
  }, [selectedCategory, filters.propertyType]);

  // Reset all type-specific filters when category changes
  const [prevCategory, setPrevCategory] = useState<string | null>(null);
  useEffect(() => {
    if (selectedCategory !== prevCategory) {
      setPrevCategory(selectedCategory);
      if (prevCategory !== null) {
        // Clear all type-specific filters when switching category
        onFilterChange({
          ...filters,
          propertyType: undefined,
          bhkType: undefined,
          storeys: undefined,
          hasSwimmingPool: undefined,
          hasOrchard: undefined,
          hasPond: undefined,
          landType: undefined,
          plotSize: undefined,
          area: undefined,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  const handleListingTypeChange = (_: React.MouseEvent<HTMLElement>, newType: ListingType | null) => {
    if (newType !== null) {
      onFilterChange({ ...filters, listingType: newType });
    }
  };

  const handlePropertyTypeChange = (type: PropertyType) => {
    const currentTypes = filters.propertyType || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t) => t !== type)
      : [...currentTypes, type];
    onFilterChange({ ...filters, propertyType: newTypes });
  };

  const handleBhkChange = (bhk: string) => {
    const currentBhks = filters.bhkType || [];
    const newBhks = currentBhks.includes(bhk)
      ? currentBhks.filter((b) => b !== bhk)
      : [...currentBhks, bhk];
    onFilterChange({ ...filters, bhkType: newBhks });
  };

  const formatBudget = (value: number): string => {
    if (value >= 10000000) {
      return `${(value / 10000000).toFixed(1)} Cr`;
    } else if (value >= 100000) {
      return `${(value / 100000).toFixed(0)} L`;
    }
    return `${value / 1000}K`;
  };

  const getActiveFiltersCount = (): number => {
    let count = 0;
    if (filters.category) count++;
    if (filters.listingType) count++;
    if (filters.propertyType?.length) count++;
    if (filters.budget) count++;
    if (filters.area) count++;
    if (filters.readyToMove !== undefined) count++;
    if (filters.location) count++;
    if (filters.bhkType?.length) count++;
    if (filters.storeys) count++;
    if (filters.hasSwimmingPool) count++;
    if (filters.hasOrchard || filters.hasPond) count++;
    if (filters.landType) count++;
    return count;
  };


  return (
    <Paper
      component={motion.div}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      sx={{ p: 2, borderRadius: 2 }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterList color="primary" />
          <Typography variant="h6" fontWeight={600}>
            Filters
          </Typography>
          {getActiveFiltersCount() > 0 && (
            <Chip
              label={getActiveFiltersCount()}
              size="small"
              color="primary"
              sx={{ ml: 1 }}
            />
          )}
        </Box>
        <Button
          size="small"
          startIcon={<Clear />}
          onClick={() => {
            setSelectedCategory(null);
            onReset();
          }}
          sx={{ color: 'text.secondary' }}
        >
          Clear All
        </Button>
      </Box>

      {/* Listing Type Toggle */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Looking To
        </Typography>
        <ToggleButtonGroup
          value={filters.listingType || null}
          exclusive
          onChange={handleListingTypeChange}
          sx={{
            gap: 0.2,
            '& .MuiToggleButton-root': {
              textTransform: 'none',
              fontWeight: 600,
              px: 2,
              py: 0.6,
              borderRadius: 2,
              background: 'background.paper',
              color: 'primary.main',
              transition: 'background 0.3s',
              fontSize: '0.92rem',
              boxShadow: 1,
              letterSpacing: 0.2,
              minWidth: 80,
              maxWidth: 150,
              '&:hover': {
                background: 'linear-gradient(135deg, #fffbe6 0%, #fff8dc 100%)',
                color: 'primary.main',
                boxShadow: 3,
              },
            },
            '& .Mui-selected': {
              background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%) !important',
              color: 'white !important',
              boxShadow: 4,
              border: '2px solid',
              borderColor: 'secondary.main',
            },
          }}
        >
          <ToggleButton value="buy">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
              <span role="img" aria-label="Buy" style={{ fontSize: '1em' }}>🏠</span>
              <span>Buy</span>
            </Box>
          </ToggleButton>
          <ToggleButton value="rent">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
              <span role="img" aria-label="Rent" style={{ fontSize: '1em' }}>🔑</span>
              <span>Rent</span>
            </Box>
          </ToggleButton>
          <ToggleButton value="collaborate">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
              <span role="img" aria-label="Collaborate" style={{ fontSize: '1em' }}>🤝</span>
              <span>Collaborate</span>
            </Box>
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Location Search */}
      <Box sx={{ mb: 3 }}>
        <Autocomplete
          options={indianCities}
          value={filters.location || null}
          onChange={(_, value) => onFilterChange({ ...filters, location: value || undefined })}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Location"
              placeholder="Search city..."
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <>
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                    {params.InputProps.startAdornment}
                  </>
                ),
              }}
            />
          )}
        />
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Property Type Accordion */}
      <Accordion
        expanded={expandedPanels.has('panel1')}
        onChange={handleAccordionChange('panel1')}
        elevation={0}
        sx={{ '&:before': { display: 'none' } }}
      >
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography fontWeight={500}>Property Type</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {/* Step 1: Select main category */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {propertyTypeStructure.map((category) => (
              <Button
                key={category.category}
                variant={selectedCategory === category.category ? 'contained' : 'outlined'}
                color="primary"
                size="small"
                onClick={() => {
                  const newCategory = selectedCategory === category.category ? null : category.category;
                  setSelectedCategory(newCategory);
                  onFilterChange({ ...filters, category: newCategory || undefined });
                }}
                sx={{ borderRadius: 2, fontWeight: 600, textTransform: 'none' }}
              >
                {category.category}
              </Button>
            ))}
          </Box>
          {/* Step 2: Show types for selected category */}
          {selectedCategory && (
            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                {selectedCategory} Types
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {propertyTypeStructure
                  .find((cat) => cat.category === selectedCategory)
                  ?.types.map((typeObj) => (
                    <Chip
                      key={typeObj.type}
                      label={typeObj.label}
                      onClick={() => handlePropertyTypeChange(asPropertyType(typeObj.type))}
                      variant={filters.propertyType?.includes(asPropertyType(typeObj.type)) ? 'filled' : 'outlined'}
                      color={filters.propertyType?.includes(asPropertyType(typeObj.type)) ? 'primary' : 'default'}
                      sx={{ cursor: 'pointer' }}
                    />
                  ))}
              </Box>

              {/* Inline Type-Specific Filters */}
              {/* Flat: BHK chips */}
              {filters.propertyType?.includes('flat' as PropertyType) && (
                <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(18,112,182,0.04)', border: '1px solid rgba(18,112,182,0.1)' }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                    BHK Type
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {bhkOptions.map((bhk) => (
                      <Chip
                        key={bhk}
                        label={bhk.toUpperCase()}
                        onClick={() => handleBhkChange(bhk)}
                        variant={filters.bhkType?.includes(bhk) ? 'filled' : 'outlined'}
                        color={filters.bhkType?.includes(bhk) ? 'primary' : 'default'}
                        size="small"
                        sx={{ cursor: 'pointer' }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {/* House: Storeys */}
              {filters.propertyType?.includes('house' as PropertyType) && (
                <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(18,112,182,0.04)', border: '1px solid rgba(18,112,182,0.1)' }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                    Number of Storeys
                  </Typography>
                  <FormControl fullWidth size="small">
                    <InputLabel>Storeys</InputLabel>
                    <Select
                      value={filters.storeys || ''}
                      label="Storeys"
                      onChange={(e) => onFilterChange({ ...filters, storeys: e.target.value as number })}
                    >
                      <MenuItem value="">Any</MenuItem>
                      {storeysOptions.map((s) => (
                        <MenuItem key={s} value={s}>{s} Storey{s > 1 ? 's' : ''}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
              )}

              {/* Villa: Swimming Pool */}
              {filters.propertyType?.includes('villa' as PropertyType) && (
                <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(18,112,182,0.04)', border: '1px solid rgba(18,112,182,0.1)' }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
                    Villa Amenities
                  </Typography>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={filters.hasSwimmingPool || false}
                        onChange={(e) => onFilterChange({ ...filters, hasSwimmingPool: e.target.checked })}
                      />
                    }
                    label="Swimming Pool"
                  />
                </Box>
              )}

              {/* Farmhouse: Features */}
              {filters.propertyType?.includes('farmhouse' as PropertyType) && (
                <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(18,112,182,0.04)', border: '1px solid rgba(18,112,182,0.1)' }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
                    Farmhouse Features
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={filters.hasOrchard || false}
                          onChange={(e) => onFilterChange({ ...filters, hasOrchard: e.target.checked })}
                        />
                      }
                      label="Has Orchard"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={filters.hasPond || false}
                          onChange={(e) => onFilterChange({ ...filters, hasPond: e.target.checked })}
                        />
                      }
                      label="Has Pond"
                    />
                  </Box>
                </Box>
              )}

              {/* Land: Type + Plot Size */}
              {filters.propertyType?.includes('land' as PropertyType) && (
                <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, backgroundColor: 'rgba(18,112,182,0.04)', border: '1px solid rgba(18,112,182,0.1)' }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                    Land Details
                  </Typography>
                  <FormControl fullWidth size="small">
                    <InputLabel>Land Type</InputLabel>
                    <Select
                      value={filters.landType || ''}
                      label="Land Type"
                      onChange={(e) => onFilterChange({ ...filters, landType: e.target.value })}
                    >
                      <MenuItem value="">Any</MenuItem>
                      {landTypes.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Plot Size (sq.ft)
                    </Typography>
                    <Slider
                      value={[filters.plotSize?.min || 500, filters.plotSize?.max || 50000]}
                      onChange={(_, value) => {
                        const [min, max] = value as number[];
                        onFilterChange({ ...filters, plotSize: { min, max } });
                      }}
                      min={500}
                      max={50000}
                      step={500}
                      valueLabelDisplay="auto"
                    />
                  </Box>
                </Box>
              )}
            </Box>
          )}
        </AccordionDetails>
      </Accordion>

      {/* Budget Accordion */}
      <Accordion
        expanded={expandedPanels.has('panel2')}
        onChange={handleAccordionChange('panel2')}
        elevation={0}
        sx={{ '&:before': { display: 'none' } }}
      >
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography fontWeight={500}>Budget</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ px: 1 }}>
            <Slider
              value={[filters.budget?.min || 500000, filters.budget?.max || 100000000]}
              onChange={(_, value) => {
                const [min, max] = value as number[];
                onFilterChange({ ...filters, budget: { min, max } });
              }}
              min={500000}
              max={100000000}
              step={500000}
              valueLabelDisplay="auto"
              valueLabelFormat={formatBudget}
              sx={{
                '& .MuiSlider-thumb': {
                  backgroundColor: 'primary.main',
                },
                '& .MuiSlider-track': {
                  backgroundColor: 'primary.main',
                },
              }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" color="text.secondary">
                ₹5 Lakh
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ₹10 Cr
              </Typography>
            </Box>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Area Accordion - Dynamic based on property category */}
      <Accordion
        expanded={expandedPanels.has('panel3')}
        onChange={handleAccordionChange('panel3')}
        elevation={0}
        sx={{ '&:before': { display: 'none' } }}
      >
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography fontWeight={500}>{areaConfig.label}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ px: 1 }}>
            <Slider
              value={[filters.area?.min || areaConfig.min, filters.area?.max || areaConfig.max]}
              onChange={(_, value) => {
                const [min, max] = value as number[];
                onFilterChange({ ...filters, area: { min, max } });
              }}
              min={areaConfig.min}
              max={areaConfig.max}
              step={areaConfig.step}
              valueLabelDisplay="auto"
              valueLabelFormat={(v) => `${v.toLocaleString('en-IN')} ${areaConfig.unit}`}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" color="text.secondary">
                {areaConfig.min.toLocaleString('en-IN')} {areaConfig.unit}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {areaConfig.max.toLocaleString('en-IN')} {areaConfig.unit}
              </Typography>
            </Box>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Ready to Move Filter */}
      <Box sx={{ mt: 2 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={filters.readyToMove || false}
              onChange={(e) => onFilterChange({ ...filters, readyToMove: e.target.checked || undefined })}
            />
          }
          label="Ready to Move Only"
        />
      </Box>
    </Paper>
  );
}
