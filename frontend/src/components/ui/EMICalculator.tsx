'use client';

import React, { useState, useMemo } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Slider,
  InputAdornment,
  IconButton,
  Paper,
  Divider,
} from '@mui/material';
import { Close as CloseIcon, Calculate as CalculateIcon } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

interface EMICalculatorProps {
  open: boolean;
  onClose: () => void;
}

export default function EMICalculator({ open, onClose }: EMICalculatorProps) {
  const [principal, setPrincipal] = useState<number>(5000000);
  const [duration, setDuration] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.5);

  const emiDetails = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = duration * 12;
    
    if (monthlyRate === 0) {
      const emi = principal / months;
      return {
        emi: Math.round(emi),
        totalPayment: principal,
        totalInterest: 0,
      };
    }

    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
    };
  }, [principal, duration, interestRate]);

  const formatCurrency = (value: number): string => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(2)} Cr`;
    } else if (value >= 100000) {
      return `₹${(value / 100000).toFixed(2)} L`;
    }
    return `₹${value.toLocaleString('en-IN')}`;
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
          color: 'white',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CalculateIcon />
          <Typography variant="h6" fontWeight={600}>
            EMI Calculator
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Principal Amount */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Principal Amount (₹)
              </Typography>
              <TextField
                fullWidth
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(Math.max(100000, Number(e.target.value)))}
                InputProps={{
                  startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                }}
                sx={{ mb: 1 }}
              />
              <Slider
                value={principal}
                onChange={(_, value) => setPrincipal(value as number)}
                min={100000}
                max={100000000}
                step={100000}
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
                <Typography variant="caption" color="text.secondary">₹1 Lakh</Typography>
                <Typography variant="caption" color="text.secondary">₹10 Cr</Typography>
              </Box>
            </Box>

            {/* Duration */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Loan Duration (Years)
              </Typography>
              <TextField
                fullWidth
                type="number"
                value={duration}
                onChange={(e) => setDuration(Math.min(30, Math.max(1, Number(e.target.value))))}
                InputProps={{
                  endAdornment: <InputAdornment position="end">Years</InputAdornment>,
                }}
                sx={{ mb: 1 }}
              />
              <Slider
                value={duration}
                onChange={(_, value) => setDuration(value as number)}
                min={1}
                max={30}
                step={1}
                marks={[
                  { value: 5, label: '5' },
                  { value: 10, label: '10' },
                  { value: 15, label: '15' },
                  { value: 20, label: '20' },
                  { value: 25, label: '25' },
                  { value: 30, label: '30' },
                ]}
              />
            </Box>

            {/* Interest Rate */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Interest Rate (% per annum)
              </Typography>
              <TextField
                fullWidth
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(Math.min(20, Math.max(1, Number(e.target.value))))}
                InputProps={{
                  endAdornment: <InputAdornment position="end">%</InputAdornment>,
                }}
                inputProps={{ step: 0.1 }}
                sx={{ mb: 1 }}
              />
              <Slider
                value={interestRate}
                onChange={(_, value) => setInterestRate(value as number)}
                min={1}
                max={20}
                step={0.1}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">1%</Typography>
                <Typography variant="caption" color="text.secondary">20%</Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 3 }} />

            {/* Results */}
            <motion.div
              key={`${principal}-${duration}-${interestRate}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  background: 'linear-gradient(135deg, rgba(176, 101, 0, 0.1) 0%, rgba(218, 165, 32, 0.1) 100%)',
                  borderRadius: 2,
                }}
              >
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Monthly EMI
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {formatCurrency(emiDetails.emi)}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Box sx={{ textAlign: 'center', flex: 1 }}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Principal
                    </Typography>
                    <Typography variant="h6" fontWeight={600}>
                      {formatCurrency(principal)}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center', flex: 1 }}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Total Interest
                    </Typography>
                    <Typography variant="h6" fontWeight={600} color="secondary.main">
                      {formatCurrency(emiDetails.totalInterest)}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'center', flex: 1 }}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Total Payment
                    </Typography>
                    <Typography variant="h6" fontWeight={600} color="primary.main">
                      {formatCurrency(emiDetails.totalPayment)}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Typography variant="caption" color="text.secondary" sx={{ flex: 1 }}>
          * EMI calculation is indicative and may vary based on bank policies
        </Typography>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
