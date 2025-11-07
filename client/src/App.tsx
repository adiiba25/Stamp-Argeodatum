import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container, Box } from '@mui/material';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import StampCreatorPage from './pages/StampCreatorPage';
import PDFEditorPage from './pages/PDFEditorPage';
import TemplateGalleryPage from './pages/TemplateGalleryPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
                <Container maxWidth="xl">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/stamp-creator" element={<StampCreatorPage />} />
                        <Route path="/pdf-editor" element={<PDFEditorPage />} />
                        <Route path="/templates" element={<TemplateGalleryPage />} />
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </Container>
            </Box>
            <Footer />
        </Box>
    );
}

export default App;