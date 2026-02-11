# Farmers LinkedIn - Project Setup Guide

This guide provides step-by-step instructions on how to set up and run both the **frontend (React)** and **backend (Node.js)** of this project.

## Prerequisites

Make sure you have the following installed on your system:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Git](https://git-scm.com/)

## Clone the Repository

```sh
git clone https://github.com/student-RGUKTNUZVID/Kisan_LinkedIn.git
cd farmers_linkdin
```

---

# Backend Setup

Navigate to the backend directory:

```sh
cd backend
```

### Install Dependencies

```sh
npm install
```

### Create Environment Variables

Create a `.env` file in the `backend` directory and add the required environment variables:

```sh
touch .env
```

Example `.env` file:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Start the Backend Server

```sh
npm run dev  # Starts the server in development mode
```

By default, the backend will run on `http://localhost:8080/`

---

# Frontend Setup

Navigate to the frontend directory:

```sh
cd ../frontend
```

### Install Dependencies

```sh
npm install
```

### Start the Frontend Server

```sh
npm run dev
```

By default, the frontend will run on `http://localhost:5173/`

---

# Running the Project

Once both the **backend** and **frontend** are running:

- Open the frontend in your browser at `http://localhost:5173/`
- The frontend will communicate with the backend at `http://localhost:8080/`

---

## Troubleshooting

- If you encounter permission issues, try running commands with `sudo`
- Ensure MongoDB is running if your backend depends on it
- Check the `.env` files to ensure they are correctly configured

---

Happy coding! 🚀

