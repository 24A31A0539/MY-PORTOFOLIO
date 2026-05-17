import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Get directory name since __dirname is not available in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { MongoMemoryServer } from 'mongodb-memory-server';

// Database Connection
const connectDB = async () => {
  try {
    let connStr = process.env.MONGODB_URI;
    
    if (!connStr) {
      console.log('No MONGODB_URI found. Starting in-memory MongoDB for local development...');
      const mongoServer = await MongoMemoryServer.create();
      connStr = mongoServer.getUri();
    }
    
    await mongoose.connect(connStr);
    console.log('MongoDB Connected to', connStr ? (connStr.includes('localhost') || connStr.includes('127.0.0.1') ? 'local memory server' : 'remote cluster') : '');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

connectDB();

// Project Schema & Model
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  tech: { type: String, required: true },
  desc: { type: String, required: true },
  link: { type: String, required: true },
});

const Project = mongoose.model('Project', projectSchema);

// API Routes
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Route to seed the database initially (run this once)
app.post('/api/seed', async (req, res) => {
  const initialProjects = [
    {
      title: "AI-Powered Expense Analytics Dashboard",
      tech: "Python, Pandas, Streamlit",
      desc: "Developed an intelligent expense analytics dashboard with category-wise analysis, monthly trends, anomaly detection, and predictive forecasting.",
      link: "https://github.com/24A31A0539/Expense-analytics-project"
    },
    {
      title: "Little Lives: Cancer Detection",
      tech: "Healthcare Analytics",
      desc: "Healthcare-focused team project for early cancer detection concepts for children under 10, focusing on planning and analytics.",
      link: "#"
    },
    {
      title: "Smart Yatra – Travel Planning",
      tech: "Hackathon Prototype",
      desc: "Travel planning prototype with route suggestion and travel assistance features developed in an agile team environment.",
      link: "https://github.com/24A31A0539/Smart-Yatra"
    },
    {
      title: "Focus Buddy – Productivity Tool",
      tech: "Structured Programming",
      desc: "Productivity application for task tracking and focus management using structured programming concepts.",
      link: "https://github.com/24A31A0539/focusbudddy_dti"
    }
  ];

  try {
    await Project.deleteMany(); // Clear existing
    await Project.insertMany(initialProjects);
    res.json({ message: 'Database seeded successfully with initial projects!' });
  } catch (error) {
    res.status(500).json({ message: 'Error seeding database' });
  }
});

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
