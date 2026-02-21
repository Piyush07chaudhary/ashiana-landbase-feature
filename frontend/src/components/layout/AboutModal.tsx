import React from 'react';
import { Modal, Box, Typography, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ open, onClose }) => (
  <Modal open={open} onClose={onClose}>
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        bgcolor: 'background.paper',
        boxShadow: 24,
        borderRadius: 3,
        p: 4,
        minWidth: 320,
        maxWidth: 400,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          About Us
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </Box>
      <Typography variant="body1" sx={{ mb: 1 }}>
        <b>Established in 2014</b>
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        Real estate agency & consultancy with expertise in Residential, Commercial, and Industrial properties.
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        Focused on trust, transparency, and long-term investment value.
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        Strong collaboration with developers & investors to build investor confidence.
      </Typography>
    </Box>
  </Modal>
);

export default AboutModal;
