

export const designTokens = {
  colors: {
    primary: {
      text: '#000000',
      hover: '#1f2937',
    },
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
    },
    semantic: {
      success: '#16a34a',
      error: '#dc2626',
      info: '#2563eb',
    },
    background: {
      card: '#ffffff',
      hover: '#f3f4f6',
      active: '#f3f4f6',
    },
    border: {
      default: '#d1d5db',
      light: '#e5e7eb',
    },
  },

  // ============ SPACING ============
  spacing: {
 
    baseUnit: 0.25, // 4px
    

    xs: '0.5rem',    // 8px
    sm: '0.75rem',   // 12px
    md: '1rem',      // 16px
    lg: '1.25rem',   // 20px
    xl: '1.5rem',    // 24px
    '2xl': '2rem',   // 32px
   
    tree: {
      itemPaddingBase: 4, // (rem)
      connectorOffset: 0.75, // rem
      connectorWidth: 2, // rem
      iconMargin: '0.5rem',
      nodePadding: {
        x: '0.5rem',
        y: '0.25rem',
      },
    },
  },

  // ============ TYPOGRAPHY ============
  typography: {
    fontSize: {
      xs: '0.75rem',   // 12px
      sm: '0.875rem',  // 14px
      base: '1rem',    // 16px
      lg: '1.125rem',  // 18px
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    },
  },

  // ============ BORDERS ============
  borders: {
    radius: {
      sm: '0.25rem',
      md: '0.5rem',
      lg: '0.75rem',
      full: '9999px',
    },
    width: {
      thin: '1px',
      default: '1px',
      thick: '2px',
    },
  },

  // ============ SHADOWS ============
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  },

  // ============ TRANSITIONS ============
  transitions: {
    duration: {
      fast: '100ms',
      normal: '150ms',
      slow: '300ms',
    },
    easing: {
      default: 'ease-in-out',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
    },
  },

  // ============ SIZES ============
  sizes: {
    icon: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
    },
    button: {
      sm: '2rem',   // 32px
      md: '2.5rem', // 40px
      lg: '3rem',   // 48px
    },
    container: {
      maxWidth: '42rem', // 672px (max-w-2xl)
      treeHeight: '500px',
    },
  },

  // ============ Z-INDEX ============
  zIndex: {
    base: 0,
    dropdown: 10,
    overlay: 50,
    modal: 100,
    tooltip: 200,
  },

  // ============ COMPONENT-SPECIFIC ============
  components: {
    header: {
      iconSpacing: '-0.125rem', // -space-x-0.5
      dividerColor: '#6b7280',
    },
    treeItem: {
      connectorColor: '#d1d5db',
      circleSize: '0.375rem', // 6px (1.5 * 4px)
      hoverBg: '#f3f4f6',
      activeBg: '#f3f4f6',
      expandTransition: 384, 
    },
    pagination: {
      iconHoverColor: '#4b5563',
      activeTextColor: '#000000',
      spacing: '0.25rem',
    },
    actionButtons: {
      size: '2rem',
      spacing: '0.5rem',
      borderColor: '#d1d5db',
      hoverBg: '#cececeff'
    },
  },
} as const;
