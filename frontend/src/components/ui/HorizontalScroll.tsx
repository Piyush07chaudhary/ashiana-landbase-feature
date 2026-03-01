'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Box, IconButton, useMediaQuery, useTheme } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';

interface HorizontalScrollProps {
  children: React.ReactNode;
  autoPlayInterval?: number;
}

export default function HorizontalScroll({ children, autoPlayInterval = 4000 }: HorizontalScrollProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const trackRef = useRef<HTMLDivElement>(null);

  const childrenArray = React.Children.toArray(children);
  const total = childrenArray.length;

  const visibleCount = isMobile ? 1 : isTablet ? 2 : Math.min(4, total);
  const maxIndex = Math.max(0, total - visibleCount);
  const gap = isMobile ? 16 : 24;

  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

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

  // Compute card width as a CSS calc string
  const cardWidth = `calc((100% - ${gap * (visibleCount - 1)}px) / ${visibleCount})`;
  // Compute the translateX offset
  const translateX = currentIndex === 0
    ? '0px'
    : `calc(-${currentIndex} * (${cardWidth} + ${gap}px))`;

  return (
    <Box sx={{ position: 'relative', width: '100%', px: { xs: 5, sm: 7 } }}>
      {/* Left Arrow */}
      <IconButton
        onClick={handlePrev}
        aria-label="Previous project"
        sx={{
          position: 'absolute',
          left: { xs: 0, sm: 4 },
          top: '45%',
          zIndex: 10,
          transform: 'translateY(-50%)',
          background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
          color: 'white',
          width: 40,
          height: 40,
          boxShadow: '0 4px 14px rgba(18,112,182,0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #0d5a94 0%, #5a6680 100%)',
            transform: 'translateY(-50%) scale(1.08)',
          },
          transition: 'all 0.2s ease',
        }}
      >
        <ArrowBackIos sx={{ fontSize: 16, ml: 0.5 }} />
      </IconButton>

      {/* Sliding Track Container */}
      <Box sx={{ overflow: 'hidden', pt: 1, pb: 1 }}>
        <Box
          ref={trackRef}
          sx={{
            display: 'flex',
            gap: `${gap}px`,
            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: translateX === '0px' ? 'translateX(0)' : `translateX(${translateX})`,
          }}
        >
          {childrenArray.map((child, idx) => (
            <Box
              key={idx}
              sx={{
                minWidth: cardWidth,
                maxWidth: cardWidth,
                flexShrink: 0,
              }}
            >
              {child}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Right Arrow */}
      <IconButton
        onClick={handleNext}
        aria-label="Next project"
        sx={{
          position: 'absolute',
          right: { xs: 0, sm: 4 },
          top: '45%',
          zIndex: 10,
          transform: 'translateY(-50%)',
          background: 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)',
          color: 'white',
          width: 40,
          height: 40,
          boxShadow: '0 4px 14px rgba(18,112,182,0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #0d5a94 0%, #5a6680 100%)',
            transform: 'translateY(-50%) scale(1.08)',
          },
          transition: 'all 0.2s ease',
        }}
      >
        <ArrowForwardIos sx={{ fontSize: 16 }} />
      </IconButton>

      {/* Dot indicators */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <Box
            key={i}
            onClick={() => { setCurrentIndex(i); resetInterval(); }}
            sx={{
              width: i === currentIndex ? 24 : 8,
              height: 8,
              borderRadius: 4,
              cursor: 'pointer',
              background: i === currentIndex
                ? 'linear-gradient(135deg, #1270b6 0%, #707a96 100%)'
                : 'rgba(18,112,182,0.2)',
              transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
