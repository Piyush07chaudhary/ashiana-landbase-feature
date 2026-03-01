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
  Snackbar,
  Alert,
  CircularProgress,
  InputAdornment,
  Grid,
  Autocomplete,
  IconButton,
} from '@mui/material';
import {
  Save,
  Add,
  Close,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { UpcomingProject } from '@/types/property';
import { indianCities, amenitiesList } from '@/data/mockData';

type ProjectType = 'apartment-complex' | 'duplex-society' | 'township' | 'commercial-complex' | 'villa-community';

interface ProjectFormProps {
  onSubmit: (project: Omit<UpcomingProject, 'id' | 'createdAt'>) => void;
  initialData?: UpcomingProject;
}

export default function ProjectForm({ onSubmit, initialData }: ProjectFormProps) {
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({ open: false, message: '', severity: 'success' });

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [projectType, setProjectType] = useState<ProjectType>(initialData?.projectType || 'apartment-complex');
  const [developer, setDeveloper] = useState(initialData?.developer || 'Ashiana Landbase');
  const [location, setLocation] = useState(initialData?.location || '');
  const [city, setCity] = useState(initialData?.city || '');
  const [expectedCompletion, setExpectedCompletion] = useState(initialData?.expectedCompletion || '');
  const [priceRangeMin, setPriceRangeMin] = useState(initialData?.priceRange?.min || 5000000);
  const [priceRangeMax, setPriceRangeMax] = useState(initialData?.priceRange?.max || 20000000);
  const [totalUnits, setTotalUnits] = useState(initialData?.totalUnits || 100);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(initialData?.amenities || []);
  const [highlights, setHighlights] = useState<string[]>(initialData?.highlights || []);
  const [newHighlight, setNewHighlight] = useState('');

  const addHighlight = () => {
    if (newHighlight.trim() && !highlights.includes(newHighlight.trim())) {
      setHighlights([...highlights, newHighlight.trim()]);
      setNewHighlight('');
    }
  };

  const removeHighlight = (highlight: string) => {
    setHighlights(highlights.filter((h) => h !== highlight));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const projectData: Omit<UpcomingProject, 'id' | 'createdAt'> = {
      title,
      description,
      projectType,
      developer,
      location,
      city,
      expectedCompletion,
      priceRange: {
        min: priceRangeMin,
        max: priceRangeMax,
      },
      totalUnits,
      amenities: selectedAmenities,
      images: ['/placeholder-project.jpg'],
      highlights,
    };

    onSubmit(projectData);

    setLoading(false);
    setSnackbar({
      open: true,
      message: 'Project added successfully!',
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
        {initialData ? 'Edit Project' : 'Add Upcoming Project'}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Add details about upcoming construction projects
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Basic Information */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Project Information
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Project Type</InputLabel>
              <Select
                value={projectType}
                label="Project Type"
                onChange={(e) => setProjectType(e.target.value as ProjectType)}
              >
                <MenuItem value="apartment-complex">Apartment Complex</MenuItem>
                <MenuItem value="duplex-society">Duplex Society</MenuItem>
                <MenuItem value="township">Township</MenuItem>
                <MenuItem value="commercial-complex">Commercial Complex</MenuItem>
                <MenuItem value="villa-community">Villa Community</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Developer Name"
              value={developer}
              onChange={(e) => setDeveloper(e.target.value)}
              fullWidth
              required
            />
          </Grid>

          <Grid size={12}>
            <TextField
              label="Project Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              required
              placeholder="e.g., Ashiana Heights"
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
              placeholder="Describe the project features, vision, etc."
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
              placeholder="e.g., Sector 62"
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

          {/* Pricing & Details */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 2 }}>
              Project Details
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              label="Min Price (₹)"
              type="number"
              value={priceRangeMin}
              onChange={(e) => setPriceRangeMin(Number(e.target.value))}
              fullWidth
              required
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              label="Max Price (₹)"
              type="number"
              value={priceRangeMax}
              onChange={(e) => setPriceRangeMax(Number(e.target.value))}
              fullWidth
              required
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              label="Total Units"
              type="number"
              value={totalUnits}
              onChange={(e) => setTotalUnits(Number(e.target.value))}
              fullWidth
              required
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              label="Expected Completion"
              type="month"
              value={expectedCompletion}
              onChange={(e) => setExpectedCompletion(e.target.value)}
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          {/* Highlights */}
          <Grid size={12}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 2 }}>
              Project Highlights
            </Typography>
          </Grid>
          <Grid size={12}>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <TextField
                label="Add Highlight"
                value={newHighlight}
                onChange={(e) => setNewHighlight(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addHighlight())}
                placeholder="e.g., IGBC Gold Certified"
                fullWidth
              />
              <Button
                variant="outlined"
                onClick={addHighlight}
                startIcon={<Add />}
                sx={{ minWidth: 120 }}
              >
                Add
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {highlights.map((highlight) => (
                <Chip
                  key={highlight}
                  label={highlight}
                  onDelete={() => removeHighlight(highlight)}
                  deleteIcon={<Close />}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          </Grid>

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
                  {loading ? 'Saving...' : initialData ? 'Update Project' : 'Add Project'}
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
