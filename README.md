# Hairstylist Backend API

A comprehensive backend API for the Hairstylist application built with Node.js, Express, MySQL, Prisma, and Zod.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with user management
- **Workshops**: CRUD operations, registration, filtering
- **Community**: Posts, comments, likes system
- **AI Chat**: OpenAI-powered styling advice
- **Gallery**: Hairstyle showcase with favorites
- **Tutorials**: Video tutorials with progress tracking
- **File Upload**: Image/video upload with Cloudinary
- **Email Notifications**: Welcome emails, reminders
- **Rate Limiting**: API protection
- **Validation**: Zod schema validation
- **Error Handling**: Comprehensive error management

## 📋 Prerequisites

- Node.js (v18 or higher)
- MySQL (v8 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hairstylist-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # Database
   DATABASE_URL="mysql://username:password@localhost:3306/hairstylist_db"
   
   # JWT
   JWT_SECRET="your-super-secret-jwt-key-here"
   JWT_EXPIRES_IN="7d"
   
   # Server
   PORT=5000
   NODE_ENV="development"
   
   # CORS
   FRONTEND_URL="http://localhost:3000"
   
   # Cloudinary (for image uploads)
   CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-api-key"
   CLOUDINARY_API_SECRET="your-api-secret"
   
   # OpenAI (for AI chat)
   OPENAI_API_KEY="your-openai-api-key"
   
   # Email (for notifications)
   SMTP_HOST="smtp.gmail.com"
   SMTP_PORT=587
   SMTP_USER="your-email@gmail.com"
   SMTP_PASS="your-app-password"
   ```

4. **Database Setup**
   ```bash
   # Generate Prisma client
   npm run build:prisma
   
   # Push database schema
   npm run db:push
   
   # Seed database with sample data
   npm run db:seed
   ```

5. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| PUT | `/api/auth/profile` | Update user profile | Yes |
| PUT | `/api/auth/change-password` | Change password | Yes |
| DELETE | `/api/auth/account` | Delete account | Yes |

### Workshop Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/workshops` | Get all workshops | No |
| GET | `/api/workshops/:id` | Get single workshop | No |
| POST | `/api/workshops/:id/register` | Register for workshop | Yes |
| DELETE | `/api/workshops/:id/unregister` | Unregister from workshop | Yes |
| GET | `/api/workshops/my/registrations` | Get user's registrations | Yes |

### Community Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/community/posts` | Get all posts | No |
| GET | `/api/community/posts/:id` | Get single post | No |
| POST | `/api/community/posts` | Create post | Yes |
| POST | `/api/community/posts/:id/like` | Like/unlike post | Yes |
| POST | `/api/community/posts/:id/comments` | Add comment | Yes |
| POST | `/api/community/comments/:id/like` | Like/unlike comment | Yes |

### AI Chat Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/chat/sessions` | Get chat sessions | Yes |
| GET | `/api/chat/sessions/:id` | Get single session | Yes |
| POST | `/api/chat/message` | Send message to AI | Yes |
| DELETE | `/api/chat/sessions/:id` | Delete session | Yes |
| GET | `/api/chat/suggestions` | Get quick suggestions | Yes |

### Gallery Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/gallery/hairstyles` | Get all hairstyles | No |
| GET | `/api/gallery/hairstyles/:id` | Get single hairstyle | No |
| POST | `/api/gallery/hairstyles/:id/favorite` | Toggle favorite | Yes |
| GET | `/api/gallery/favorites` | Get user's favorites | Yes |
| GET | `/api/gallery/categories` | Get categories | No |

### Tutorial Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tutorials` | Get all tutorials | No |
| GET | `/api/tutorials/:id` | Get single tutorial | No |
| PUT | `/api/tutorials/:id/progress` | Update progress | Yes |
| GET | `/api/tutorials/my/progress` | Get user's progress | Yes |
| GET | `/api/tutorials/categories` | Get categories | No |

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `DATABASE_URL` | MySQL connection string | Yes | - |
| `JWT_SECRET` | JWT signing secret | Yes | - |
| `JWT_EXPIRES_IN` | JWT expiration time | No | 7d |
| `PORT` | Server port | No | 5000 |
| `NODE_ENV` | Environment | No | development |
| `FRONTEND_URL` | Frontend URL for CORS | No | http://localhost:3000 |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | No | - |
| `CLOUDINARY_API_KEY` | Cloudinary API key | No | - |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | No | - |
| `OPENAI_API_KEY` | OpenAI API key | No | - |
| `SMTP_HOST` | SMTP host | No | - |
| `SMTP_PORT` | SMTP port | No | 587 |
| `SMTP_USER` | SMTP username | No | - |
| `SMTP_PASS` | SMTP password | No | - |

### Database Schema

The application uses Prisma with MySQL. Key models include:

- **User**: User accounts with premium status
- **Workshop**: Live training sessions
- **Hairstyle**: Gallery of hairstyles
- **Tutorial**: Video tutorials
- **Post**: Community posts
- **Comment**: Post comments
- **Like**: Post/comment likes
- **ChatSession**: AI chat sessions

## 🚀 Deployment

### Using PM2

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start src/server.js --name "hairstylist-api"

# Save PM2 configuration
pm2 save
pm2 startup
```

### Using Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

RUN npm run build:prisma

EXPOSE 5000

CMD ["npm", "start"]
```

### Environment Setup

1. Set up MySQL database
2. Configure environment variables
3. Run database migrations
4. Start the application

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm start` | Start production server |
| `npm run build` | Build Prisma client |
| `npm run db:push` | Push database schema |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed database |
| `npm run db:studio` | Open Prisma Studio |
| `npm test` | Run tests |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: API request limiting
- **JWT**: Secure authentication
- **Input Validation**: Zod schema validation
- **Password Hashing**: bcrypt password security
- **File Upload**: Secure file handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@hairstylist.com or create an issue in the repository.
