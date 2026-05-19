# Enterprise Storage Management System

A full-stack, enterprise-grade storage and inventory management system built with Next.js (React), Node.js (Express), and MongoDB.

## Features

- **User & Admin Panels**: Distinct dashboards for normal users and administrators.
- **Authentication**: JWT-based secure authentication with role-based access control.
- **Storage Management**: Add, update, view, and delete storage records.
- **Analytics & Reporting**: View total capacity, item counts, and registered users.
- **Secure API**: Rate-limiting, helmet headers, and standard CORS policies applied.
- **Responsive UI**: Modern UI designed with Tailwind CSS.

## Technology Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS, Axios, js-cookie
- **Backend**: Node.js, Express, Mongoose (MongoDB), jsonwebtoken, bcryptjs
- **Database**: MongoDB

## Getting Started (Local Windows Development)

Since you are running this natively on Windows, you will need to install Node.js and MongoDB first.

### Prerequisites (Installation Required)
1. **Install Node.js**:
   - Download the Windows installer from [nodejs.org](https://nodejs.org/).
   - Run the installer and complete the setup (this will install both `node` and `npm`).
2. **Install MongoDB**:
   - Download the MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community).
   - Install it on your machine and ensure the MongoDB service is running.

### 1. Setup Backend
Open a new PowerShell window and run:
```powershell
cd "c:\Users\Divine jason\wd\storage-management-system\backend"
npm install
# Rename .env.example to .env
Rename-Item -Path .env.example -NewName .env
# Start the backend server
npm run dev
```
*(The backend runs on `http://localhost:5000`)*

### 2. Setup Frontend
Open a **second** PowerShell window and run:
```powershell
cd "c:\Users\Divine jason\wd\storage-management-system\frontend"
npm install
# Start the frontend server
npm run dev
```
*(The frontend runs on `http://localhost:3000`)*

### 3. Usage
- Go to `http://localhost:3000` in your web browser.
- Register a new account. By default, the first user is a `user`. 
- To access the admin panel, you can update the user's role to `admin` directly in the MongoDB database using a tool like MongoDB Compass (`db.users.updateOne({email: "your@email.com"}, {$set: {role: "admin"}})`).
