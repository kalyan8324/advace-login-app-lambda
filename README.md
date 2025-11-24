# Advanced Login Application

A modern, full-stack authentication system with an advanced user activity dashboard built with React, TypeScript, Node.js, and AWS services.

## 🚀 Features

- **🔐 Modern Authentication**: Secure login with access and refresh tokens
- **📊 Advanced Dashboard**: Interactive charts, activity logs, and global user distribution map
- **📈 Real-time Analytics**: System performance tracking and user metrics
- **🎨 Responsive Design**: Clean, modern UI with glassmorphism effects
- **📝 Activity Logging**: Track login/logout events with DynamoDB
- **☁️ AWS Integration**: Serverless backend with Lambda and DynamoDB
- **🏗️ MVC Architecture**: Clean, maintainable backend structure with Express

## 🛠️ Tech Stack

### Frontend
- **React 19** with TypeScript
- **Vite** for fast development
- **Recharts** for data visualization
- **React Leaflet** for interactive maps
- **Lucide React** for icons
- Modern CSS with glassmorphism effects

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **AWS Lambda** (serverless deployment)
- **DynamoDB** for data storage
- **Serverless HTTP** adapter for Lambda integration

## 📋 Prerequisites

- Node.js 18 or higher
- AWS Account (for deployment)
- AWS CLI configured with credentials

## 🏃 Getting Started

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/kalyan8324/advanced-login-application.git
   cd advanced-login-application
   ```
4. Build for production (S3):
   ```bash
   npm run build
   ```

### Backend
1. Navigate to `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Compile TypeScript:
   ```bash
   npx tsc
   ```
4. The compiled code will be in `dist/`.

## Deployment
- **Frontend**: Upload the contents of `frontend/dist` to an S3 bucket configured for static website hosting.
- **Backend**: Zip the contents of `backend/dist` (and `node_modules` if needed, though this example uses standard libs) and upload to AWS Lambda.
