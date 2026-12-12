# Blog API – API Deployment From Localhost to Production Environment

A RESTful Blog API built with Node.js, Express.js and MongoDB. The application supports user authentication, article management, profile avatar uploads and article image uploads, with Cloudinary providing cloud-based media storage.

## Live Deployment

**Live API:** https://week-13-blog-api-production-deployment.onrender.com

**GitHub Repository:** https://github.com/umarmusisi/week-13-blog-api-production-deployment

## Features

### User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API endpoints.
- Seven-day JWT expiration.

### Article Management
- Create articles.
- Retrieve all articles.
- Retrieve individual articles.
- Update articles.
- Delete articles.
- Search articles.
- Associate articles with their authors.
- Search indexing for article titles, content and tags.

### Media Uploads
- Upload user profile avatars.
- Replace existing profile avatars.
- Upload multiple images to articles.
- Maximum of five images per article.
- Maximum file size of 3 MB per image.
- Support for JPEG, PNG and WEBP formats.
- Image-content validation using Sharp.
- Cloudinary integration for persistent image storage.
- Automatic cleanup attempts when avatars are replaced or articles are deleted.

### Validation and Error Handling
- Request validation using Joi.
- File-size and file-count restrictions using Multer.
- Image-content validation using Sharp.
- Centralized Express error handling.
- Appropriate HTTP status codes.
- Authentication and article ownership checks.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JSON Web Token | User authentication |
| bcryptjs | Password hashing |
| Joi | Request validation |
| Multer | File upload handling |
| Sharp | Image validation and processing |
| Cloudinary | Cloud-based image storage |
| dotenv | Environment configuration |
| Nodemon | Development server monitoring |
| Render | API deployment |

## Project Structure

```text
week8-blog-api/
│
├── src/
│   ├── config/
│   │   ├── cloudinary.js
│   │   ├── db.js
│   │   └── env.js
│   │
│   ├── controllers/
│   │   ├── articleController.js
│   │   ├── mediaController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   ├── requireAuth.js
│   │   ├── upload.js
│   │   ├── validateArticle.js
│   │   └── validateImageContent.js
│   │
│   ├── models/
│   │   ├── Article.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── articleRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── services/
│   │   └── cloudinaryService.js
│   │
│   ├── app.js
│   ├── server.js
│   └── seed.js
│
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/umarmusisi/week-13-blog-api-production-deployment.git
```

### 2. Navigate into the project

```bash
cd week-13-blog-api-production-deployment
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Update the variables with your own configuration:

```env
PORT=3000

MONGODB_URI=mongodb://127.0.0.1:27017/week8_blog_api

JWT_SECRET=your_secure_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Use valid MongoDB and Cloudinary credentials.

Never commit your actual `.env` file to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The application uses port 3003 by default.

### 6. Start the production server locally

```bash
npm start
```

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Application port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWT tokens |
| CLOUDINARY_CLOUD_NAME | Cloudinary account name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |

## API Documentation

**Base URL:**

```text
https://week-13-blog-api-production-deployment.onrender.com
```

### 1. Welcome Endpoint

Checks whether the API is accessible.

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/` |
| Authentication | Not required |

Example response:

```json
{
  "success": true,
  "message": "Welcome to Blog API"
}
```

### 2. User Registration

Registers a new user.

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/signup` |
| Authentication | Not required |
| Content-Type | application/json |

Request body:

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "SecurePass123"
}
```

Validation requirements:

- Name must contain at least two characters.
- Email must be valid.
- Password must contain at least eight characters.
- Email addresses must be unique.

### 3. User Login

Authenticates an existing user and returns a JWT.

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/login` |
| Authentication | Not required |
| Content-Type | application/json |

Request body:

```json
{
  "email": "testuser@example.com",
  "password": "SecurePass123"
}
```

A successful response contains user information and an authentication token.

Use the returned token when accessing protected endpoints.

### 4. Upload or Replace Profile Avatar

