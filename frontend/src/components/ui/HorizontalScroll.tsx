'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Box, IconButton, useMediaQuery, useTheme } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

interface HorizontalScrollProps {
  children: React.ReactNode;
  autoPlayInterval?: number;
}

export default function HorizontalScroll({ children, autoPlayInterval = 3000 }: HorizontalScrollProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const childrenArray = React.Children.toArray(children);
  const total = childrenArray.length;

  const visibleCount = isMobile ? 1 : isTablet ? 2 : 3;

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = back
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-play
  useEffect(() => {
    intervalRef.current = setInterval(next, autoPlayInterval);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next, autoPlayInterval]);

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, autoPlayInterval);
  };

  const handleNext = () => { resetInterval(); next(); };
  const handlePrev = () => { resetInterval(); prev(); };

  // Get visible cards
  const visibleCards = Array.from({ length: visibleCount }, (_, i) => {
    const cardIndex = (index + i) % total;
    return { child: childrenArray[cardIndex], key: cardIndex };
  });

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <Box sx={{ position: 'relative', width: '100%', overflow: 'hidden', px: { xs: 0, sm: 2 } }}>
      {/* Left Arrow */}
      <IconButton
        onClick={handlePrev}
        aria-label="Previous project"
        sx={{
          position: 'absolute',
          left: { xs: -4, sm: -12 },
          top: '50%',
          zIndex: 10,
          transform: 'translateY(-50%)',
          background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
          color: 'white',
          width: 40,
          height: 40,
          boxShadow: '0 4px 14px rgba(176,101,0,0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #8A4F00 0%, #B8860B 100%)',
            transform: 'translateY(-50%) scale(1.08)',
          },
          transition: 'all 0.2s ease',
        }}
      >
        <ArrowBackIos sx={{ fontSize: 16, ml: 0.5 }} />
      </IconButton>

      {/* Cards Container */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(${visibleCount}, 1fr)`,
          gap: { xs: 2, sm: 3 },
          px: { xs: 1, sm: 5 },
          minHeight: 480,
          alignItems: 'stretch',
        }}
      >
        <AnimatePresence mode="popLayout" custom={direction}>
          {visibleCards.map(({ child, key }) => (
            <motion.div
              key={key}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 28,
              }}
              style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              {child}
            </motion.div>
          ))}
        </AnimatePresence>
      </Box>

      {/* Right Arrow */}
      <IconButton
        onClick={handleNext}
        aria-label="Next project"
        sx={{
          position: 'absolute',
          right: { xs: -4, sm: -12 },
          top: '50%',
          zIndex: 10,
          transform: 'translateY(-50%)',
          background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
          color: 'white',
          width: 40,
          height: 40,
          boxShadow: '0 4px 14px rgba(176,101,0,0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #8A4F00 0%, #B8860B 100%)',
            transform: 'translateY(-50%) scale(1.08)',
          },
          transition: 'all 0.2s ease',
        }}
      >
        <ArrowForwardIos sx={{ fontSize: 16 }} />
      </IconButton>

      {/* Dot indicators */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
        {Array.from({ length: total }).map((_, i) => (
          <Box
            key={i}
            onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); resetInterval(); }}
            sx={{
              width: i === index ? 24 : 8,
              height: 8,
              borderRadius: 4,
              cursor: 'pointer',
              background: i === index
                ? 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)'
                : 'rgba(176,101,0,0.2)',
              transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
