'use client';

import React, { useState, useMemo } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { AnimatePresence } from 'framer-motion';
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
import { motion } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/ui/PropertyCard';
import PropertyFiltersComponent from '@/components/ui/PropertyFilters';
import ProjectCard from '@/components/ui/ProjectCard';
import HorizontalScroll from '@/components/ui/HorizontalScroll';
import RequestForm from '@/components/ui/RequestForm';
import PropertyDetailModal from '@/components/ui/PropertyDetailModal';
import { mockProperties, mockUpcomingProjects } from '@/data/mockData';
import {
  PropertyFilters,
  Property,
  FlatDetails,
  HouseDetails,
  VillaDetails,
  FarmhouseDetails,
  LandDetails,
} from '@/types/property';

// Framer Motion stagger variants for property grid
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 110, damping: 20 } },
};


export default function Home() {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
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
    // Map category to allowed property types
    const categoryTypeMap: Record<string, string[]> = {
      'Residential': ['flat', 'house', 'villa', 'farmhouse', 'floors', 'land'],
      'Commercial': ['retail', 'shops', 'office', 'studio', 'showroom', 'land'],
      'Industrial': ['warehouse', 'factory', 'industrialplot', 'land'],
    };

    // Map category to allowed landType values (for land properties that span categories)
    const categoryLandTypeMap: Record<string, string[]> = {
      'Residential': ['residential'],
      'Commercial': ['commercial'],
      'Industrial': ['industrial'],
    };

    return mockProperties.filter((property) => {
      // Listing type filter
      if (filters.listingType && property.listingType !== filters.listingType) {
        return false;
      }

      // Category filter — only show properties belonging to the category
      if (filters.category) {
        const allowedTypes = categoryTypeMap[filters.category] || [];
        if (!allowedTypes.includes(property.propertyType)) {
          return false;
        }
        // For land properties, additionally check landType matches the category
        if (property.propertyType === 'land') {
          const landDetails = property.details as LandDetails;
          const allowedLandTypes = categoryLandTypeMap[filters.category] || [];
          if (!allowedLandTypes.includes(landDetails.landType)) {
            return false;
          }
        }
      }

      // Property type filter (more specific, nested within category)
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

  // Hero slideshow images
  const heroImages = [
    '/image1.png',
    '/image2.png',
    '/image3.png',
    '/image4.png',
    '/image5.png',
    '/hero2.png',
    '/hero3.png',
  ];
  const [heroIndex, setHeroIndex] = useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Hero Section with Slideshow */}
      <Box
        sx={{
          minHeight: { xs: 420, md: 600 },
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Slideshow Images */}
        {heroImages.map((img, idx) => (
          <motion.div
            key={img}
            initial={{ opacity: 0 }}
            animate={{ opacity: idx === heroIndex ? 1 : 0 }}
            transition={{ duration: 1 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          >
            <Image
              src={img}
              alt={`Hero ${idx + 1}`}
              fill
              style={{ objectFit: 'cover' }}
              priority={idx === 0}
              sizes="100vw"
            />
          </motion.div>
        ))}

        {/* Hero Content */}
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 3 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Box sx={{ textAlign: 'center', maxWidth: 900, mx: 'auto', color: '#222' }}>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  mb: 2,
                  fontSize: { xs: '2.8rem', md: '4rem' },
                  color: '#222',
                  letterSpacing: 2,
                  textShadow: '0 2px 16px #fff, 0 2px 16px #1270b6',
                  background: 'none',
                }}
              >
                ASHIANA LANDBASE
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 3,
                  color: '#333',
                  fontWeight: 500,
                  textShadow: '0 2px 8px #fff, 0 2px 8px #1270b6',
                }}
              >
                Trusted Real Estate Agency & Consultancy. Collaboration with developers & investors for long-term value.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 2 }}>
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
                      borderRadius: 2,
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                      color: '#fff',
                      boxShadow: '0 4px 16px 0 rgba(112,122,150,0.18)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #707a96 0%, #1270b6 100%)',
                        color: '#fff',
                      },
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
                      borderRadius: 2,
                      fontWeight: 700,
                      color: '#1270b6',
                      borderColor: '#707a96',
                      background: 'rgba(255,255,255,0.85)',
                      boxShadow: '0 4px 16px 0 rgba(112,122,150,0.10)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #1270b6 0%, #1270b6 100%)',
                        color: '#fff',
                        borderColor: '#1270b6',
                      },
                    }}
                  >
                    Contact Us
                  </Button>
                </motion.div>
              </Box>
              <Typography
                variant="subtitle1"
                sx={{
                  color: '#444',
                  fontWeight: 400,
                  mt: 2,
                  textShadow: '0 2px 8px #fff, 0 2px 8px #1270b6',
                }}
              >
                Building trust, transparency, and investor confidence since 2014.
              </Typography>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Properties Section */}
      <Box id="properties" sx={{ py: { xs: 10, md: 14 } }}>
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
                mb: 1.5,
                textAlign: 'center',
              }}
            >
              Featured Properties
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 6, textAlign: 'center' }}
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
              <Box sx={{ mb: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Showing {filteredProperties.length} of {mockProperties.length} properties
                </Typography>
              </Box>

              <Grid container spacing={3}>
                {filteredProperties.map((property) => (
                  <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={property.id}>
                    <Box sx={{ height: '100%' }}>
                      <PropertyCard
                        property={property}
                        onFavorite={handleFavorite}
                        onViewDetails={(p) => { setSelectedProperty(p); setDetailModalOpen(true); }}
                        isFavorite={favorites.includes(property.id)}
                      />
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {filteredProperties.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 10 }}>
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
          py: { xs: 10, md: 14 },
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
                mb: 1.5,
                textAlign: 'center',
              }}
            >
              Upcoming Projects
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 6, textAlign: 'center' }}
            >
              Invest in tomorrow&apos;s landmarks today
            </Typography>
          </motion.div>

          <Box sx={{ width: '100%', overflow: 'hidden', px: { xs: 0, sm: 1 } }}>
            <HorizontalScroll>
              {mockUpcomingProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </HorizontalScroll>
          </Box>
        </Container>
      </Box>

      {/* Contact Form Section */}
      <Box id="contact" sx={{ py: { xs: 10, md: 14 } }}>
        <Container maxWidth="md">
          <Box sx={{ mb: 5, textAlign: 'center' }}>

            <Typography variant="body1" color="text.secondary">
              We work closely with developers and investors to help you achieve your real estate goals. Let’s collaborate!
            </Typography>
          </Box>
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
                background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
              }}
            >
              <KeyboardArrowUp />
            </Fab>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Property Detail Modal */}
      <PropertyDetailModal
        open={detailModalOpen}
        onClose={() => { setDetailModalOpen(false); setSelectedProperty(null); }}
        property={selectedProperty}
      />
    </Box>
  );
}
