import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Menu,
    MenuItem,
    useMediaQuery,
    useTheme,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
} from '@mui/material';
import { Menu as MenuIcon, Create, PictureAsPdf, Collections, Dashboard } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

    const navigationItems = [
        { label: 'Home', path: '/', icon: null },
        { label: 'Stamp Creator', path: '/stamp-creator', icon: <Create /> },
        { label: 'PDF Editor', path: '/pdf-editor', icon: <PictureAsPdf /> },
        { label: 'Templates', path: '/templates', icon: <Collections /> },
    ];

    const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setUserMenuAnchor(event.currentTarget);
    };

    const handleUserMenuClose = () => {
        setUserMenuAnchor(null);
    };

    const handleLogout = () => {
        // TODO: Implement logout logic
        handleUserMenuClose();
        navigate('/');
    };

    const renderDesktopNavigation = () => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {navigationItems.map((item) => (
                <Button
                    key={item.path}
                    component={Link}
                    to={item.path}
                    color="inherit"
                    startIcon={item.icon}
                    sx={{
                        '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                    }}
                >
                    {item.label}
                </Button>
            ))}
        </Box>
    );

    const renderMobileNavigation = () => (
        <>
            <IconButton
                color="inherit"
                edge="start"
                onClick={() => setMobileMenuOpen(true)}
                sx={{ mr: 2 }}
            >
                <MenuIcon />
            </IconButton>

            <Drawer
                anchor="left"
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
            >
                <Box sx={{ width: 250, pt: 2 }}>
                    <List>
                        {navigationItems.map((item) => (
                            <ListItem key={item.path} disablePadding>
                                <ListItemButton
                                    component={Link}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.icon && (
                                        <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>
                                            {item.icon}
                                        </Box>
                                    )}
                                    <ListItemText primary={item.label} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    );

    return (
        <AppBar position="sticky" elevation={1}>
            <Toolbar>
                <Typography
                    variant="h6"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 0,
                        mr: 4,
                        textDecoration: 'none',
                        color: 'inherit',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                    }}
                >
                    <Create sx={{ color: theme.palette.secondary.main }} />
                    StampPDF
                </Typography>

                {isMobile ? renderMobileNavigation() : renderDesktopNavigation()}

                <Box sx={{ flexGrow: 1 }} />

                {/* User Menu - TODO: Show when authenticated */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Button
                        component={Link}
                        to="/login"
                        color="inherit"
                        variant="outlined"
                        sx={{ mr: 1 }}
                    >
                        Login
                    </Button>
                    <Button
                        component={Link}
                        to="/register"
                        color="secondary"
                        variant="contained"
                    >
                        Get Started
                    </Button>
                </Box>

                {/* Authenticated User Menu - TODO: Show when authenticated */}
                {false && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton
                            onClick={handleUserMenuOpen}
                            sx={{ ml: 1 }}
                        >
                            <Dashboard />
                        </IconButton>
                        <Menu
                            anchorEl={userMenuAnchor}
                            open={Boolean(userMenuAnchor)}
                            onClose={handleUserMenuClose}
                        >
                            <MenuItem component={Link} to="/dashboard" onClick={handleUserMenuClose}>
                                Dashboard
                            </MenuItem>
                            <MenuItem onClick={handleLogout}>
                                Logout
                            </MenuItem>
                        </Menu>
                    </Box>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Header;