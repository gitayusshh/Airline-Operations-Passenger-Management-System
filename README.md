# Airline Operations & Passenger Management System

A full-stack web-based Airline Operations & Passenger Management System designed to streamline airline and airport operations through a centralized dashboard with role-based access control.

The application helps manage flights, passengers, bookings, baggage, airport operations, and other essential airline management activities through an integrated platform.

## Live Demo

**Live Application:** https://airline-operations-passenger-manage.vercel.app/

**GitHub Repository:** https://github.com/gitayusshh/Airline-Operations-Passenger-Management-System

## Project Overview

The Airline Operations & Passenger Management System is developed to simplify and organize day-to-day airline operations.

It provides different dashboards and permissions for different categories of users, allowing administrators, operations managers, customer service agents, and airport staff to access the functionalities relevant to their responsibilities.

The system uses a React-based frontend and a Node.js/Express backend connected to MongoDB for data management.

## Key Features

### 1. Dashboard & Analytics
- Centralized airline operations dashboard.
- Overview of important operational information.
- Organized management interface.
- Role-specific dashboard access.

### 2. Flight Management
- Create and manage flight records.
- View flight details and schedules.
- Update flight information and status.
- Manage flight-related operational data.

### 3. Passenger Management
- Manage passenger records.
- Access passenger information.
- Organize passenger-related operations.

### 4. Booking Management
- Manage flight booking records.
- View and update booking information.
- Track booking-related details.

### 5. Baggage Management
- Create and manage baggage records.
- Maintain baggage identification details.
- Track baggage-related information.

### 6. Airport Operations
- Manage airport and aircraft-related information.
- Support check-in and boarding operations.
- Manage operational disruptions.

### 7. Payments & Refunds
- Manage payment-related records.
- Handle refund-related operations.
- Maintain payment status information.

### 8. User & Role Management
- Role-based access control.
- Authentication using JWT.
- Protected routes and API endpoints.
- Different permissions based on user roles.

### 9. Additional Operational Modules
- Customer support management.
- Notifications.
- Audit logs for tracking system activities.
- Operational record management.

## User Roles

The application supports four different user roles:

| Role | Responsibilities |
|---|---|
| Super Admin | Complete system access and administration |
| Operations Manager | Flight, aircraft, airport and operational management |
| Customer Service Agent | Passenger, booking, baggage, payment, refund and support management |
| Airport Staff | Check-in, boarding, baggage and relevant flight/booking access |

Each role has specific permissions to ensure controlled access to system resources.

## Technology Stack

### Frontend
- React.js
- JavaScript (ES6+)
- Vite
- React Router DOM
- Axios
- CSS3
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Role-Based Access Control (RBAC)

### Deployment
- Vercel (Frontend)
- MongoDB Atlas / MongoDB (Database)

## Project Structure

```text
Airline-Operations-Passenger-Management-System/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- MongoDB (local installation or MongoDB Atlas)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/gitayusshh/Airline-Operations-Passenger-Management-System.git
```

### 2. Navigate to the Project

```bash
cd Airline-Operations-Passenger-Management-System
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure your MongoDB connection string, JWT secret, and other required environment variables.

Start the backend server:

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 5. Open the Application

Visit:

http://localhost:5173

The application should now be running locally.

## Authentication & Authorization

The application implements JWT-based authentication and role-based authorization.

- Users authenticate before accessing protected resources.
- JWT tokens are used for authenticated API requests.
- Backend middleware validates user authentication.
- Authorization middleware checks user roles and permissions.
- Different roles have access to different system functionalities.

### Initial Super Admin Setup

Public registration creates an Airport Staff account by default.

To create the first Super Admin:

1. Register a user through the registration page.
2. Open your MongoDB database.
3. Locate the registered user.
4. Update the user's role to `Super Admin`.

After that, log in using the registered credentials.

## Testing

Recommended testing scenarios:

- User registration and login.
- Role-based dashboard access.
- Flight creation and status updates.
- Passenger and booking management.
- Baggage creation and tracking.
- Check-in and boarding operations.
- Payment and refund management.
- Unauthorized access and permission validation.

## Important Note

This project is developed for educational, demonstration, and technical assessment purposes.

Payments, refunds, identity checks, notifications, and airline integrations are simulated. Use fictional passenger and passport information while testing.

This application is not a certified airline reservation or production payment platform.

## Future Improvements

- Integration with real airline APIs.
- Real-time flight status updates.
- Live baggage tracking.
- Payment gateway integration.
- Advanced analytics and reporting.
- Email and SMS notification integration.
- Enhanced operational monitoring.

## Developer

**Ayush Agnihotri**

GitHub: https://github.com/gitayusshh


