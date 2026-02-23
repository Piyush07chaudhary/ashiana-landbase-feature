'use client';

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert,
  CircularProgress,
  InputAdornment,
} from '@mui/material';
import {
  Person,
  Phone,
  Email,
  LocationOn,
  Home,
  Send,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { PropertyType, RequestType } from '@/types/property';
import { indianCities } from '@/data/mockData';

interface FormData {
  name: string;
  phone: string;
  email: string;
  preferredLocation: string;
  preferredPropertyType: PropertyType;
  requestType: RequestType;
  message: string;
}

const initialFormData: FormData = {
  name: '',
  phone: '',
  email: '',
  preferredLocation: '',
  preferredPropertyType: 'flat',
  requestType: 'buy',
  message: '',
};

const propertyTypes: { value: PropertyType; label: string }[] = [
  { value: 'flat', label: 'Flat / Apartment' },
  { value: 'house', label: 'Independent House' },
  { value: 'villa', label: 'Villa' },
  { value: 'farmhouse', label: 'Farmhouse' },
  { value: 'land', label: 'Land / Plot' },
];


export default function RequestForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({ open: false, message: '', severity: 'success' });

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.preferredLocation) {
      newErrors.preferredLocation = 'Please select a location';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    setSnackbar({
      open: true,
      message: 'Your request has been submitted successfully! Our team will contact you soon.',
      severity: 'success',
    });
    setFormData(initialFormData);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleRequestTypeChange = (_: React.MouseEvent<HTMLElement>, newType: RequestType | null) => {
    if (newType !== null) {
      setFormData((prev) => ({ ...prev, requestType: newType }));
    }
  };

  return (
    <Paper
      component={motion.div}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: 3,
        background: 'linear-gradient(135deg, rgba(176, 101, 0, 0.05) 0%, rgba(218, 165, 32, 0.05) 100%)',
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: 1,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        Get in Touch
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 4, textAlign: 'center' }}
      >
        Fill the form below and our experts will help you find your dream property
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        {/* Request Type Toggle */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
          <ToggleButtonGroup
            value={formData.requestType}
            exclusive
            onChange={handleRequestTypeChange}
            sx={{
              '& .MuiToggleButton-root': {
                textTransform: 'none',
                fontWeight: 600,
                px: 4,
                py: 1.5,
              },
              '& .Mui-selected': {
                backgroundColor: 'primary.main !important',
                color: 'primary.contrastText !important',
              },
            }}
          >
            <ToggleButton value="buy">I Want to Buy</ToggleButton>
            <ToggleButton value="sell">I Want to Sell</ToggleButton>
            <ToggleButton value="rent">I Want to Rent</ToggleButton>
            <ToggleButton value="collaborate">I Want to Collaborate</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {/* Name */}
          <TextField
            label="Full Name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person color="primary" />
                </InputAdornment>
              ),
            }}
            fullWidth
          />

          {/* Phone */}
          <TextField
            label="Phone Number"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
            error={!!errors.phone}
            helperText={errors.phone}
            placeholder="98XXXXXXXX"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Phone color="primary" />
                  <Typography variant="body2" sx={{ ml: 0.5 }}>+91</Typography>
                </InputAdornment>
              ),
            }}
            fullWidth
          />

          {/* Email */}
          <TextField
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email color="primary" />
                </InputAdornment>
              ),
            }}
            fullWidth
          />

          {/* Preferred Location */}
          <FormControl fullWidth error={!!errors.preferredLocation}>
            <InputLabel>{['sell', 'collaborate'].includes(formData.requestType) ? 'Location' : 'Preferred Location'}</InputLabel>
            <Select
              value={formData.preferredLocation}
              label={['sell', 'collaborate'].includes(formData.requestType) ? 'Location' : 'Preferred Location'}
              onChange={(e) => handleChange('preferredLocation', e.target.value)}
              startAdornment={
                <InputAdornment position="start">
                  <LocationOn color="primary" />
                </InputAdornment>
              }
            >
              {indianCities.map((city) => (
                <MenuItem key={city} value={city}>
                  {city}
                </MenuItem>
              ))}
            </Select>
            {errors.preferredLocation && (
              <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                {errors.preferredLocation}
              </Typography>
            )}
          </FormControl>

          {/* Property Type */}
          <FormControl fullWidth sx={{ gridColumn: { xs: '1', md: 'span 2' } }}>
            <InputLabel>Preferred Property Type</InputLabel>
            <Select
              value={formData.preferredPropertyType}
              label="Preferred Property Type"
              onChange={(e) => handleChange('preferredPropertyType', e.target.value)}
              startAdornment={
                <InputAdornment position="start">
                  <Home color="primary" />
                </InputAdornment>
              }
            >
              {propertyTypes.map((type) => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Message */}
          <TextField
            label="Additional Message (Optional)"
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
            multiline
            rows={3}
            placeholder="Tell us more about your requirements..."
            sx={{ gridColumn: { xs: '1', md: 'span 2' } }}
            fullWidth
          />
        </Box>

        {/* Submit Button */}
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Send />}
              sx={{
                px: 6,
                py: 1.5,
                fontSize: '1.1rem',
                background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #8A4F00 0%, #B8860B 100%)',
                },
              }}
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </Button>
          </motion.div>
        </Box>
      </Box>

      {/* Success/Error Snackbar */}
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
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
}
