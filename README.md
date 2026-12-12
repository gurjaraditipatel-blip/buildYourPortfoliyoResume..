# Portify – Portfolio & Resume Builder

Portify is a web-based Portfolio and Resume Builder that allows users to create their professional portfolios and resumes easily. Users can register, log in, add their personal information, education, skills and projects, and choose from different portfolio and resume templates.

The main goal of this project is to help students and job seekers build a professional online presence without requiring coding knowledge.

## 🚀 Features

- **User Authentication:** Secure Signup and Login functionality.
- **Dashboard:** Manage personal profile and portfolio details.
- **Profile Management:** Add and update personal information, education, skills and projects.
- **Portfolio Templates:** Choose from three different portfolio designs.
- **Resume Templates:** Select from Classic, Modern and Elegant resume designs.
- **Portfolio Preview:** View your portfolio using the selected template.
- **Resume Preview:** Preview your resume in a professional layout.
- **Protected Routes:** Only logged-in users can access dashboard and profile features.
- **Database Integration:** Store user accounts and profile information in MongoDB.

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript
- Bootstrap
- HTML5
- CSS3
- React Router DOM

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt.js

### Development Tools

- Visual Studio Code
- Git & GitHub
- Postman
- npm

## 📁 Project Structure

```text
portfolio-builder/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Profile.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── profileRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd portfolio-builder
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual MongoDB connection string and a secret key.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 6. Start the Backend Server

From the backend folder, run:

```bash
npm run dev
```

The backend server will run at:

`import.meta.env.VITE_API_URL`

### 7. Start the Frontend

Open another terminal in the project root folder and run:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

## 🗄️ Database

Portify uses MongoDB Atlas to store:

- User account details
- Personal profile information
- Education details
- Skills
- Projects
- Selected portfolio and resume templates

## 🔐 Authentication

JWT (JSON Web Token) is used for user authentication and route protection. Passwords are hashed using bcrypt.js before being stored in the database.

## 🎯 Project Objective

The objective of Portify is to provide a simple and user-friendly platform where students, freshers and professionals can create attractive portfolios and resumes using ready-made templates.

## 👩‍💻 Contributors

Developed as a group mini project for **CS-504(A) – Internet & Web Technology**.

## 📌 Future Enhancements

- Download resume as PDF.
- Add profile picture upload.
- Add more portfolio and resume templates.
- Improve portfolio customization.
- Deploy the application online.

---

**Portify – Build Your Identity. Showcase Your Skills.**