Uploads a profile image or replaces the user's existing avatar.

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/avatar` |
| Authentication | Required |
| Content-Type | multipart/form-data |

Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Form-data:

| Key | Type | Value |
|---|---|---|
| avatar | File | Select an image |

Supported formats:

- JPEG
- PNG
- WEBP

The previous avatar is scheduled for cleanup after a successful replacement.

### 5. Create an Article

Creates a new article.

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api` |
| Authentication | Required |
| Content-Type | application/json |

Request body:

```json
{
  "title": "Introduction to Node.js",
  "content": "Node.js allows developers to run JavaScript outside the browser.",
  "category": "Technology",
  "tags": [
    "Node.js",
    "JavaScript",
    "Backend"
  ]
}
```

Validation requirements:

- Title: 3–150 characters.
- Content: At least 10 characters.
- Category: Required.
- Tags: Optional array of strings.

### 6. Retrieve All Articles

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/api` |
| Authentication | Required |

Returns the articles available to the authenticated user according to the controller's retrieval logic.

### 7. Search Articles

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/api/search` |
| Authentication | Required |

Searches articles using the application's search functionality.

### 8. Retrieve a Single Article

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/api/:id` |
| Authentication | Required |

Replace `:id` with the article's MongoDB ObjectId.

### 9. Update an Article

| Property | Value |
|---|---|
| Method | PUT |
| Endpoint | `/api/:id` |
| Authentication | Required |
| Content-Type | application/json |

Allows an article's title, content, category or tags to be updated.

### 10. Delete an Article

| Property | Value |
|---|---|
| Method | DELETE |
| Endpoint | `/api/:id` |
| Authentication | Required |

Deletes the article and attempts to remove its associated Cloudinary images.

### 11. Upload Article Images

Uploads images to an existing article.

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/:articleId/images` |
| Authentication | Required |
| Content-Type | multipart/form-data |

Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Form-data:

| Key | Type | Value |
|---|---|---|
| images | File | Select image 1 |
| images | File | Select image 2 |
| images | File | Select additional images |

The same `images` field can be repeated for multiple files.

The API checks:

- Whether the article exists.
- Whether the authenticated user owns the article.
- Whether the total image count will exceed five.
- Whether the uploaded files meet the image validation requirements.

## Media Upload Restrictions

| Restriction | Configuration |
|---|---|
| Maximum images per article | 5 |
| Maximum file size | 3 MB per image |
| Supported formats | JPEG, PNG, WEBP |
| Avatar count per user | 1 |
| Avatar replacement | Supported |
| Storage provider | Cloudinary |
| Upload middleware | Multer |
| Image validation | Sharp |

## Media Storage Architecture

The application separates media storage from application data.

**Cloudinary stores:**
- Actual image files.
- Uploaded profile avatars.
- Article images.

**MongoDB stores:**
- Image URLs.
- Cloudinary public IDs.
- User information.
- Article information.
- Relationships between users and articles.

The Cloudinary public ID allows the application to identify and delete uploaded assets.

## Security Considerations

The project implements several security measures:

- JWT authentication for protected endpoints.
- Password hashing using bcrypt.
- Joi request validation.
- Multer file-size restrictions.
- MIME-type filtering.
- Sharp-based image-content validation.
- Article ownership verification.
- Environment variables for sensitive configuration.
- `.gitignore` rules to prevent committing environment files.

## Deployment on Render

The API is deployed on Render.

**Build Command:**

```bash
npm install
```

**Start Command:**

```bash
npm start
```

Configure the required environment variables in the Render service settings.

The application connects to MongoDB and uses Cloudinary for media storage.

**Live API:**

https://week-13-blog-api-production-deployment.onrender.com

## Testing

The API can be tested using Postman or cURL.

Recommended tests include:

1. User registration.
2. User login.
3. Avatar upload.
4. Article creation.
5. Article image upload.
6. Five-image limit validation.
7. File-size restriction.
8. Invalid image rejection.
9. Article deletion and image cleanup.
10. Avatar replacement and previous-image cleanup.

## Future Improvements

Potential improvements include:

- Automated integration testing.
- Image resizing and optimization.
- Retry handling for failed media cleanup.
- Upload rate limiting.
- Concurrent upload protection.
- Image dimension validation.
- Improved monitoring and logging.

## Author

**Umar Musisi**

BeTechified | Backend Development
