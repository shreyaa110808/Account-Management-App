# Account Management App

A modern, responsive account management application built with React and Bootstrap. Features user authentication, profile management, and a professional dashboard interface.

## Features

✅ **User Authentication**
- Login with email and password validation
- User registration with strong password requirements
- Auto-redirect for logged-in users
- Secure logout functionality

✅ **Profile Management**
- View and edit user profile
- Update name and email
- Profile avatar display
- Real-time success notifications

✅ **Professional Dashboard**
- Clean, modern UI with Bootstrap 5
- Responsive design (mobile, tablet, desktop)
- Stats overview (Jobs, Applications, Active Jobs)
- Quick action buttons
- Recent activity feed

✅ **Security**
- LocalStorage-based authentication
- Protected routes with PrivateRoute component
- Password validation (8+ chars, uppercase, lowercase, number, symbol)
- Email format validation

## Tech Stack

- **React** 19.2.4
- **React Router DOM** 7.13.0
- **Bootstrap** 5.3.8
- **LocalStorage** for data persistence

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd account-manager
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
account-manager/
├── src/
│   ├── components/
│   │   ├── account/
│   │   │   └── Account.js          # Dashboard page
│   │   ├── auth/
│   │   │   ├── Login.js            # Login page
│   │   │   └── Register.js         # Registration page
│   │   └── layout/
│   │       ├── Navbar.js           # Navigation bar
│   │       └── DashboardLayout.js  # Dashboard wrapper
│   ├── context/
│   │   └── AuthContext.js          # Authentication context
│   ├── routes/
│   │   └── PrivateRoute.js         # Protected route component
│   ├── App.js                      # Main app component
│   └── index.js                    # Entry point
├── public/
└── package.json
```

## Usage

### Register a New Account
1. Navigate to the Register page
2. Fill in your full name, email, and password
3. Password must meet requirements:
   - At least 8 characters
   - Contains uppercase and lowercase letters
   - Contains at least one number
   - Contains at least one special character (@$!%*?&)
4. Click "Register"

### Login
1. Enter your registered email and password
2. Click "Login"
3. You'll be redirected to your dashboard

### Update Profile
1. On the dashboard, click "Edit Profile"
2. Update your name
3. Click "Save"

### Logout
- Click the "Logout" button in the header or navbar

## Responsive Design

The app is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- Database storage (MongoDB/PostgreSQL)
- JWT authentication
- Password reset functionality
- Email verification
- Profile picture upload
- Dark mode toggle

## License

This project is open source and available under the MIT License.

## Author

Created as a portfolio project to demonstrate React development skills.
