const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');

const config = require('./config');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { generalLimiter, apiLimiter } = require('./middleware/rateLimiter');

// Import routes
const authRoutes = require('./routes/auth');
const workshopRoutes = require('./routes/workshops');
const communityRoutes = require('./routes/community');
const chatRoutes = require('./routes/chat');
const galleryRoutes = require('./routes/gallery');
const tutorialRoutes = require('./routes/tutorials');
const notesRoutes = require('./routes/notes');

const app = express();

// Trust proxy (for rate limiting behind reverse proxy)
app.set('trust proxy', 1);

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Compression middleware
app.use(compression());

// Logging middleware
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
app.use(generalLimiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/workshops', apiLimiter, workshopRoutes);
app.use('/api/community', apiLimiter, communityRoutes);
app.use('/api/chat', apiLimiter, chatRoutes);
app.use('/api/gallery', apiLimiter, galleryRoutes);
app.use('/api/tutorials', apiLimiter, tutorialRoutes);
app.use('/api/notes', apiLimiter, notesRoutes);

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Start server
const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Environment: ${config.nodeEnv}`);
  console.log(`🌐 Frontend URL: ${config.frontendUrl}`);
  console.log(`💾 Database: ${config.databaseUrl ? 'Connected' : 'Not configured'}`);
});

module.exports = app;
