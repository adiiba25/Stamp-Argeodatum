import express from 'express';
import { param, query, validationResult } from 'express-validator';
import { asyncHandler } from '../middleware/errorHandler';

const router = express.Router();

// Get all templates with filtering
router.get('/', [
    query('category').optional().isIn(['business', 'legal', 'personal', 'all']).withMessage('Invalid category'),
    query('search').optional().trim().isLength({ min: 1, max: 100 }).withMessage('Search query must be 1-100 characters'),
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1-50'),
], asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array(),
        });
    }

    const { category, search, page = 1, limit = 20 } = req.query;

    // Mock template data
    const allTemplates = [
        {
            id: '1',
            name: 'Business Approved',
            category: 'business',
            description: 'Professional approval stamp for business documents',
            imageUrl: '/api/placeholder/200/150',
            rating: 4.5,
            downloads: 1250,
            author: 'StampMaster',
            tags: ['approved', 'business', 'professional'],
            createdAt: new Date(),
        },
        {
            id: '2',
            name: 'Legal Document',
            category: 'legal',
            description: 'Official legal document stamp with notary elements',
            imageUrl: '/api/placeholder/200/150',
            rating: 4.8,
            downloads: 890,
            author: 'LegalPro',
            tags: ['legal', 'notary', 'official'],
            createdAt: new Date(),
        },
        {
            id: '3',
            name: 'Personal Signature',
            category: 'personal',
            description: 'Elegant personal signature stamp for letters',
            imageUrl: '/api/placeholder/200/150',
            rating: 4.2,
            downloads: 567,
            author: 'DesignStudio',
            tags: ['personal', 'signature', 'elegant'],
            createdAt: new Date(),
        },
        {
            id: '4',
            name: 'Company Logo',
            category: 'business',
            description: 'Custom company logo stamp with brand colors',
            imageUrl: '/api/placeholder/200/150',
            rating: 4.7,
            downloads: 2100,
            author: 'BrandExpert',
            tags: ['logo', 'brand', 'company'],
            createdAt: new Date(),
        },
    ];

    // Apply filters
    let filteredTemplates = allTemplates;

    if (category && category !== 'all') {
        filteredTemplates = filteredTemplates.filter(template => template.category === category);
    }

    if (search) {
        const searchLower = search.toString().toLowerCase();
        filteredTemplates = filteredTemplates.filter(template =>
            template.name.toLowerCase().includes(searchLower) ||
            template.description.toLowerCase().includes(searchLower) ||
            template.tags.some(tag => tag.toLowerCase().includes(searchLower))
        );
    }

    // Apply pagination
    const startIndex = (parseInt(page.toString()) - 1) * parseInt(limit.toString());
    const endIndex = startIndex + parseInt(limit.toString());
    const paginatedTemplates = filteredTemplates.slice(startIndex, endIndex);

    res.json({
        success: true,
        data: {
            templates: paginatedTemplates,
            pagination: {
                page: parseInt(page.toString()),
                limit: parseInt(limit.toString()),
                total: filteredTemplates.length,
                pages: Math.ceil(filteredTemplates.length / parseInt(limit.toString())),
            },
        },
    });
}));

// Get template categories
router.get('/categories', asyncHandler(async (req, res) => {
    const categories = [
        { id: 'all', name: 'All Templates', count: 15 },
        { id: 'business', name: 'Business', count: 8 },
        { id: 'legal', name: 'Legal', count: 4 },
        { id: 'personal', name: 'Personal', count: 3 },
    ];

    res.json({
        success: true,
        data: { categories },
    });
}));

// Get template by ID
router.get('/:id', [
    param('id').isUUID().withMessage('Invalid template ID'),
], asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array(),
        });
    }

    const { id } = req.params;

    // Mock template data
    const template = {
        id,
        name: 'Business Approved',
        category: 'business',
        description: 'Professional approval stamp for business documents',
        imageUrl: '/api/placeholder/400/300',
        designData: {
            // Mock design data structure
            elements: [
                {
                    type: 'text',
                    content: 'APPROVED',
                    fontSize: 24,
                    fontFamily: 'Arial',
                    color: '#1E40AF',
                    position: { x: 50, y: 50 },
                },
                {
                    type: 'shape',
                    shape: 'circle',
                    borderColor: '#DC2626',
                    borderWidth: 3,
                    position: { x: 25, y: 25 },
                    size: { width: 150, height: 150 },
                },
            ],
        },
        rating: 4.5,
        downloads: 1250,
        author: 'StampMaster',
        tags: ['approved', 'business', 'professional'],
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    res.json({
        success: true,
        data: { template },
    });
}));

// Use template to create stamp
router.post('/:id/use', [
    param('id').isUUID().withMessage('Invalid template ID'),
], asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array(),
        });
    }

    const { id } = req.params;
    const userId = '1'; // TODO: Get from authentication middleware

    // TODO: Fetch template data
    // TODO: Create new stamp for user based on template
    // TODO: Save stamp to database

    const newStamp = {
        id: Date.now().toString(),
        name: 'Business Approved (from template)',
        description: 'Created from template',
        templateId: id,
        userId,
        imageUrl: '/api/placeholder/200/150',
        createdAt: new Date(),
    };

    res.status(201).json({
        success: true,
        message: 'Stamp created from template successfully',
        data: { stamp: newStamp },
    });
}));

// Search templates
router.get('/search/:query', [
    param('query').trim().isLength({ min: 1, max: 100 }).withMessage('Search query must be 1-100 characters'),
], asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array(),
        });
    }

    const { query } = req.params;
    const searchQuery = query.toLowerCase();

    // Mock search results
    const searchResults = [
        {
            id: '1',
            name: 'Business Approved',
            category: 'business',
            description: 'Professional approval stamp for business documents',
            imageUrl: '/api/placeholder/200/150',
            rating: 4.5,
            downloads: 1250,
            author: 'StampMaster',
            tags: ['approved', 'business', 'professional'],
            relevanceScore: 0.95,
        },
        {
            id: '4',
            name: 'Company Logo',
            category: 'business',
            description: 'Custom company logo stamp with brand colors',
            imageUrl: '/api/placeholder/200/150',
            rating: 4.7,
            downloads: 2100,
            author: 'BrandExpert',
            tags: ['logo', 'brand', 'company'],
            relevanceScore: 0.87,
        },
    ].filter(template =>
        template.name.toLowerCase().includes(searchQuery) ||
        template.description.toLowerCase().includes(searchQuery) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchQuery))
    );

    res.json({
        success: true,
        data: {
            query,
            results: searchResults,
            total: searchResults.length,
        },
    });
}));

export default router;