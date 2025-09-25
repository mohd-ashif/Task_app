# Listify - Task Management Application

A modern, full-stack task management application built with React.js frontend and Node.js backend, featuring comprehensive task organization, calendar views, and user authentication.

## 🚀 Features

### Backend Features
- **Secure Authentication**: JWT-based authentication with password hashing
- **Task Management**: Full CRUD operations for tasks with advanced filtering
- **Data Validation**: Comprehensive input validation using express-validator
- **Error Handling**: Global error handling middleware
- **Security**: Rate limiting, CORS protection, and security headers
- **Database**: MongoDB with Mongoose ODM
- **API Documentation**: RESTful API design

### Frontend Features
- **Modern React**: Built with React 18 and Vite for fast development
- **State Management**: Redux Toolkit for predictable state management
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Form Handling**: React Hook Form for efficient form management
- **Real-time Feedback**: Toast notifications for user actions
- **Authentication**: Protected routes and persistent login
- **Task Organization**: Filter, search, and sort tasks efficiently
- **Calendar View**: Visual calendar with task scheduling

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security middleware
- **cors** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **date-fns** - Date manipulation

## 📁 Project Structure

\`\`\`
listify/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route handlers
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Express routes
│   │   ├── middlewares/     # Custom middlewares
│   │   ├── validations/     # Input validation schemas
│   │   ├── utils/           # Utility functions
│   │   ├── constants/       # Application constants
│   │   ├── app.js           # Express app setup
│   │   └── server.js        # Entry point
│   ├── .env                 # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/             # Redux store setup
│   │   ├── features/        # Redux slices
│   │   ├── services/        # API services
│   │   ├── pages/           # Route components
│   │   ├── components/      # Reusable components
│   │   ├── hooks/           # Custom hooks
│   │   ├── router/          # Routing setup
│   │   ├── utils/           # Utility functions
│   │   ├── styles/          # Global styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env                 # Environment variables
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
\`\`\`

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
\`\`\`bash
cd backend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a `.env` file with the following variables:
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/listify
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
\`\`\`

4. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

The backend will be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
\`\`\`bash
cd frontend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a `.env` file with the following variables:
\`\`\`env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Listify
VITE_APP_VERSION=1.0.0
\`\`\`

4. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

The frontend will be running on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout user

### Tasks
- `GET /api/tasks` - Get all tasks (with filtering)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/toggle` - Toggle task completion
- `GET /api/tasks/lists/all` - Get task lists
- `GET /api/tasks/calendar/:year/:month` - Get tasks by date range
- `PATCH /api/tasks/bulk` - Bulk update tasks
- `GET /api/tasks/stats/overview` - Get task statistics

## 🔧 Configuration

### Environment Variables

#### Backend
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT token expiration time
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS

#### Frontend
- `VITE_API_URL` - Backend API URL
- `VITE_APP_NAME` - Application name
- `VITE_APP_VERSION` - Application version

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Install dependencies: `npm install`
3. Start the production server: `npm start`

### Frontend Deployment
1. Set production environment variables
2. Build the application: `npm run build`
3. Serve the `dist` folder using a static file server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing library
- Redux team for predictable state management
- Tailwind CSS for the utility-first CSS framework
- MongoDB team for the flexible database
- Express.js team for the minimal web framework

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**Happy Task Managing! 🎯**
