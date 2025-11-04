# Edu Career AI - MongoDB Migration

This project has been migrated from Supabase to MongoDB with a custom Express.js backend.

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```env
MONGODB_URI=mongodb://localhost:27017/edu-career-ai
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

4. Start the development server:
```bash
npm run dev
```

The server will start on http://localhost:5000 with a clean database (no sample data).

### Frontend Setup

1. Navigate to the project root:
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Update the `.env` file with the API URL:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Users
- `PUT /api/users/profile` - Update user profile

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/enrollments` - Get user enrollments
- `POST /api/courses/enroll` - Enroll in a course
- `GET /api/courses/timetable` - Get user timetable
- `GET /api/courses/assignments` - Get assignments
- `POST /api/courses/assignments/:id/submit` - Submit assignment

### Jobs
- `GET /api/jobs` - Get all job opportunities
- `POST /api/jobs` - Create job opportunity
- `POST /api/jobs/:id/apply` - Apply for job
- `GET /api/jobs/applications` - Get user applications
- `GET /api/jobs/resumes` - Get user resumes
- `POST /api/jobs/resumes` - Create resume

## Sample Data

The application starts with a clean database. You can optionally add sample data:

```bash
# Add sample data (optional)
cd server
npm run seed-data

# Clear all data
npm run clear-data
```

If you add sample data, it includes:
- 2 sample users (john.doe@example.com, jane.smith@example.com)
- 4 sample courses
- Timetable slots and assignments
- 3 sample job opportunities

Default password for sample users: `password123`

## Database Schema

The MongoDB database includes the following collections:
- `users` - User profiles and authentication
- `courses` - Course information
- `enrollments` - User course enrollments
- `timetableslots` - Class schedules
- `assignments` - Course assignments
- `submissions` - Assignment submissions
- `jobopportunities` - Job postings
- `jobapplications` - Job applications
- `resumes` - User resumes
- `notifications` - User notifications

## Migration Notes

- Replaced Supabase authentication with JWT-based auth
- Converted PostgreSQL schema to MongoDB collections
- Maintained the same frontend interface with updated API calls
- Added proper error handling and validation
- Included sample data seeding for development