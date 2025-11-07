import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    TextField,
    InputAdornment,
    Tabs,
    Tab,
    useTheme,
    Avatar,
    Rating,
    IconButton,
} from '@mui/material';
import {
    Search,
    Favorite,
    FavoriteBorder,
    Download,
    Create,
    Business,
    Gavel,
    Person,
    Star,
} from '@mui/icons-material';

interface Template {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
    rating: number;
    downloads: number;
    isFavorite: boolean;
    author: string;
    tags: string[];
}

const TemplateGalleryPage: React.FC = () => {
    const theme = useTheme();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    // Mock template data
    const templates: Template[] = [
        {
            id: '1',
            name: 'Business Approved',
            category: 'business',
            description: 'Professional approval stamp for business documents',
            image: '/api/placeholder/200/150',
            rating: 4.5,
            downloads: 1250,
            isFavorite: false,
            author: 'StampMaster',
            tags: ['approved', 'business', 'professional'],
        },
        {
            id: '2',
            name: 'Legal Document',
            category: 'legal',
            description: 'Official legal document stamp with notary elements',
            image: '/api/placeholder/200/150',
            rating: 4.8,
            downloads: 890,
            isFavorite: false,
            author: 'LegalPro',
            tags: ['legal', 'notary', 'official'],
        },
        {
            id: '3',
            name: 'Personal Signature',
            category: 'personal',
            description: 'Elegant personal signature stamp for letters',
            image: '/api/placeholder/200/150',
            rating: 4.2,
            downloads: 567,
            isFavorite: false,
            author: 'DesignStudio',
            tags: ['personal', 'signature', 'elegant'],
        },
        {
            id: '4',
            name: 'Company Logo',
            category: 'business',
            description: 'Custom company logo stamp with brand colors',
            image: '/api/placeholder/200/150',
            rating: 4.7,
            downloads: 2100,
            isFavorite: false,
            author: 'BrandExpert',
            tags: ['logo', 'brand', 'company'],
        },
        {
            id: '5',
            name: 'Confidential',
            category: 'legal',
            description: 'Confidential document stamp with security elements',
            image: '/api/placeholder/200/150',
            rating: 4.6,
            downloads: 1450,
            isFavorite: false,
            author: 'SecureDocs',
            tags: ['confidential', 'security', 'legal'],
        },
        {
            id: '6',
            name: 'Holiday Card',
            category: 'personal',
            description: 'Festive holiday greeting stamp with decorative elements',
            image: '/api/placeholder/200/150',
            rating: 4.3,
            downloads: 780,
            isFavorite: false,
            author: 'HolidayDesigns',
            tags: ['holiday', 'festive', 'decorative'],
        },
    ];

    const categories = [
        { id: 'all', label: 'All Templates', icon: undefined },
        { id: 'business', label: 'Business', icon: <Business /> },
        { id: 'legal', label: 'Legal', icon: <Gavel /> },
        { id: 'personal', label: 'Personal', icon: <Person /> },
    ];

    const handleCategoryChange = (_event: React.SyntheticEvent, newValue: string) => {
        setSelectedCategory(newValue);
    };

    const handleFavoriteToggle = (templateId: string) => {
        setFavorites(prev => {
            const newFavorites = new Set(prev);
            if (newFavorites.has(templateId)) {
                newFavorites.delete(templateId);
            } else {
                newFavorites.add(templateId);
            }
            return newFavorites;
        });
    };

    const filteredTemplates = templates.filter(template => {
        const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
        const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography variant="h3" sx={{ mb: 2, fontWeight: 700, textAlign: 'center' }}>
                Template Gallery
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4, textAlign: 'center' }}>
                Choose from professionally designed stamp templates or create your own
            </Typography>

            {/* Search and Filters */}
            <Box sx={{ mb: 4 }}>
                <Grid container spacing={3} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            placeholder="Search templates..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Tabs
                            value={selectedCategory}
                            onChange={handleCategoryChange}
                            variant="scrollable"
                            scrollButtons="auto"
                            sx={{
                                '& .MuiTab-root': {
                                    minHeight: 48,
                                    textTransform: 'none',
                                },
                            }}
                        >
                            {categories.map((category) => (
                                <Tab
                                    key={category.id}
                                    value={category.id}
                                    label={category.label}
                                    icon={category.icon}
                                    iconPosition="start"
                                />
                            ))}
                        </Tabs>
                    </Grid>
                </Grid>
            </Box>

            {/* Templates Grid */}
            <Grid container spacing={3}>
                {filteredTemplates.map((template) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={template.id}>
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
                            <Box
                                sx={{
                                    height: 150,
                                    bgcolor: 'grey.100',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                }}
                            >
                                <Typography variant="body2" color="text.secondary">
                                    [Template Preview]
                                </Typography>
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: 8,
                                        right: 8,
                                        display: 'flex',
                                        gap: 1,
                                    }}
                                >
                                    <IconButton
                                        size="small"
                                        onClick={() => handleFavoriteToggle(template.id)}
                                        sx={{
                                            bgcolor: 'rgba(255, 255, 255, 0.9)',
                                            '&:hover': { bgcolor: 'rgba(255, 255, 255, 1)' },
                                        }}
                                    >
                                        {favorites.has(template.id) ? (
                                            <Favorite sx={{ color: 'error.main' }} />
                                        ) : (
                                            <FavoriteBorder />
                                        )}
                                    </IconButton>
                                </Box>
                            </Box>

                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                                    {template.name}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                    {template.description}
                                </Typography>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <Rating value={template.rating} readOnly size="small" />
                                    <Typography variant="body2" color="text.secondary">
                                        ({template.rating})
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <Download sx={{ fontSize: 16, color: 'text.secondary' }} />
                                    <Typography variant="body2" color="text.secondary">
                                        {template.downloads} downloads
                                    </Typography>
                                </Box>

                                <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                                    {template.tags.slice(0, 3).map((tag) => (
                                        <Chip
                                            key={tag}
                                            label={tag}
                                            size="small"
                                            variant="outlined"
                                            sx={{ fontSize: '0.75rem' }}
                                        />
                                    ))}
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Avatar sx={{ width: 24, height: 24 }}>
                                        {template.author[0]}
                                    </Avatar>
                                    <Typography variant="body2" color="text.secondary">
                                        by {template.author}
                                    </Typography>
                                </Box>
                            </CardContent>

                            <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                                <Button size="small" startIcon={<Create />}>
                                    Customize
                                </Button>
                                <Button size="small" variant="contained" startIcon={<Download />}>
                                    Use Template
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {filteredTemplates.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        No templates found matching your criteria
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Try adjusting your search or browse all categories
                    </Typography>
                </Box>
            )}

            {/* Create Custom Template CTA */}
            <Box
                sx={{
                    mt: 8,
                    p: 4,
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    borderRadius: 2,
                    textAlign: 'center',
                }}
            >
                <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
                    Create Your Own Template
                </Typography>
                <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                    Design a custom stamp template and share it with the community
                </Typography>
                <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    startIcon={<Create />}
                    sx={{
                        bgcolor: 'secondary.main',
                        color: 'secondary.contrastText',
                        '&:hover': {
                            bgcolor: 'secondary.dark',
                        },
                    }}
                >
                    Start Creating
                </Button>
            </Box>
        </Container>
    );
};

export default TemplateGalleryPage;