import React from 'react';
import {
    Container,
    Typography,
    Button,
    Box,
    Paper,
} from '@mui/material';
import { Home, ArrowBack } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <Container component="main" maxWidth="md" sx={{ py: 12 }}>
            <Paper
                elevation={3}
                sx={{
                    p: 6,
                    textAlign: 'center',
                    borderRadius: 2,
                }}
            >
                <Typography
                    variant="h1"
                    sx={{
                        fontSize: '8rem',
                        fontWeight: 700,
                        color: 'primary.main',
                        mb: 2,
                        lineHeight: 1,
                    }}
                >
                    404
                </Typography>

                <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
                    Page Not Found
                </Typography>

                <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
                    The page you're looking for doesn't exist or has been moved.
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button
                        component={Link}
                        to="/"
                        variant="contained"
                        size="large"
                        startIcon={<Home />}
                        sx={{ px: 4, py: 1.5 }}
                    >
                        Go Home
                    </Button>

                    <Button
                        onClick={() => navigate(-1)}
                        variant="outlined"
                        size="large"
                        startIcon={<ArrowBack />}
                        sx={{ px: 4, py: 1.5 }}
                    >
                        Go Back
                    </Button>
                </Box>

                <Box sx={{ mt: 6, p: 3, bgcolor: 'grey.50', borderRadius: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                        If you believe this is an error, please contact our support team.
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
};

export default NotFoundPage;