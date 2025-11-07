import React from 'react';
import { Box, Container, Typography, Link, Grid, Divider } from '@mui/material';
import { Create, Email, Phone, LocationOn } from '@mui/icons-material';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: 'grey.900',
                color: 'grey.300',
                py: 6,
                mt: 'auto',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    {/* Company Info */}
                    <Grid item xs={12} md={4}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <Create sx={{ color: 'secondary.main', mr: 1 }} />
                            <Typography variant="h6" color="white" fontWeight={700}>
                                StampPDF
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Professional stamp creation and PDF editing service for businesses.
                            Create custom stamps and apply them to your documents with ease.
                        </Typography>
                    </Grid>

                    {/* Quick Links */}
                    <Grid item xs={12} md={2}>
                        <Typography variant="h6" color="white" gutterBottom fontWeight={600}>
                            Product
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Link href="/stamp-creator" color="inherit" underline="hover">
                                Stamp Creator
                            </Link>
                            <Link href="/pdf-editor" color="inherit" underline="hover">
                                PDF Editor
                            </Link>
                            <Link href="/templates" color="inherit" underline="hover">
                                Templates
                            </Link>
                            <Link href="/pricing" color="inherit" underline="hover">
                                Pricing
                            </Link>
                        </Box>
                    </Grid>

                    {/* Support */}
                    <Grid item xs={12} md={2}>
                        <Typography variant="h6" color="white" gutterBottom fontWeight={600}>
                            Support
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Link href="/help" color="inherit" underline="hover">
                                Help Center
                            </Link>
                            <Link href="/contact" color="inherit" underline="hover">
                                Contact Us
                            </Link>
                            <Link href="/faq" color="inherit" underline="hover">
                                FAQ
                            </Link>
                            <Link href="/status" color="inherit" underline="hover">
                                System Status
                            </Link>
                        </Box>
                    </Grid>

                    {/* Company */}
                    <Grid item xs={12} md={2}>
                        <Typography variant="h6" color="white" gutterBottom fontWeight={600}>
                            Company
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Link href="/about" color="inherit" underline="hover">
                                About Us
                            </Link>
                            <Link href="/blog" color="inherit" underline="hover">
                                Blog
                            </Link>
                            <Link href="/careers" color="inherit" underline="hover">
                                Careers
                            </Link>
                            <Link href="/press" color="inherit" underline="hover">
                                Press
                            </Link>
                        </Box>
                    </Grid>

                    {/* Contact Info */}
                    <Grid item xs={12} md={2}>
                        <Typography variant="h6" color="white" gutterBottom fontWeight={600}>
                            Contact
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Email fontSize="small" />
                                <Typography variant="body2">
                                    support@stampdf.com
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Phone fontSize="small" />
                                <Typography variant="body2">
                                    +1 (555) 123-4567
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LocationOn fontSize="small" />
                                <Typography variant="body2">
                                    San Francisco, CA
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 4, bgcolor: 'grey.700' }} />

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 2,
                    }}
                >
                    <Typography variant="body2" color="grey.500">
                        © {currentYear} StampPDF. All rights reserved.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 3 }}>
                        <Link href="/privacy" color="grey.500" underline="hover" variant="body2">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" color="grey.500" underline="hover" variant="body2">
                            Terms of Service
                        </Link>
                        <Link href="/cookies" color="grey.500" underline="hover" variant="body2">
                            Cookie Policy
                        </Link>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;