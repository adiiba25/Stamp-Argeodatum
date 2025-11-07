import React from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    CardActions,
    Chip,
    Avatar,
    useTheme,
} from '@mui/material';
import {
    Create,
    PictureAsPdf,
    Collections,
    CheckCircle,
    ArrowForward,
    Star,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
    const theme = useTheme();

    const features = [
        {
            icon: <Create sx={{ fontSize: 40, color: theme.palette.primary.main }} />,
            title: 'Stamp Creator',
            description: 'Design custom stamps with text, images, and professional styling. Choose from various shapes and colors.',
            path: '/stamp-creator',
            color: theme.palette.primary.main,
        },
        {
            icon: <PictureAsPdf sx={{ fontSize: 40, color: theme.palette.secondary.main }} />,
            title: 'PDF Editor',
            description: 'Upload PDFs and apply your custom stamps. Add annotations, text overlays, and edit documents professionally.',
            path: '/pdf-editor',
            color: theme.palette.secondary.main,
        },
        {
            icon: <Collections sx={{ fontSize: 40, color: theme.palette.success.main }} />,
            title: 'Template Gallery',
            description: 'Browse pre-designed templates or save your creations. Professional stamps for business use.',
            path: '/templates',
            color: theme.palette.success.main,
        },
    ];

    const benefits = [
        'Professional stamp designs',
        'High-resolution PDF processing',
        'Secure file handling',
        'No software installation required',
        'Works on any device',
        'Fast processing',
    ];

    return (
        <Box>
            {/* Hero Section */}
            <Box
                sx={{
                    bgcolor: 'background.paper',
                    py: { xs: 8, md: 12 },
                    background: `linear-gradient(135deg, ${theme.palette.primary.light}15 0%, ${theme.palette.secondary.light}15 100%)`,
                }}
            >
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                                    fontWeight: 700,
                                    mb: 2,
                                    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                    backgroundClip: 'text',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Create Professional Stamps & Edit PDFs
                            </Typography>
                            <Typography variant="h5" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                                Design custom stamps and apply them to your PDF documents with our professional
                                stamp creation and PDF editing service. Perfect for businesses and professionals.
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <Button
                                    component={Link}
                                    to="/stamp-creator"
                                    variant="contained"
                                    size="large"
                                    startIcon={<Create />}
                                    sx={{
                                        px: 4,
                                        py: 1.5,
                                        fontSize: '1.1rem',
                                        borderRadius: 2,
                                        boxShadow: 3,
                                        '&:hover': {
                                            boxShadow: 6,
                                            transform: 'translateY(-2px)',
                                        },
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    Start Creating
                                </Button>
                                <Button
                                    component={Link}
                                    to="/pdf-editor"
                                    variant="outlined"
                                    size="large"
                                    startIcon={<PictureAsPdf />}
                                    sx={{
                                        px: 4,
                                        py: 1.5,
                                        fontSize: '1.1rem',
                                        borderRadius: 2,
                                        borderWidth: 2,
                                        '&:hover': {
                                            borderWidth: 2,
                                            boxShadow: 3,
                                        },
                                    }}
                                >
                                    Edit PDF
                                </Button>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    height: 400,
                                    bgcolor: 'grey.100',
                                    borderRadius: 4,
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}
                            >
                                <Typography variant="h6" color="text.secondary">
                                    [Hero Image Placeholder]
                                </Typography>
                                {/* TODO: Add hero illustration */}
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Features Section */}
            <Box sx={{ py: { xs: 8, md: 12 } }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: 'center', mb: 8 }}>
                        <Typography variant="h2" sx={{ mb: 2, fontWeight: 700 }}>
                            Powerful Features for Professional Results
                        </Typography>
                        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                            Everything you need to create professional stamps and edit PDFs with ease
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        {features.map((feature, index) => (
                            <Grid item xs={12} md={4} key={index}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-8px)',
                                            boxShadow: 6,
                                        },
                                    }}
                                >
                                    <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 4 }}>
                                        <Box sx={{ mb: 3 }}>
                                            {feature.icon}
                                        </Box>
                                        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body1" color="text.secondary">
                                            {feature.description}
                                        </Typography>
                                    </CardContent>
                                    <CardActions sx={{ justifyContent: 'center', pb: 3 }}>
                                        <Button
                                            component={Link}
                                            to={feature.path}
                                            variant="contained"
                                            endIcon={<ArrowForward />}
                                            sx={{
                                                bgcolor: feature.color,
                                                '&:hover': {
                                                    bgcolor: feature.color,
                                                    opacity: 0.9,
                                                },
                                            }}
                                        >
                                            Get Started
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Benefits Section */}
            <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'grey.50' }}>
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Typography variant="h2" sx={{ mb: 4, fontWeight: 700 }}>
                                Why Choose StampPDF?
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                {benefits.map((benefit, index) => (
                                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <CheckCircle sx={{ color: 'success.main' }} />
                                        <Typography variant="h6">{benefit}</Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    height: 300,
                                    bgcolor: 'grey.200',
                                    borderRadius: 4,
                                }}
                            >
                                <Typography variant="h6" color="text.secondary">
                                    [Benefits Illustration]
                                </Typography>
                                {/* TODO: Add benefits illustration */}
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* CTA Section */}
            <Box sx={{ py: { xs: 8, md: 12 }, textAlign: 'center' }}>
                <Container maxWidth="md">
                    <Typography variant="h2" sx={{ mb: 4, fontWeight: 700 }}>
                        Ready to Create Professional Stamps?
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 6 }}>
                        Join thousands of professionals who trust StampPDF for their stamp creation and PDF editing needs.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button
                            component={Link}
                            to="/register"
                            variant="contained"
                            size="large"
                            sx={{
                                px: 6,
                                py: 2,
                                fontSize: '1.2rem',
                                borderRadius: 3,
                                boxShadow: 4,
                                '&:hover': {
                                    boxShadow: 6,
                                    transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            Get Started Free
                        </Button>
                        <Button
                            component={Link}
                            to="/templates"
                            variant="outlined"
                            size="large"
                            startIcon={<Collections />}
                            sx={{
                                px: 6,
                                py: 2,
                                fontSize: '1.2rem',
                                borderRadius: 3,
                                borderWidth: 2,
                            }}
                        >
                            Browse Templates
                        </Button>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default HomePage;