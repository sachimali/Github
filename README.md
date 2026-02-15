# GitHub Clone - MERN Stack

A GitHub replica built with the MERN stack (MongoDB, Express, React, Node.js) featuring custom version control.

## Features
- User authentication (signup/login)
- Repository management
- Custom version control system
- Real-time updates with Socket.io

## Setup Instructions

### Prerequisites
- Node.js v20 LTS
- MongoDB

### Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/github-clone-mern.git
cd github-clone-mern
```

2. Install backend dependencies
```bash
cd backend-main
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend-main
npm install
```

4. Create `.env` file in `backend-main/`
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
PORT=3000
NODE_ENV=development
```

5. Start the backend
```bash
cd backend-main
npm start
```

6. Start the frontend (in a new terminal)
```bash
cd frontend-main
npm run dev
```

7. Open your browser to `http://localhost:5174`

## Tech Stack
- **Frontend:** React, Vite, Primer React
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Real-time:** Socket.io
- **Authentication:** JWT, bcrypt

## License
MIT
