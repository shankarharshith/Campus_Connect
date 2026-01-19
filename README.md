# Campus Connect - Lost & Found MVP

A simple Lost & Found system for college campuses.

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

## Installation
1.  Navigate to the project directory:
    ```bash
    cd c:/Users/harsha/Desktop/campus_connect
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
    (Dependencies: express, mongoose, ejs, bcrypt, express-session, dotenv)

## Running the Application
1.  Start the MongoDB server (if not already running).
2.  Start the application:
    ```bash
    npm start
    ```
3.  Open your browser and visit: `http://localhost:3000`

## Features
- **Authentication**: Sign up and Login (with password hashing).
- **Dashboard**: View recent lost items.
- **Report Lost Item**: Submit details about a lost item.
- **Report Found Item**: Submit details about a found item.
- **View All**: List all lost and found items in reverse chronological order.

## Project Structure
- `server.js`: Main entry point.
- `models/`: Database schemas (User, Item).
- `controllers/`: Logic for Auth and Items.
- `routes/`: Validates and links URLs to Controllers.
- `views/`: EJS templates for the UI.
- `public/`: CSS and Client-side JS.
