import React from 'react';
import {
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Box,
    Chip,
    LinearProgress,
    Avatar,
    useTheme,
} from '@mui/material';
import {
    Create,
    PictureAsPdf,
    Collections,
    Download,
    History,
    Star,
    TrendingUp,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const DashboardPage: React.FC = () => {
    const theme = useTheme();

    // Mock user data
    const userStats = {
        stampsCreated: 12,
        pdfsEdited: 8,
        templatesUsed: 5,
        downloads: 45,
    };

    const recentProjects = [
        {
            id: '1',
            name: 'Business Approval Stamp',
            type: 'stamp',
            lastModified: '2 hours ago',
            status: 'completed',
        },
        {
            id: '2',
            name: 'Contract Review.pdf',
            type: 'pdf',
            lastModified: '1 day ago',
            status: 'completed',
        },
        {
            id: '3',
            name: 'Legal Document Stamp',
            type: 'stamp',
            lastModified: '3 days ago',
            status: 'draft',
        },
    ];

    const quickActions = [
        {
            title: 'Create New Stamp',
            description: 'Design a custom stamp from scratch',
            icon: <Create sx={{ fontSize: 40, color: theme.palette.primary.main }} />,
            path: '/stamp-creator',
            color: theme.palette.primary.main,
        },
        {
            title: 'Edit PDF',
            description: 'Upload and edit a PDF document',
            icon: <PictureAsPdf sx={{ fontSize: 40, color: theme.palette.secondary.main }} />,
            path: '/pdf-editor',
            color: theme.palette.secondary.main,
        },
        {
            title: 'Browse Templates',
            description: 'Choose from pre-made templates',
            icon: <Collections sx={{ fontSize: 40, color: theme.palette.success.main }} />,
            path: '/templates',
            color: theme.palette.success.main,
        },
    ];

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography variant="h3" sx={{ mb: 4, fontWeight: 700 }}>
                Dashboard
            </Typography>

            {/* Welcome Section */}
            <Box sx={{ mb: 6, p: 4, bgcolor: 'primary.light', borderRadius: 2, color: 'primary.contrastText' }}>
                <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
                    Welcome back!
                </Typography>
                <Typography variant="h6">
                    Ready to create professional stamps and edit PDFs? Let's get started.
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 6 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Create sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                {userStats.stampsCreated}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Stamps Created
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <PictureAsPdf sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                {userStats.pdfsEdited}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                PDFs Edited
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Collections sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                {userStats.templatesUsed}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Templates Used
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Download sx={{ fontSize: 48, color: 'info.main', mb: 2 }} />
                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                {userStats.downloads}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Downloads
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Quick Actions */}
            <Box sx={{ mb: 6 }}>
                <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
                    Quick Actions
                </Typography>
                <Grid container spacing={3}>
                    {quickActions.map((action, index) => (
                        <Grid item xs={12} md={4} key={index}>
                            <Card
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: 6,
                                    },
                                }}
                            >
                                <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 4 }}>
                                    {action.icon}
                                    <Typography variant="h5" sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
                                        {action.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {action.description}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ justifyContent: 'center', pb: 3 }}>
                                    <Button
                                        component={Link}
                                        to={action.path}
                                        variant="contained"
                                        sx={{
                                            bgcolor: action.color,
                                            '&:hover': {
                                                bgcolor: action.color,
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
            </Box>

            {/* Recent Projects */}
            <Box sx={{ mb: 6 }}>
                <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
                    Recent Projects
                </Typography>
                <Card>
                    <CardContent>
                        {recentProjects.map((project, index) => (
                            <Box
                                key={project.id}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    py: 2,
                                    borderBottom: index < recentProjects.length - 1 ? 1 : 0,
                                    borderColor: 'divider',
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Avatar sx={{ bgcolor: project.type === 'stamp' ? 'primary.main' : 'secondary.main' }}>
                                        {project.type === 'stamp' ? <Create /> : <PictureAsPdf />}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 500 }}>
                                            {project.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Modified {project.lastModified}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Chip
                                        label={project.status}
                                        color={project.status === 'completed' ? 'success' : 'warning'}
                                        size="small"
                                    />
                                    <Button size="small" variant="outlined">
                                        Open
                                    </Button>
                                </Box>
                            </Box>
                        ))}
                    </CardContent>
                    <CardActions sx={{ justifyContent: 'center' }}>
                        <Button startIcon={<History />}>
                            View All Projects
                        </Button>
                    </CardActions>
                </Card>
            </Box>

            {/* Usage Stats */}
            <Box>
                <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
                    Usage Overview
                </Typography>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                    Monthly Usage
                                </Typography>
                                <Box sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography variant="body2">Stamps Created</Typography>
                                        <Typography variant="body2">12/50</Typography>
                                    </Box>
                                    <LinearProgress variant="determinate" value={24} sx={{ height: 8, borderRadius: 4 }} />
                                </Box>
                                <Box sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography variant="body2">PDFs Edited</Typography>
                                        <Typography variant="body2">8/25</Typography>
                                    </Box>
                                    <LinearProgress variant="determinate" value={32} sx={{ height: 8, borderRadius: 4 }} />
                                </Box>
                                <Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography variant="body2">Storage Used</Typography>
                                        <Typography variant="body2">2.4GB/10GB</Typography>
                                    </Box>
                                    <LinearProgress variant="determinate" value={24} sx={{ height: 8, borderRadius: 4 }} />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                    Achievements
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Star sx={{ color: 'warning.main' }} />
                                        <Typography variant="body2">First Stamp Created</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <TrendingUp sx={{ color: 'success.main' }} />
                                        <Typography variant="body2">10 PDFs Edited</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, opacity: 0.5 }}>
                                        <Collections sx={{ color: 'info.main' }} />
                                        <Typography variant="body2">Create 5 Templates (2 remaining)</Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </Container>
    );
};

export default DashboardPage;