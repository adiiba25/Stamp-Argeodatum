import { Request, Response, NextFunction } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction): void => {
    const start = Date.now();

    // Log request
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url} - IP: ${req.ip}`);

    // Log response
    res.on('finish', () => {
        const duration = Date.now() - start;
        const statusCode = res.statusCode;
        const statusColor = getStatusColor(statusCode);

        console.log(
            `${new Date().toISOString()} - ${req.method} ${req.url} - ${statusColor}${statusCode}\x1b[0m - ${duration}ms`
        );
    });

    next();
};

const getStatusColor = (statusCode: number): string => {
    if (statusCode >= 200 && statusCode < 300) {
        return '\x1b[32m'; // Green for success
    } else if (statusCode >= 300 && statusCode < 400) {
        return '\x1b[33m'; // Yellow for redirects
    } else if (statusCode >= 400 && statusCode < 500) {
        return '\x1b[31m'; // Red for client errors
    } else if (statusCode >= 500) {
        return '\x1b[35m'; // Magenta for server errors
    }
    return '\x1b[0m'; // Default
};