// Custom middleware to log requests
const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    console.log('Headers:', req.headers);
    
    // Log body for POST/PUT requests
    if (req.method === 'POST' || req.method === 'PUT') {
        console.log('Body:', req.body);
    }
    
    next();
};

module.exports = logger;