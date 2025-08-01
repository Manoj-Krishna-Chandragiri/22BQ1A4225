# 🔗 URL Shortener - Backend API

**Developer**: Manoj Krishna Chandragiri (22BQ1A4225)  
**Email**: 22bq1a4225@vvit.net  
**Institution**: VVIT (Vasireddy Venkatadri Institute of Technology)

## 🚀 Node.js Express Backend

This is the backend API for the Custom URL Shortener project, built with Node.js, Express.js, and MongoDB for robust and scalable URL management.

## ⚡ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management
- **nanoid** - Unique ID generation for short URLs

## 🛠 Available Scripts

```bash
# Install dependencies
npm install

# Start development server with nodemon
npm run dev

# Start production server
npm start

# Run tests (if configured)
npm test
```

## 📁 Project Structure

```
src/
├── controllers/    # Route controllers
│   ├── shorturl.controller.js
│   └── user.controller.js
├── dao/           # Data Access Objects
│   └── short_url.js
├── db/            # Database configuration
│   └── index.js
├── middlewares/   # Custom middlewares
│   └── auth.middleware.js
├── models/        # Mongoose models
│   ├── shorturl.model.js
│   └── user.model.js
├── routes/        # API routes
│   ├── shorturl.routes.js
│   └── user.routes.js
├── services/      # Business logic
│   ├── helper.js
│   └── short_url.service.js
└── utils/         # Utility functions
    ├── ApiError.js
    ├── ApiResponse.js
    └── asyncHandler.js
```

## 🔧 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string
DB_NAME=URLshortner

# Server Configuration
PORT=8000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# User Information (for API integration)
EMAIL=22bq1a4225@vvit.net
NAME=manoj krishna chandragiri
ROLL_NO=22bq1a4225

# API Credentials (if needed)
ACCESS_CODE=your_access_code
CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
```

## 🌐 API Endpoints

### Authentication Routes
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `POST /api/users/logout` - User logout

### URL Management Routes
- `POST /api/shorturl/create` - Create short URL
- `GET /api/shorturl/:shortId` - Redirect to original URL
- `GET /api/shorturl/user/:userId` - Get user's URLs
- `DELETE /api/shorturl/:id` - Delete short URL

## 🔒 Security Features

- **JWT Authentication** - Secure user sessions
- **Password Hashing** - bcrypt for password security
- **CORS Protection** - Controlled cross-origin requests
- **Input Validation** - Request data validation
- **Error Handling** - Comprehensive error management

## 📊 Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  refreshToken: String,
  createdAt: Date,
  updatedAt: Date
}
```

### ShortURL Model
```javascript
{
  originalUrl: String,
  shortId: String (unique),
  shortUrl: String,
  userId: ObjectId,
  clickCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BACKEND
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Fill in your MongoDB connection string and other required variables

4. **Start the development server**
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:8000`

## 📝 Development Notes

- Uses **Mongoose** for MongoDB object modeling
- Implements **JWT** for stateless authentication
- **CORS** enabled for frontend integration
- **Error handling** middleware for consistent API responses
- **Async/await** pattern with custom async handler wrapper

---

**Developed by**: Manoj Krishna Chandragiri  
**Roll No**: 22BQ1A4225  
**College**: VVIT  
**Email**: 22bq1a4225@vvit.net
