'use client';

import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Drawer,
  IconButton,
  useMediaQuery,
  useTheme as useMuiTheme,
  Fab,
} from '@mui/material';
import {
  FilterList,
  Close,
  KeyboardArrowUp,
  Search,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/ui/PropertyCard';
import PropertyFiltersComponent from '@/components/ui/PropertyFilters';
import ProjectCard from '@/components/ui/ProjectCard';
import RequestForm from '@/components/ui/RequestForm';
import { mockProperties, mockUpcomingProjects } from '@/data/mockData';
import { PropertyFilters, Property, FlatDetails, HouseDetails, VillaDetails, FarmhouseDetails, LandDetails } from '@/types/property';

export default function Home() {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));

  // Handle scroll for back to top button
  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter properties
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Listing type filter
      if (filters.listingType && property.listingType !== filters.listingType) {
        return false;
      }

      // Property type filter
      if (filters.propertyType?.length && !filters.propertyType.includes(property.propertyType)) {
        return false;
      }

      // Budget filter
      if (filters.budget) {
        if (property.price < filters.budget.min || property.price > filters.budget.max) {
          return false;
        }
      }

      // Area filter
      if (filters.area) {
        if (property.area < filters.area.min || property.area > filters.area.max) {
          return false;
        }
      }

      // Ready to move filter
      if (filters.readyToMove !== undefined && filters.readyToMove && !property.readyToMove) {
        return false;
      }

      // Location filter
      if (filters.location && property.city !== filters.location) {
        return false;
      }

      // BHK type filter (for flats)
      if (filters.bhkType?.length && property.propertyType === 'flat') {
        const flatDetails = property.details as FlatDetails;
        if (!filters.bhkType.includes(flatDetails.bhkType)) {
          return false;
        }
      }

      // Storeys filter (for houses)
      if (filters.storeys && property.propertyType === 'house') {
        const houseDetails = property.details as HouseDetails;
        if (houseDetails.storeys !== filters.storeys) {
          return false;
        }
      }

      // Swimming pool filter (for villas)
      if (filters.hasSwimmingPool && property.propertyType === 'villa') {
        const villaDetails = property.details as VillaDetails;
        if (!villaDetails.swimmingPool) {
          return false;
        }
      }

      // Farmhouse filters
      if (property.propertyType === 'farmhouse') {
        const farmhouseDetails = property.details as FarmhouseDetails;
        if (filters.hasOrchard && !farmhouseDetails.hasOrchard) {
          return false;
        }
        if (filters.hasPond && !farmhouseDetails.hasPond) {
          return false;
        }
      }

      // Land filters
      if (property.propertyType === 'land') {
        const landDetails = property.details as LandDetails;
        if (filters.landType && landDetails.landType !== filters.landType) {
          return false;
        }
        if (filters.plotSize) {
          if (landDetails.plotSize < filters.plotSize.min || landDetails.plotSize > filters.plotSize.max) {
            return false;
          }
        }
      }

      return true;
    });
  }, [filters]);

  const handleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setFilters({});
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(176, 101, 0, 0.1) 0%, rgba(218, 165, 32, 0.1) 100%)',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 2,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Find Your Dream Property
              </Typography>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{ mb: 4, fontWeight: 400 }}
              >
                Discover premium residential and commercial properties across India
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<Search />}
                    onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
                    }}
                  >
                    Explore Properties
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      borderWidth: 2,
                    }}
                  >
                    Contact Us
                  </Button>
                </motion.div>
              </Box>
            </Box>
          </motion.div>
        </Container>

        {/* Decorative elements */}
        <Box
          sx={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(176, 101, 0, 0.1) 0%, rgba(218, 165, 32, 0.1) 100%)',
            filter: 'blur(60px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -50,
            left: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.1) 0%, rgba(176, 101, 0, 0.1) 100%)',
            filter: 'blur(40px)',
          }}
        />
      </Box>

      {/* Properties Section */}
      <Box id="properties" sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1,
                textAlign: 'center',
              }}
            >
              Featured Properties
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 4, textAlign: 'center' }}
            >
              Browse our curated selection of premium properties
            </Typography>
          </motion.div>

          <Grid container spacing={3}>
            {/* Filters Sidebar - Desktop */}
            {!isMobile && (
              <Grid size={{ xs: 12, md: 3 }}>
                <Box sx={{ position: 'sticky', top: 80 }}>
                  <PropertyFiltersComponent
                    filters={filters}
                    onFilterChange={setFilters}
                    onReset={resetFilters}
                  />
                </Box>
              </Grid>
            )}

            {/* Mobile Filter Button */}
            {isMobile && (
              <Grid size={12}>
                <Button
                  variant="outlined"
                  startIcon={<FilterList />}
                  onClick={() => setMobileFiltersOpen(true)}
                  fullWidth
                  sx={{ mb: 2 }}
                >
                  Filters {Object.keys(filters).length > 0 && `(${Object.keys(filters).length})`}
                </Button>
              </Grid>
            )}

            {/* Property Grid */}
            <Grid size={{ xs: 12, md: isMobile ? 12 : 9 }}>
              <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Showing {filteredProperties.length} of {mockProperties.length} properties
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <AnimatePresence mode="popLayout">
                  {filteredProperties.map((property) => (
                    <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={property.id}>
                      <PropertyCard
                        property={property}
                        onFavorite={handleFavorite}
                        isFavorite={favorites.includes(property.id)}
                      />
                    </Grid>
                  ))}
                </AnimatePresence>
              </Grid>

              {filteredProperties.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" color="text.secondary">
                    No properties found matching your criteria
                  </Typography>
                  <Button onClick={resetFilters} sx={{ mt: 2 }}>
                    Clear Filters
                  </Button>
                </Box>
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Upcoming Projects Section */}
      <Box
        id="projects"
        sx={{
          py: { xs: 6, md: 10 },
          backgroundColor: 'background.paper',
        }}
      >
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1,
                textAlign: 'center',
              }}
            >
              Upcoming Projects
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 4, textAlign: 'center' }}
            >
              Invest in tomorrow&apos;s landmarks today
            </Typography>
          </motion.div>

          <Grid container spacing={3}>
            {mockUpcomingProjects.map((project) => (
              <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={project.id}>
                <ProjectCard project={project} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Contact Form Section */}
      <Box id="contact" sx={{ py: { xs: 6, md: 10 } }}>
        <Container maxWidth="md">
          <RequestForm />
        </Container>
      </Box>

      <Footer />

      {/* Mobile Filters Drawer */}
      <Drawer
        anchor="bottom"
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            maxHeight: '90vh',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" fontWeight={600}>
              Filters
            </Typography>
            <IconButton onClick={() => setMobileFiltersOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <PropertyFiltersComponent
            filters={filters}
            onFilterChange={setFilters}
            onReset={resetFilters}
          />
          <Button
            variant="contained"
            fullWidth
            onClick={() => setMobileFiltersOpen(false)}
            sx={{ mt: 2 }}
          >
            Apply Filters
          </Button>
        </Box>
      </Drawer>

      {/* Scroll to Top FAB */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              zIndex: 1000,
            }}
          >
            <Fab
              color="primary"
              onClick={scrollToTop}
              sx={{
                background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
              }}
            >
              <KeyboardArrowUp />
            </Fab>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
