MediSmart Backend
This directory contains the backend server for the MediSmart project. It's built with Node.js and Express, and it uses Socket.IO for real-time communication and SQLite for data persistence.

Features
REST API: Provides endpoints for AI-powered features like appointment scheduling, report summarization, and a medical chatbot.

WebSocket Server: Streams a simulated live camera feed to the frontend in real-time.

Database Integration: Uses SQLite to store data for appointments and chat logs.

Prerequisites
Node.js (version 14.x or newer)

npm (comes with Node.js)

Setup and Installation
Save the Files: Make sure all three files (server.js, database.js, package.json) are in the same directory.

Install Dependencies: Open a terminal or command prompt in that directory and run the following command to install the required packages:

npm install

Start the Server: Once the installation is complete, start the server with this command:

npm start

Confirmation: You should see the following output in your terminal, confirming that the server is running and the database is connected:

Connected to the SQLite database.
Appointments table is ready.
Chat logs table is ready.
MediSmart server running on http://localhost:5000

How It Works
The frontend (SMD WEB P5.html) is already configured to communicate with this backend at http://localhost:5000.

Simply open the HTML file in your browser, and it will automatically connect to this running server.

As you interact with the AI Assistant and Prototypes sections on the website, you will see log messages appearing in your backend terminal.

A new file named medismart.db will be created in the directory to store the database contents.