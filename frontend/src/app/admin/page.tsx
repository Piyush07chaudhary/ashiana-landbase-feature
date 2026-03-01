'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  Home,
  Business,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyForm from '@/components/admin/PropertyForm';
import ProjectForm from '@/components/admin/ProjectForm';
import { mockProperties, mockUpcomingProjects } from '@/data/mockData';
import { Property, UpcomingProject } from '@/types/property';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <AnimatePresence mode="wait">
      {value === index && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <Box sx={{ pt: 3 }}>{children}</Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [projects, setProjects] = useState<UpcomingProject[]>(mockUpcomingProjects);
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; type: 'property' | 'project'; id: string }>({
    open: false,
    type: 'property',
    id: '',
  });

  const formatPrice = (price: number): string => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(0)} L`;
    }
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const handleAddProperty = (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProperty: Property = {
      ...property,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as Property;
    setProperties([newProperty, ...properties]);
    setShowPropertyForm(false);
  };

  const handleAddProject = (project: Omit<UpcomingProject, 'id' | 'createdAt'>) => {
    const newProject: UpcomingProject = {
      ...project,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
    };
    setProjects([newProject, ...projects]);
    setShowProjectForm(false);
  };

  const handleDelete = () => {
    if (deleteDialog.type === 'property') {
      setProperties(properties.filter((p) => p.id !== deleteDialog.id));
    } else {
      setProjects(projects.filter((p) => p.id !== deleteDialog.id));
    }
    setDeleteDialog({ open: false, type: 'property', id: '' });
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Container maxWidth="xl" sx={{ flexGrow: 1, py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1,
                background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Admin Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage properties and upcoming projects
            </Typography>
          </motion.div>
        </Box>

        {/* Stats Overview */}
        <Box sx={{ display: 'flex', gap: 3, mb: 4, flexWrap: 'wrap' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Paper
              sx={{
                p: 3,
                minWidth: 200,
                background: 'linear-gradient(135deg, rgba(176, 101, 0, 0.1) 0%, rgba(218, 165, 32, 0.1) 100%)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Home sx={{ fontSize: 40, color: 'primary.main' }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {properties.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Properties
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Paper
              sx={{
                p: 3,
                minWidth: 200,
                background: 'linear-gradient(135deg, rgba(218, 165, 32, 0.1) 0%, rgba(176, 101, 0, 0.1) 100%)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Business sx={{ fontSize: 40, color: 'secondary.main' }} />
                <Box>
                  <Typography variant="h4" fontWeight={700}>
                    {projects.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Upcoming Projects
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </motion.div>
        </Box>

        {/* Tabs */}
        <Paper sx={{ borderRadius: 2 }}>
          <Tabs
            value={activeTab}
            onChange={(_, newValue) => setActiveTab(newValue)}
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
              },
            }}
          >
            <Tab icon={<Home />} iconPosition="start" label="Properties" />
            <Tab icon={<Business />} iconPosition="start" label="Upcoming Projects" />
          </Tabs>

          {/* Properties Tab */}
          <TabPanel value={activeTab} index={0}>
            <Box sx={{ p: 3 }}>
              {showPropertyForm ? (
                <>
                  <Button
                    variant="outlined"
                    onClick={() => setShowPropertyForm(false)}
                    sx={{ mb: 3 }}
                  >
                    ← Back to List
                  </Button>
                  <PropertyForm onSubmit={handleAddProperty} />
                </>
              ) : (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" fontWeight={600}>
                      Property Listings
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<Add />}
                      onClick={() => setShowPropertyForm(true)}
                    >
                      Add Property
                    </Button>
                  </Box>

                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Title</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Listing</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Size</TableCell>
                          <TableCell>Location</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {properties.map((property) => (
                          <TableRow key={property.id} hover>
                            <TableCell>
                              <Typography variant="body2" fontWeight={500}>
                                {property.title}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
                                size="small"
                                variant="outlined"
                              />
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={property.listingType === 'buy' ? 'For Sale' : 'For Rent'}
                                size="small"
                                color={property.listingType === 'buy' ? 'primary' : 'secondary'}
                              />
                            </TableCell>
                            <TableCell>{formatPrice(property.price)}</TableCell>
                            <TableCell>{property.area.toLocaleString('en-IN')} {property.areaUnit}</TableCell>
                            <TableCell>{property.city}</TableCell>
                            <TableCell>
                              <Chip
                                label={property.readyToMove ? 'Ready' : 'Upcoming'}
                                size="small"
                                color={property.readyToMove ? 'success' : 'warning'}
                              />
                            </TableCell>
                            <TableCell align="right">
                              <IconButton size="small" color="primary">
                                <Visibility />
                              </IconButton>
                              <IconButton size="small" color="primary">
                                <Edit />
                              </IconButton>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => setDeleteDialog({ open: true, type: 'property', id: property.id })}
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}
            </Box>
          </TabPanel>

          {/* Projects Tab */}
          <TabPanel value={activeTab} index={1}>
            <Box sx={{ p: 3 }}>
              {showProjectForm ? (
                <>
                  <Button
                    variant="outlined"
                    onClick={() => setShowProjectForm(false)}
                    sx={{ mb: 3 }}
                  >
                    ← Back to List
                  </Button>
                  <ProjectForm onSubmit={handleAddProject} />
                </>
              ) : (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" fontWeight={600}>
                      Upcoming Projects
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<Add />}
                      onClick={() => setShowProjectForm(true)}
                    >
                      Add Project
                    </Button>
                  </Box>

                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Title</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Location</TableCell>
                          <TableCell>Price Range</TableCell>
                          <TableCell>Units</TableCell>
                          <TableCell>Completion</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {projects.map((project) => (
                          <TableRow key={project.id} hover>
                            <TableCell>
                              <Typography variant="body2" fontWeight={500}>
                                {project.title}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={project.projectType.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                size="small"
                                variant="outlined"
                              />
                            </TableCell>
                            <TableCell>{project.city}</TableCell>
                            <TableCell>
                              {formatPrice(project.priceRange.min)} - {formatPrice(project.priceRange.max)}
                            </TableCell>
                            <TableCell>{project.totalUnits}</TableCell>
                            <TableCell>
                              {new Date(project.expectedCompletion).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                            </TableCell>
                            <TableCell align="right">
                              <IconButton size="small" color="primary">
                                <Visibility />
                              </IconButton>
                              <IconButton size="small" color="primary">
                                <Edit />
                              </IconButton>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => setDeleteDialog({ open: true, type: 'project', id: project.id })}
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}
            </Box>
          </TabPanel>
        </Paper>
      </Container>

      <Footer />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, type: 'property', id: '' })}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this {deleteDialog.type}? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, type: 'property', id: '' })}>
            Cancel
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
