import React, { useState, useRef } from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Paper,
    Card,
    CardContent,
    IconButton,
    Tooltip,
    LinearProgress,
    Chip,
    useTheme,
} from '@mui/material';
import {
    CloudUpload,
    PictureAsPdf,
    Create,
    Undo,
    Redo,
    Download,
    ZoomIn,
    ZoomOut,
    Restore,
    Collections,
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';

const PDFEditorPage: React.FC = () => {
    const theme = useTheme();
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [zoom, setZoom] = useState(1);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'application/pdf': ['.pdf'],
        },
        maxFiles: 1,
        onDrop: (acceptedFiles) => {
            if (acceptedFiles.length > 0) {
                setUploadedFile(acceptedFiles[0]);
            }
        },
    });

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setUploadedFile(file);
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

    const handleDownload = () => {
        // TODO: Implement PDF download
        console.log('Downloading edited PDF...');
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography variant="h3" sx={{ mb: 4, fontWeight: 700, textAlign: 'center' }}>
                PDF Editor
            </Typography>

            <Grid container spacing={3}>
                {/* Toolbar */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                            {/* File Actions */}
                            <Button
                                variant="outlined"
                                startIcon={<CloudUpload />}
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isProcessing}
                            >
                                Upload PDF
                            </Button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".pdf"
                                onChange={handleFileSelect}
                                style={{ display: 'none' }}
                            />

                            {uploadedFile && (
                                <Chip
                                    icon={<PictureAsPdf />}
                                    label={uploadedFile.name}
                                    onDelete={() => setUploadedFile(null)}
                                    color="primary"
                                    variant="outlined"
                                />
                            )}

                            {/* Edit Actions */}
                            {uploadedFile && (
                                <>
                                    <Button startIcon={<Collections />} variant="outlined">
                                        Select Stamp
                                    </Button>
                                    <Button startIcon={<Create />} variant="outlined">
                                        Add Text
                                    </Button>
                                </>
                            )}

                            {/* Undo/Redo */}
                            {uploadedFile && (
                                <>
                                    <Tooltip title="Undo">
                                        <IconButton disabled={isProcessing}>
                                            <Undo />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Redo">
                                        <IconButton disabled={isProcessing}>
                                            <Redo />
                                        </IconButton>
                                    </Tooltip>
                                </>
                            )}

                            {/* Zoom Controls */}
                            {uploadedFile && (
                                <>
                                    <Tooltip title="Zoom Out">
                                        <IconButton onClick={() => handleZoom('out')} disabled={isProcessing}>
                                            <ZoomOut />
                                        </IconButton>
                                    </Tooltip>
                                    <Typography variant="body2" sx={{ minWidth: 60, textAlign: 'center' }}>
                                        {Math.round(zoom * 100)}%
                                    </Typography>
                                    <Tooltip title="Zoom In">
                                        <IconButton onClick={() => handleZoom('in')} disabled={isProcessing}>
                                            <ZoomIn />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Reset Zoom">
                                        <IconButton onClick={() => handleZoom('reset')} disabled={isProcessing}>
                                            <Restore />
                                        </IconButton>
                                    </Tooltip>
                                </>
                            )}

                            <Box sx={{ flexGrow: 1 }} />

                            {/* Download */}
                            {uploadedFile && (
                                <Button
                                    startIcon={<Download />}
                                    variant="contained"
                                    onClick={handleDownload}
                                    disabled={isProcessing}
                                >
                                    Download PDF
                                </Button>
                            )}
                        </Box>
                    </Paper>
                </Grid>

                {/* Main Content Area */}
                <Grid item xs={12} lg={9}>
                    {!uploadedFile ? (
                        /* Upload Area */
                        <Paper
                            {...getRootProps()}
                            sx={{
                                height: 500,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '2px dashed',
                                borderColor: isDragActive ? 'primary.main' : 'grey.300',
                                bgcolor: isDragActive ? 'primary.50' : 'grey.50',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    borderColor: 'primary.main',
                                    bgcolor: 'primary.50',
                                },
                            }}
                        >
                            <input {...getInputProps()} />
                            <PictureAsPdf sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
                            <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
                                {isDragActive ? 'Drop your PDF here' : 'Upload a PDF to get started'}
                            </Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
                                Drag and drop a PDF file here, or click to browse
                            </Typography>
                            <Button variant="contained" size="large">
                                Choose PDF File
                            </Button>
                            <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
                                Maximum file size: 10MB • Supported format: PDF
                            </Typography>
                        </Paper>
                    ) : (
                        /* PDF Viewer */
                        <Paper sx={{ height: 600, position: 'relative', overflow: 'hidden' }}>
                            {isProcessing && (
                                <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
                                    <LinearProgress />
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            position: 'absolute',
                                            top: 8,
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            bgcolor: 'rgba(255, 255, 255, 0.9)',
                                            px: 2,
                                            py: 0.5,
                                            borderRadius: 1,
                                        }}
                                    >
                                        Processing PDF...
                                    </Typography>
                                </Box>
                            )}

                            <Box
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: 'grey.100',
                                    transform: `scale(${zoom})`,
                                    transformOrigin: 'center',
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 400,
                                        height: 500,
                                        bgcolor: 'white',
                                        border: '1px solid',
                                        borderColor: 'grey.300',
                                        borderRadius: 1,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: 2,
                                    }}
                                >
                                    <Typography variant="h6" color="text.secondary">
                                        PDF Preview
                                    </Typography>
                                    {/* TODO: Integrate PDF.js viewer */}
                                </Box>
                            </Box>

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
                                Click on the PDF to add stamps or annotations
                            </Typography>
                        </Paper>
                    )}
                </Grid>

                {/* Sidebar */}
                <Grid item xs={12} lg={3}>
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                Stamp Library
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                Select a stamp to apply to your PDF
                            </Typography>

                            {/* Stamp Grid */}
                            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
                                {[1, 2, 3, 4].map((stamp) => (
                                    <Box
                                        key={stamp}
                                        sx={{
                                            height: 60,
                                            bgcolor: 'grey.100',
                                            borderRadius: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            border: '2px solid transparent',
                                            '&:hover': {
                                                borderColor: 'primary.main',
                                                bgcolor: 'primary.50',
                                            },
                                        }}
                                    >
                                        <Typography variant="caption" color="text.secondary">
                                            Stamp {stamp}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>

                            <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                                Browse All Stamps
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                Recent Edits
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Your recent PDF editing history will appear here
                            </Typography>
                            {/* TODO: Add recent edits list */}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
};

export default PDFEditorPage;