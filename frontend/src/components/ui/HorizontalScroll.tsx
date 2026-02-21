import React, { useRef, useEffect, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';

interface HorizontalScrollProps {
  children: React.ReactNode;
  cardWidth: number;
  gap?: number;
}

export default function HorizontalScroll({ children, cardWidth, gap = 24 }: HorizontalScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const childrenArray = React.Children.toArray(children);
  const totalCards = childrenArray.length;
  const visibleCount = 4;
  const [startIndex, setStartIndex] = useState(0);

  // Compute the visible cards in a circular fashion
  const getVisibleCards = () => {
    return Array.from({ length: visibleCount }, (_, i) => {
      return childrenArray[(startIndex + i) % totalCards];
    });
  };

  // Auto-scroll logic
  useEffect(() => {
    function autoScroll() {
      setStartIndex((prev) => (prev + 1) % totalCards);
    }
    intervalRef.current = setInterval(autoScroll, 2500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [totalCards]);

  // Manual scroll (arrows)
  const scroll = (direction: 'left' | 'right') => {
    setStartIndex((prev) => {
      if (direction === 'right') {
        return (prev + 1) % totalCards;
      } else {
        return (prev - 1 + totalCards) % totalCards;
      }
    });
  };

  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      <IconButton
        onClick={() => scroll('left')}
        sx={{
          position: 'absolute',
          left: 0,
          top: '50%',
          zIndex: 2,
          transform: 'translateY(-50%)',
          background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
          color: 'white',
          boxShadow: 2,
          '&:hover': { background: 'linear-gradient(135deg, #8A4F00 0%, #B8860B 100%)' },
        }}
      >
        <ArrowBackIos />
      </IconButton>
      <Box
        ref={scrollRef}
        sx={{
          overflow: 'hidden',
          display: 'flex',
          gap: `${gap}px`,
          scrollBehavior: 'smooth',
          px: 6,
          width: `calc(${cardWidth * visibleCount}px + ${gap * (visibleCount - 1)}px)`,
        }}
      >
        {getVisibleCards()}
      </Box>
      <IconButton
        onClick={() => scroll('right')}
        sx={{
          position: 'absolute',
          right: 0,
          top: '50%',
          zIndex: 2,
          transform: 'translateY(-50%)',
          background: 'linear-gradient(135deg, #B06500 0%, #DAA520 100%)',
          color: 'white',
          boxShadow: 2,
          '&:hover': { background: 'linear-gradient(135deg, #8A4F00 0%, #B8860B 100%)' },
        }}
      >
        <ArrowForwardIos />
      </IconButton>
    </Box>
  );
}
