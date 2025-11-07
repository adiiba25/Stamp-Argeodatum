import React, { useState, useRef } from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Paper,
    TextField,
    IconButton,
    Tooltip,
    Divider,
    Card,
    CardContent,
    useTheme,
} from '@mui/material';
import {
    Undo,
    Redo,
    Save,
    Download,
    ColorLens,
    TextFields,
    Image,
    FormatShapes,
    ZoomIn,
    ZoomOut,
    Restore,
} from '@mui/icons-material';
import { HexColorPicker } from 'react-colorful';

const StampCreatorPage: React.FC = () => {
    const theme = useTheme();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [selectedTool, setSelectedTool] = useState<string>('text');
    const [selectedColor, setSelectedColor] = useState('#1E40AF');
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [textInput, setTextInput] = useState('');
    const [fontSize, setFontSize] = useState(24);
    const [zoom, setZoom] = useState(1);

    const tools = [
        { id: 'text', icon: <TextFields />, label: 'Text', color: theme.palette.primary.main },
        { id: 'shape', icon: <FormatShapes />, label: 'Shape', color: theme.palette.secondary.main },
        { id: 'image', icon: <Image />, label: 'Image', color: theme.palette.success.main },
        { id: 'color', icon: <ColorLens />, label: 'Color', color: selectedColor },
    ];

    const handleToolSelect = (toolId: string) => {
        setSelectedTool(toolId);
        if (toolId === 'color') {
            setShowColorPicker(!showColorPicker);
        } else {
            setShowColorPicker(false);
        }
    };

    const handleZoom = (direction: 'in' | 'out' | 'reset') => {
        if (direction === 'in' && zoom < 3) {
            setZoom(prev => prev + 0.25);
        } else if (direction === 'out' && zoom > 0.25) {
            setZoom(prev => prev - 0.25);
        } else if (direction === 'reset') {
            setZoom(1);
        }
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography variant="h3" sx={{ mb: 4, fontWeight: 700, textAlign: 'center' }}>
                Stamp Creator
            </Typography>

            <Grid container spacing={3}>
                {/* Toolbar */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                            {/* Tools */}
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                {tools.map((tool) => (
                                    <Tooltip key={tool.id} title={tool.label}>
                                        <IconButton
                                            onClick={() => handleToolSelect(tool.id)}
                                            sx={{
                                                bgcolor: selectedTool === tool.id ? 'grey.100' : 'transparent',
                                                color: tool.color,
                                                '&:hover': {
                                                    bgcolor: 'grey.100',
                                                },
                                            }}
                                        >
                                            {tool.icon}
                                        </IconButton>
                                    </Tooltip>
                                ))}
                            </Box>

                            <Divider orientation="vertical" flexItem />

                            {/* Actions */}
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Tooltip title="Undo">
                                    <IconButton>
                                        <Undo />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Redo">
                                    <IconButton>
                                        <Redo />
                                    </IconButton>
                                </Tooltip>
                            </Box>

                            <Divider orientation="vertical" flexItem />

                            {/* Zoom Controls */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Tooltip title="Zoom Out">
                                    <IconButton onClick={() => handleZoom('out')}>
                                        <ZoomOut />
                                    </IconButton>
                                </Tooltip>
                                <Typography variant="body2" sx={{ minWidth: 60, textAlign: 'center' }}>
                                    {Math.round(zoom * 100)}%
                                </Typography>
                                <Tooltip title="Zoom In">
                                    <IconButton onClick={() => handleZoom('in')}>
                                        <ZoomIn />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Reset Zoom">
                                    <IconButton onClick={() => handleZoom('reset')}>
                                        <Restore />
                                    </IconButton>
                                </Tooltip>
                            </Box>

                            <Box sx={{ flexGrow: 1 }} />

                            {/* Save/Download */}
                            <Button startIcon={<Save />} variant="outlined">
                                Save Stamp
                            </Button>
                            <Button startIcon={<Download />} variant="contained">
                                Download
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Main Canvas Area */}
                <Grid item xs={12} lg={8}>
                    <Paper
                        sx={{
                            height: 600,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: 'grey.50',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        <canvas
                            ref={canvasRef}
                            width={800}
                            height={400}
                            style={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                border: '2px dashed #D1D5DB',
                                borderRadius: 8,
                                backgroundColor: 'white',
                                transform: `scale(${zoom})`,
                                transformOrigin: 'center',
                            }}
                        />
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                                position: 'absolute',
                                bottom: 16,
                                left: 16,
                                bgcolor: 'rgba(255, 255, 255, 0.9)',
                                px: 2,
                                py: 1,
                                borderRadius: 1,
                            }}
                        >
                            Click to start designing your stamp
                        </Typography>
                    </Paper>
                </Grid>

                {/* Properties Panel */}
                <Grid item xs={12} lg={4}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                                Properties
                            </Typography>

                            {/* Color Picker */}
                            {showColorPicker && (
                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="subtitle2" sx={{ mb: 2 }}>
                                        Select Color
                                    </Typography>
                                    <HexColorPicker
                                        color={selectedColor}
                                        onChange={setSelectedColor}
                                        style={{ width: '100%', height: 120 }}
                                    />
                                    <TextField
                                        fullWidth
                                        size="small"
                                        value={selectedColor}
                                        onChange={(e) => setSelectedColor(e.target.value)}
                                        sx={{ mt: 1 }}
                                    />
                                </Box>
                            )}

                            {/* Text Properties */}
                            {selectedTool === 'text' && (
                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="subtitle2" sx={{ mb: 2 }}>
                                        Text Properties
                                    </Typography>
                                    <TextField
                                        fullWidth
                                        label="Text Content"
                                        value={textInput}
                                        onChange={(e) => setTextInput(e.target.value)}
                                        sx={{ mb: 2 }}
                                    />
                                    <TextField
                                        fullWidth
                                        type="number"
                                        label="Font Size"
                                        value={fontSize}
                                        onChange={(e) => setFontSize(Number(e.target.value))}
                                        inputProps={{ min: 8, max: 72 }}
                                    />
                                </Box>
                            )}

                            {/* Shape Properties */}
                            {selectedTool === 'shape' && (
                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="subtitle2" sx={{ mb: 2 }}>
                                        Shape Properties
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                        {['circle', 'rectangle', 'triangle', 'star'].map((shape) => (
                                            <Button
                                                key={shape}
                                                variant="outlined"
                                                size="small"
                                                sx={{ textTransform: 'capitalize' }}
                                            >
                                                {shape}
                                            </Button>
                                        ))}
                                    </Box>
                                </Box>
                            )}

                            {/* Image Properties */}
                            {selectedTool === 'image' && (
                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="subtitle2" sx={{ mb: 2 }}>
                                        Image Upload
                                    </Typography>
                                    <Button variant="outlined" component="label" fullWidth>
                                        Choose Image
                                        <input type="file" hidden accept="image/*" />
                                    </Button>
                                </Box>
                            )}

                            {/* Stamp Templates */}
                            <Box sx={{ mt: 4 }}>
                                <Typography variant="subtitle2" sx={{ mb: 2 }}>
                                    Quick Templates
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                    {['Business', 'Legal', 'Personal', 'Custom'].map((template) => (
                                        <Button
                                            key={template}
                                            variant="outlined"
                                            size="small"
                                            sx={{ textTransform: 'capitalize' }}
                                        >
                                            {template}
                                        </Button>
                                    ))}
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
};

export default StampCreatorPage;