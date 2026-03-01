'use client';

import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    Typography,
    IconButton,
    InputAdornment,
} from '@mui/material';
import {
    Close,
    Person,
    Phone,
    Email,
    Message,
    Lock,
} from '@mui/icons-material';

export interface LeadData {
    name: string;
    phone: string;
    email: string;
    message?: string;
}

interface LeadCaptureDialogProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (lead: LeadData) => void;
    title?: string;
    subtitle?: string;
}

export default function LeadCaptureDialog({
    open,
    onClose,
    onSubmit,
    title = 'Unlock Full Details',
    subtitle = 'Fill in your details to access extended property information and download the brochure.',
}: LeadCaptureDialogProps) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});

    const validate = (): boolean => {
        const newErrors: typeof errors = {};
        if (!name.trim()) newErrors.name = 'Name is required';
        if (!phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(phone.trim())) {
            newErrors.phone = 'Enter a valid 10-digit phone number';
        }
        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = 'Enter a valid email address';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            onSubmit({
                name: name.trim(),
                phone: phone.trim(),
                email: email.trim(),
                message: message.trim() || undefined,
            });
        }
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
            {/* Header */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                    px: 3,
                    py: 2.5,
                    position: 'relative',
                }}
            >
                <IconButton
                    onClick={onClose}
                    sx={{ position: 'absolute', top: 8, right: 8, color: 'white' }}
                >
                    <Close />
                </IconButton>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                    <Lock sx={{ color: 'white', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'white' }}>
                        {title}
                    </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                    {subtitle}
                </Typography>
            </Box>

            <DialogContent sx={{ pt: 3, px: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <TextField
                        label="Full Name"
                        value={name}
                        onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })); }}
                        error={!!errors.name}
                        helperText={errors.name}
                        fullWidth
                        required
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Person sx={{ color: 'primary.main' }} />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <TextField
                        label="Phone Number"
                        value={phone}
                        onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setPhone(val);
                            setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        error={!!errors.phone}
                        helperText={errors.phone}
                        fullWidth
                        required
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Phone sx={{ color: 'primary.main' }} />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <TextField
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                        error={!!errors.email}
                        helperText={errors.email}
                        fullWidth
                        required
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Email sx={{ color: 'primary.main' }} />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <TextField
                        label="Message (Optional)"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        fullWidth
                        multiline
                        rows={2}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Message sx={{ color: 'text.secondary' }} />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 3, pt: 1 }}>
                <Button onClick={onClose} sx={{ color: 'text.secondary' }}>
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    sx={{
                        px: 4,
                        py: 1,
                        fontWeight: 700,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
                        '&:hover': { background: 'linear-gradient(135deg, #0d5a94 0%, #5a6680 100%)' },
                    }}
                >
                    Submit & Unlock
                </Button>
            </DialogActions>
        </Dialog>
    );
}
