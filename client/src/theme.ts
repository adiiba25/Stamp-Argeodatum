import { createTheme } from '@mui/material/styles';

// Design system colors based on specifications
const colors = {
    primary: {
        main: '#1E40AF', // Professional blue
        light: '#3B82F6',
        dark: '#1E3A8A',
        contrastText: '#FFFFFF',
    },
    secondary: {
        main: '#DC2626', // Stamp red
        light: '#EF4444',
        dark: '#B91C1C',
        contrastText: '#FFFFFF',
    },
    success: {
        main: '#10B981',
        light: '#34D399',
        dark: '#059669',
        contrastText: '#FFFFFF',
    },
    warning: {
        main: '#F59E0B',
        light: '#FCD34D',
        dark: '#D97706',
        contrastText: '#000000',
    },
    error: {
        main: '#EF4444',
        light: '#F87171',
        dark: '#DC2626',
        contrastText: '#FFFFFF',
    },
    info: {
        main: '#3B82F6',
        light: '#60A5FA',
        dark: '#2563EB',
        contrastText: '#FFFFFF',
    },
    grey: {
        50: '#F9FAFB',
        100: '#F3F4F6',
        200: '#E5E7EB',
        300: '#D1D5DB',
        400: '#9CA3AF',
        500: '#6B7280',
        600: '#4B5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
    },
};

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: colors.primary,
        secondary: colors.secondary,
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        info: colors.info,
        grey: colors.grey,
        background: {
            default: '#FFFFFF',
            paper: '#F9FAFB',
        },
        text: {
            primary: '#111827',
            secondary: '#6B7280',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: '2.25rem', // 36px
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: '-0.025em',
        },
        h2: {
            fontSize: '1.875rem', // 30px
            fontWeight: 700,
            lineHeight: 1.25,
            letterSpacing: '-0.025em',
        },
        h3: {
            fontSize: '1.5rem', // 24px
            fontWeight: 600,
            lineHeight: 1.333,
            letterSpacing: '-0.025em',
        },
        h4: {
            fontSize: '1.25rem', // 20px
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: '-0.025em',
        },
        h5: {
            fontSize: '1.125rem', // 18px
            fontWeight: 600,
            lineHeight: 1.444,
            letterSpacing: '-0.025em',
        },
        h6: {
            fontSize: '1rem', // 16px
            fontWeight: 600,
            lineHeight: 1.5,
            letterSpacing: '-0.025em',
        },
        body1: {
            fontSize: '1rem', // 16px
            lineHeight: 1.5,
            letterSpacing: '0.00938em',
        },
        body2: {
            fontSize: '0.875rem', // 14px
            lineHeight: 1.428,
            letterSpacing: '0.01071em',
        },
        button: {
            fontSize: '0.875rem', // 14px
            fontWeight: 500,
            lineHeight: 1.75,
            letterSpacing: '0.02857em',
            textTransform: 'none' as const,
        },
        caption: {
            fontSize: '0.75rem', // 12px
            lineHeight: 1.666,
            letterSpacing: '0.03333em',
        },
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '8px 16px',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                    },
                },
                contained: {
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
                    border: '1px solid #E5E7EB',
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 8,
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#FFFFFF',
                    color: '#111827',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                },
            },
        },
    },
    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            md: 900,
            lg: 1200,
            xl: 1536,
        },
    },
});

export default theme;