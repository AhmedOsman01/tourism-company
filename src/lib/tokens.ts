// src/lib/tokens.ts

export const tokens = {
  color: {
    brand: {
      primary:   'hsl(var(--brand-primary))',   // Majestic Gold
      secondary: 'hsl(var(--brand-secondary))', // Deep Nile Navy
      accent:    'hsl(var(--brand-accent))',    // Desert Amber
    },
    surface: {
      base:    'hsl(var(--surface-base))',    // Off-white / Deep Slate
      raised:  'hsl(var(--surface-raised))',
      overlay: 'hsl(var(--surface-overlay))',
    },
    text: {
      primary:   'hsl(var(--text-primary))',
      secondary: 'hsl(var(--text-secondary))',
      muted:     'hsl(var(--text-muted))',
      inverse:   'hsl(var(--text-inverse))',
    },
    semantic: {
      success: 'hsl(142 76% 36%)',
      warning: 'hsl(38 92% 50%)',
      error:   'hsl(0 84% 60%)',
      info:    'hsl(199 89% 48%)',
    },
  },
  
  typography: {
    fontDisplay: 'var(--font-cairo)', // Display for Majestic feel
    fontBody:    'var(--font-inter)', // Clarity for details
    
    scale: {
      'display-2xl': 'clamp(3.5rem, 10vw, 8rem)',
      'display-xl':  'clamp(2.5rem, 6vw, 5rem)',
      'display-lg':  'clamp(2rem, 5vw, 3.5rem)',
      'heading-xl':  '2.25rem',
      'heading-lg':  '1.75rem',
      'heading-md':  '1.5rem',
      'body-lg':     '1.125rem',
      'body-md':     '1rem',
      'body-sm':     '0.875rem',
      'label':       '0.75rem',
    },
  },

  spacing: {
    base: '0.5rem',
    scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128],
  },

  motion: {
    // Premium Brand Personality: Weighted, graceful, gravity
    majestic: { type: 'spring', stiffness: 100, damping: 20 }, 
    smooth:   { type: 'spring', stiffness: 200, damping: 25 },
    snappy:   { type: 'spring', stiffness: 500, damping: 30 },
    duration: { fast: 0.2, base: 0.4, slow: 0.7, xslow: 1.2 },
    ease: {
      out:     [0.22, 1, 0.36, 1], // expo out
      inOut:   [0.76, 0, 0.24, 1], // expo in-out
    },
  },
  
  radius: {
    none: '0px',
    sm:   '0.375rem',
    md:   '0.5rem',
    lg:   '1rem',
    xl:   '1.5rem',
    '2xl':'2.5rem',
    full: '9999px',
  },
} as const;
