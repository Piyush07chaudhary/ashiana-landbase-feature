'use client';

import React, { useState, useEffect } from 'react';
import {
    Dialog,
    AppBar,
    Toolbar,
    Box,
    Typography,
    IconButton,
    Chip,
    Button,
    Divider,
    Grid,
    Slide,
    Paper,
} from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import {
    ArrowBack,
    LocationOn,
    SquareFoot,
    Bed,
    Bathtub,
    DirectionsCar,
    CheckCircle,
    Schedule,
    Lock,
    LockOpen,
    Download,
    Visibility,
    ArrowBackIos,
    ArrowForwardIos,
    Pool,
    Park,
    Water,
    Fence,
    Stairs,
    Weekend,
    CalendarMonth,
    Share,
    FavoriteBorder,
    Favorite,
    Star,
    Home,
    Apartment,
    Landscape,
    Agriculture,
    Business,
} from '@mui/icons-material';
import {
    Property,
    FlatDetails,
    HouseDetails,
    VillaDetails,
    FarmhouseDetails,
    LandDetails,
} from '@/types/property';
import LeadCaptureDialog, { LeadData } from './LeadCaptureDialog';

interface PropertyDetailModalProps {
    open: boolean;
    onClose: () => void;
    property: Property | null;
}

const LEAD_STORAGE_KEY = 'ashiana_landbase_lead';

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & { children: React.ReactElement },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export default function PropertyDetailModal({ open, onClose, property }: PropertyDetailModalProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [leadCaptureOpen, setLeadCaptureOpen] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [isFav, setIsFav] = useState(false);

    // NOTE: localStorage check disabled for testing — every reload starts fresh
    // useEffect(() => {
    //   const stored = localStorage.getItem(LEAD_STORAGE_KEY);
    //   if (stored) setIsUnlocked(true);
    // }, []);

    useEffect(() => {
        setCurrentImageIndex(0);
    }, [property?.id]);

    if (!property) return null;

    const formatPrice = (price: number, unit: string): string => {
        if (unit === 'per-month') {
            if (price >= 100000) return `₹${(price / 100000).toFixed(1)} Lakh/mo`;
            return `₹${price.toLocaleString('en-IN')}/mo`;
        }
        if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
        if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`;
        return `₹${price.toLocaleString('en-IN')}`;
    };

    const images = property.images.length > 0
        ? property.images
        : Array.from({ length: 5 }, (_, i) => `placeholder-${i}`);

    const handleLeadSubmit = (lead: LeadData) => {
        localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(lead));
        setIsUnlocked(true);
        setLeadCaptureOpen(false);
    };

    const handleGatedAction = () => {
        if (isUnlocked) return;
        setLeadCaptureOpen(true);
    };

    const getPropertyIcon = () => {
        switch (property.propertyType) {
            case 'flat': return <Apartment />;
            case 'house': return <Home />;
            case 'villa': return <Home />;
            case 'farmhouse': return <Agriculture />;
            case 'land': return <Landscape />;
            default: return <Business />;
        }
    };

    const getPropertyTypeLabel = (): string => {
        switch (property.propertyType) {
            case 'flat': return (property.details as FlatDetails).bhkType.toUpperCase() + ' Flat';
            case 'house': return `${(property.details as HouseDetails).storeys} Storey House`;
            case 'villa': return 'Luxury Villa';
            case 'farmhouse': return 'Farmhouse';
            case 'land': {
                const l = (property.details as LandDetails).landType;
                return `${l.charAt(0).toUpperCase() + l.slice(1)} Land`;
            }
            default: return property.propertyType;
        }
    };

    const getDetailCards = () => {
        const cards: { icon: React.ReactNode; label: string; value: string }[] = [
            { icon: <SquareFoot />, label: 'Total Area', value: `${property.area.toLocaleString('en-IN')} ${property.areaUnit}` },
        ];

        switch (property.propertyType) {
            case 'flat': {
                const d = property.details as FlatDetails;
                cards.push(
                    { icon: <Bed />, label: 'Configuration', value: d.bhkType.toUpperCase() },
                    { icon: <Stairs />, label: 'Floor', value: `${d.floor} of ${d.totalFloors}` },
                    { icon: <Weekend />, label: 'Furnishing', value: d.furnishing.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) },
                );
                break;
            }
            case 'house': {
                const d = property.details as HouseDetails;
                cards.push(
                    { icon: <Stairs />, label: 'Storeys', value: `${d.storeys}` },
                    { icon: <Bed />, label: 'Bedrooms', value: `${d.bedrooms}` },
                    { icon: <Bathtub />, label: 'Bathrooms', value: `${d.bathrooms}` },
                    { icon: <DirectionsCar />, label: 'Parking', value: `${d.parking} Spots` },
                );
                break;
            }
            case 'villa': {
                const d = property.details as VillaDetails;
                cards.push(
                    { icon: <Bed />, label: 'Bedrooms', value: `${d.bedrooms}` },
                    { icon: <Bathtub />, label: 'Bathrooms', value: `${d.bathrooms}` },
                    { icon: <DirectionsCar />, label: 'Parking', value: `${d.parking} Spots` },
                    { icon: <Park />, label: 'Garden', value: `${d.gardenArea} sqft` },
                    { icon: <Pool />, label: 'Pool', value: d.swimmingPool ? 'Yes' : 'No' },
                );
                break;
            }
            case 'farmhouse': {
                const d = property.details as FarmhouseDetails;
                cards.push(
                    { icon: <Bed />, label: 'Bedrooms', value: `${d.bedrooms}` },
                    { icon: <Park />, label: 'Farm Area', value: `${(d.farmArea / 43560).toFixed(1)} Acres` },
                    { icon: <Park />, label: 'Orchard', value: d.hasOrchard ? 'Yes' : 'No' },
                    { icon: <Water />, label: 'Pond', value: d.hasPond ? 'Yes' : 'No' },
                );
                break;
            }
            case 'land': {
                const d = property.details as LandDetails;
                cards.push(
                    { icon: <SquareFoot />, label: 'Plot Size', value: `${d.plotSize.toLocaleString('en-IN')} ${d.plotUnit}` },
                    { icon: <Landscape />, label: 'Land Type', value: d.landType.charAt(0).toUpperCase() + d.landType.slice(1) },
                    { icon: <Fence />, label: 'Fenced', value: d.isFenced ? 'Yes' : 'No' },
                );
                break;
            }
        }
        return cards;
    };

    return (
        <>
            <Dialog
                open={open}
                onClose={onClose}
                fullScreen
                TransitionComponent={Transition}
                PaperProps={{
                    sx: {
                        backgroundColor: 'background.default',
                    },
                }}
            >
                {/* Top App Bar with Back Button */}
                <AppBar
                    position="sticky"
                    elevation={0}
                    sx={{
                        background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                    }}
                >
                    <Toolbar>
                        <IconButton edge="start" onClick={onClose} sx={{ color: 'white', mr: 1 }}>
                            <ArrowBack />
                        </IconButton>
                        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {property.title}
                        </Typography>
                        <IconButton onClick={() => setIsFav(!isFav)} sx={{ color: 'white' }}>
                            {isFav ? <Favorite /> : <FavoriteBorder />}
                        </IconButton>
                        <IconButton sx={{ color: 'white' }}>
                            <Share />
                        </IconButton>
                    </Toolbar>
                </AppBar>

                {/* Scrollable Content */}
                <Box sx={{ overflowY: 'auto', flex: 1 }}>

                    {/* Hero Image Gallery */}
                    <Box sx={{ position: 'relative', width: '100%', height: { xs: 280, sm: 400, md: 450 }, backgroundColor: '#111' }}>
                        <Box
                            sx={{
                                width: '100%',
                                height: '100%',
                                background: `linear-gradient(135deg, rgba(18,112,182,0.3) 0%, rgba(112,122,150,0.15) 100%)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                            }}
                        >
                            {/* Diagonal pattern */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundImage:
                                        'repeating-linear-gradient(45deg, rgba(112,122,150,0.05) 0, rgba(112,122,150,0.05) 1px, transparent 0, transparent 50%)',
                                    backgroundSize: '16px 16px',
                                }}
                            />
                            <Box sx={{ textAlign: 'center', zIndex: 1 }}>
                                <Box sx={{ color: 'rgba(255,255,255,0.3)', mb: 1 }}>
                                    {React.cloneElement(getPropertyIcon(), { sx: { fontSize: 56 } })}
                                </Box>
                                <Typography variant="h5" sx={{ color: 'rgba(255,255,255,0.35)', fontWeight: 300 }}>
                                    Property Image {currentImageIndex + 1} / {images.length}
                                </Typography>
                            </Box>
                        </Box>

                        {/* Image Navigation Arrows */}
                        {images.length > 1 && (
                            <>
                                <IconButton
                                    onClick={() => setCurrentImageIndex((p) => (p <= 0 ? images.length - 1 : p - 1))}
                                    sx={{
                                        position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
                                        backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', width: 44, height: 44,
                                        '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                                    }}
                                >
                                    <ArrowBackIos sx={{ fontSize: 18, ml: 0.5 }} />
                                </IconButton>
                                <IconButton
                                    onClick={() => setCurrentImageIndex((p) => (p >= images.length - 1 ? 0 : p + 1))}
                                    sx={{
                                        position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
                                        backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', width: 44, height: 44,
                                        '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                                    }}
                                >
                                    <ArrowForwardIos sx={{ fontSize: 18 }} />
                                </IconButton>

                                {/* Dot Indicators */}
                                <Box sx={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 1 }}>
                                    {images.map((_, i) => (
                                        <Box
                                            key={i}
                                            onClick={() => setCurrentImageIndex(i)}
                                            sx={{
                                                width: i === currentImageIndex ? 28 : 10,
                                                height: 10,
                                                borderRadius: 5,
                                                cursor: 'pointer',
                                                backgroundColor: i === currentImageIndex ? '#707a96' : 'rgba(255,255,255,0.5)',
                                                transition: 'all 0.3s ease',
                                                boxShadow: i === currentImageIndex ? '0 0 10px rgba(112,122,150,0.5)' : 'none',
                                            }}
                                        />
                                    ))}
                                </Box>
                            </>
                        )}

                        {/* Floating Badges */}
                        <Box sx={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 1 }}>
                            <Chip
                                label={property.listingType === 'buy' ? 'For Sale' : 'For Rent'}
                                sx={{
                                    backgroundColor: property.listingType === 'buy' ? '#1270b6' : '#707a96',
                                    color: 'white', fontWeight: 700, fontSize: '0.8rem',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                                }}
                            />
                            {property.featured && (
                                <Chip
                                    icon={<Star sx={{ color: '#1270b6 !important', fontSize: 16 }} />}
                                    label="Featured"
                                    sx={{
                                        backgroundColor: 'rgba(112,122,150,0.9)', color: 'white', fontWeight: 700,
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                                    }}
                                />
                            )}
                        </Box>

                        {/* Image Count badge */}
                        <Box sx={{
                            position: 'absolute', bottom: 16, right: 16,
                            backgroundColor: 'rgba(0,0,0,0.6)', color: 'white',
                            px: 2, py: 0.5, borderRadius: 2, fontSize: '0.85rem', fontWeight: 600,
                        }}>
                            📷 {currentImageIndex + 1} / {images.length}
                        </Box>
                    </Box>

                    {/* Main Content */}
                    <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 2, sm: 4 }, py: { xs: 3, sm: 4 } }}>

                        {/* Property Title & Location */}
                        <Box sx={{ mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Chip
                                    label={getPropertyTypeLabel()}
                                    size="small"
                                    sx={{
                                        backgroundColor: 'rgba(18,112,182,0.1)',
                                        color: 'primary.main',
                                        fontWeight: 700,
                                        border: '1px solid rgba(18,112,182,0.3)',
                                    }}
                                />
                                <Chip
                                    icon={property.readyToMove ? <CheckCircle sx={{ fontSize: 16 }} /> : <Schedule sx={{ fontSize: 16 }} />}
                                    label={property.readyToMove ? 'Ready to Move' : 'Under Construction'}
                                    size="small"
                                    sx={{
                                        backgroundColor: property.readyToMove ? 'rgba(46,125,50,0.1)' : 'rgba(237,108,2,0.1)',
                                        color: property.readyToMove ? '#2e7d32' : '#ed6c02',
                                        fontWeight: 600,
                                        border: `1px solid ${property.readyToMove ? 'rgba(46,125,50,0.3)' : 'rgba(237,108,2,0.3)'}`,
                                    }}
                                />
                            </Box>
                            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                                {property.title}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <LocationOn sx={{ fontSize: 20, color: 'primary.main' }} />
                                <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1rem' }}>
                                    {property.location}, {property.city}, {property.state} — {property.pincode}
                                </Typography>
                            </Box>
                        </Box>

                        {/* Price Card */}
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                mb: 4,
                                borderRadius: 3,
                                background: 'linear-gradient(135deg, rgba(18,112,182,0.08) 0%, rgba(112,122,150,0.05) 100%)',
                                border: '1px solid rgba(18,112,182,0.15)',
                            }}
                        >
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 500 }}>
                                Price
                            </Typography>
                            <Typography
                                variant="h3"
                                sx={{
                                    fontWeight: 900,
                                    background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    fontSize: { xs: '2rem', sm: '2.5rem' },
                                    mb: 0.5,
                                }}
                            >
                                {formatPrice(property.price, property.priceUnit)}
                            </Typography>
                            {property.priceUnit !== 'per-month' && (
                                <Typography variant="body2" color="text.secondary">
                                    ≈ ₹{Math.round(property.price / property.area).toLocaleString('en-IN')} per {property.areaUnit}
                                </Typography>
                            )}
                        </Paper>

                        {/* Property Details Grid */}
                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 4, height: 28, borderRadius: 2, background: 'linear-gradient(180deg, #1270b6, #707a96)' }} />
                            Property Details
                        </Typography>
                        <Grid container spacing={2} sx={{ mb: 4 }}>
                            {getDetailCards().map((card, i) => (
                                <Grid size={{ xs: 6, sm: 4, md: 3 }} key={i}>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 2.5,
                                            borderRadius: 2.5,
                                            textAlign: 'center',
                                            height: '100%',
                                            border: '1px solid',
                                            borderColor: 'divider',
                                            transition: 'all 0.2s ease',
                                            '&:hover': {
                                                borderColor: 'primary.main',
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 4px 12px rgba(18,112,182,0.1)',
                                            },
                                        }}
                                    >
                                        <Box sx={{ color: 'primary.main', mb: 1 }}>
                                            {React.cloneElement(card.icon as React.ReactElement, { sx: { fontSize: 28 } })}
                                        </Box>
                                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontSize: '0.75rem' }}>
                                            {card.label}
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '0.95rem' }}>
                                            {card.value}
                                        </Typography>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>

                        <Divider sx={{ mb: 4 }} />

                        {/* Description */}
                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 4, height: 28, borderRadius: 2, background: 'linear-gradient(180deg, #1270b6, #707a96)' }} />
                            About this Property
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8, fontSize: '1rem' }}>
                            {property.description}
                        </Typography>

                        {/* Amenities */}
                        {property.amenities.length > 0 && (
                            <>
                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Box sx={{ width: 4, height: 28, borderRadius: 2, background: 'linear-gradient(180deg, #1270b6, #707a96)' }} />
                                    Amenities & Features
                                </Typography>
                                <Grid container spacing={1.5} sx={{ mb: 4 }}>
                                    {property.amenities.map((amenity) => (
                                        <Grid size="auto" key={amenity}>
                                            <Chip
                                                label={amenity}
                                                variant="outlined"
                                                sx={{
                                                    borderColor: 'primary.main',
                                                    color: 'primary.main',
                                                    fontWeight: 600,
                                                    fontSize: '0.85rem',
                                                    py: 2,
                                                    '&:hover': { backgroundColor: 'rgba(18,112,182,0.08)' },
                                                }}
                                            />
                                        </Grid>
                                    ))}
                                </Grid>
                            </>
                        )}

                        <Divider sx={{ mb: 4 }} />

                        {/* Gated Content Section */}
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 3, sm: 4 },
                                borderRadius: 3,
                                mb: 4,
                                background: isUnlocked
                                    ? 'linear-gradient(135deg, rgba(46,125,50,0.05) 0%, rgba(46,125,50,0.02) 100%)'
                                    : 'linear-gradient(135deg, rgba(18,112,182,0.06) 0%, rgba(112,122,150,0.03) 100%)',
                                border: `2px solid ${isUnlocked ? 'rgba(46,125,50,0.2)' : 'rgba(18,112,182,0.15)'}`,
                            }}
                        >
                            {isUnlocked ? (
                                <>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                        <LockOpen sx={{ color: '#2e7d32', fontSize: 28 }} />
                                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#2e7d32' }}>
                                            Full Details Unlocked
                                        </Typography>
                                    </Box>

                                    {/* Extended Details */}
                                    <Grid container spacing={3} sx={{ mb: 3 }}>
                                        {property.possessionDate && (
                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid rgba(46,125,50,0.15)' }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                        <CalendarMonth sx={{ color: '#2e7d32', fontSize: 24 }} />
                                                        <Box>
                                                            <Typography variant="caption" color="text.secondary">Possession Date</Typography>
                                                            <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                                                {new Date(property.possessionDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Paper>
                                            </Grid>
                                        )}
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid rgba(46,125,50,0.15)' }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <SquareFoot sx={{ color: '#2e7d32', fontSize: 24 }} />
                                                    <Box>
                                                        <Typography variant="caption" color="text.secondary">Price per {property.areaUnit}</Typography>
                                                        <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                                            ₹{Math.round(property.price / property.area).toLocaleString('en-IN')}/{property.areaUnit}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Paper>
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid rgba(46,125,50,0.15)' }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                    <CalendarMonth sx={{ color: '#2e7d32', fontSize: 24 }} />
                                                    <Box>
                                                        <Typography variant="caption" color="text.secondary">Listed on</Typography>
                                                        <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                                            {new Date(property.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Paper>
                                        </Grid>
                                    </Grid>

                                    <Button
                                        variant="contained"
                                        size="large"
                                        startIcon={<Download />}
                                        fullWidth
                                        sx={{
                                            py: 1.5,
                                            fontWeight: 700,
                                            fontSize: '1rem',
                                            borderRadius: 2,
                                            background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
                                            '&:hover': { background: 'linear-gradient(135deg, #1b5e20 0%, #388e3c 100%)' },
                                        }}
                                        onClick={() => {
                                            alert('Brochure download will be available once property documents are uploaded by the admin.');
                                        }}
                                    >
                                        Download Brochure
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                        <Lock sx={{ color: 'primary.main', fontSize: 28 }} />
                                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                                            Want More Details?
                                        </Typography>
                                    </Box>
                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
                                        Fill in your details to unlock extended property information including possession date, price breakdown, listing history, and download the official project brochure.
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                        <Button
                                            variant="contained"
                                            size="large"
                                            startIcon={<Visibility />}
                                            onClick={handleGatedAction}
                                            sx={{
                                                px: 4,
                                                py: 1.5,
                                                fontWeight: 700,
                                                fontSize: '0.95rem',
                                                borderRadius: 2,
                                                background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                                                boxShadow: '0 4px 15px rgba(18,112,182,0.3)',
                                                '&:hover': {
                                                    background: 'linear-gradient(135deg, #0d5a94 0%, #5a6680 100%)',
                                                    boxShadow: '0 6px 20px rgba(18,112,182,0.4)',
                                                },
                                            }}
                                        >
                                            View More Details
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            size="large"
                                            startIcon={<Download />}
                                            onClick={handleGatedAction}
                                            sx={{
                                                px: 4,
                                                py: 1.5,
                                                fontWeight: 700,
                                                fontSize: '0.95rem',
                                                borderRadius: 2,
                                                borderColor: 'primary.main',
                                                borderWidth: 2,
                                                color: 'primary.main',
                                                '&:hover': {
                                                    borderColor: '#0d5a94',
                                                    backgroundColor: 'rgba(18,112,182,0.06)',
                                                    borderWidth: 2,
                                                },
                                            }}
                                        >
                                            Download Brochure
                                        </Button>
                                    </Box>
                                </>
                            )}
                        </Paper>

                        {/* Contact CTA */}
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 3, sm: 4 },
                                borderRadius: 3,
                                mb: 4,
                                background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                                textAlign: 'center',
                            }}
                        >
                            <Typography variant="h5" sx={{ fontWeight: 800, color: 'white', mb: 1 }}>
                                Interested in this property?
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', mb: 3 }}>
                                Get in touch with our team for site visits, negotiations, and more.
                            </Typography>
                            <Button
                                variant="contained"
                                size="large"
                                sx={{
                                    px: 5,
                                    py: 1.5,
                                    fontWeight: 700,
                                    fontSize: '1rem',
                                    borderRadius: 2,
                                    backgroundColor: 'white',
                                    color: '#1270b6',
                                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.9)' },
                                }}
                                onClick={() => {
                                    onClose();
                                    // Small delay so modal closes before scrolling
                                    setTimeout(() => {
                                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                    }, 300);
                                }}
                            >
                                Contact Us
                            </Button>
                        </Paper>

                    </Box>
                </Box>
            </Dialog>

            {/* Lead Capture Popup */}
            <LeadCaptureDialog
                open={leadCaptureOpen}
                onClose={() => setLeadCaptureOpen(false)}
                onSubmit={handleLeadSubmit}
            />
        </>
    );
}
