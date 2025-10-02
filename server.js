const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Data file paths
const COURSES_FILE = path.join(__dirname, 'data', 'courses.json');
const COMPLETIONS_FILE = path.join(__dirname, 'data', 'completions.json');

// Initialize data files if they don't exist
async function initializeDataFiles() {
  try {
    await fs.mkdir('data', { recursive: true });
    
    // Check if courses.json exists
    try {
      await fs.access(COURSES_FILE);
    } catch {
      // Create initial courses data
      const initialCourses = [
        {
          id: 1,
          title: "Full Stack Web Development",
          shortDescription: "Master modern web development with React, Node.js, and MongoDB",
          fullDescription: "This comprehensive course takes you from beginner to professional web developer. Learn how to build responsive, dynamic web applications using the latest technologies and best practices in the industry.",
          duration: "12 weeks",
          difficulty: "Intermediate",
          thumbnail: "💻",
          instructor: "Sarah Johnson",
          learningObjectives: [
            "Build responsive websites using HTML5, CSS3, and JavaScript",
            "Create dynamic single-page applications with React",
            "Develop RESTful APIs using Node.js and Express",
            "Implement database operations with MongoDB",
            "Deploy full-stack applications to the cloud"
          ],
          modules: [
            { id: 1, title: "HTML & CSS Fundamentals", duration: "1 week" },
            { id: 2, title: "JavaScript ES6+ Deep Dive", duration: "2 weeks" },
            { id: 3, title: "React Fundamentals", duration: "2 weeks" },
            { id: 4, title: "Node.js & Express", duration: "2 weeks" },
            { id: 5, title: "MongoDB & Database Design", duration: "2 weeks" },
            { id: 6, title: "Authentication & Security", duration: "1 week" },
            { id: 7, title: "Deployment & DevOps", duration: "1 week" },
            { id: 8, title: "Final Project", duration: "1 week" }
          ]
        },
        {
          id: 2,
          title: "Data Science with Python",
          shortDescription: "Learn data analysis, visualization, and machine learning with Python",
          fullDescription: "Dive into the world of data science and unlock the power of Python for analyzing complex datasets. This course covers everything from data manipulation to building predictive models using industry-standard tools.",
          duration: "10 weeks",
          difficulty: "Beginner",
          thumbnail: "📊",
          instructor: "Dr. Michael Chen",
          learningObjectives: [
            "Master Python programming for data analysis",
            "Perform data cleaning and preprocessing with Pandas",
            "Create compelling visualizations using Matplotlib and Seaborn",
            "Apply statistical analysis techniques to real datasets",
            "Build and evaluate machine learning models with scikit-learn",
            "Work with Jupyter Notebooks for interactive coding"
          ],
          modules: [
            { id: 1, title: "Python Basics for Data Science", duration: "1 week" },
            { id: 2, title: "NumPy for Numerical Computing", duration: "1 week" },
            { id: 3, title: "Pandas for Data Manipulation", duration: "2 weeks" },
            { id: 4, title: "Data Visualization", duration: "1.5 weeks" },
            { id: 5, title: "Statistical Analysis", duration: "1.5 weeks" },
            { id: 6, title: "Introduction to Machine Learning", duration: "2 weeks" },
            { id: 7, title: "Real-world Data Projects", duration: "1 week" }
          ]
        },
        {
          id: 3,
          title: "Digital Marketing Mastery",
          shortDescription: "Complete guide to SEO, social media, content marketing, and analytics",
          fullDescription: "Transform your digital marketing skills with this comprehensive course. Learn how to create effective marketing strategies, optimize for search engines, engage audiences on social media, and measure your success with analytics.",
          duration: "8 weeks",
          difficulty: "Beginner",
          thumbnail: "📱",
          instructor: "Emma Rodriguez",
          learningObjectives: [
            "Develop comprehensive digital marketing strategies",
            "Master SEO techniques to improve search rankings",
            "Create engaging content for multiple platforms",
            "Run effective social media campaigns",
            "Use Google Analytics to track and optimize performance",
            "Understand paid advertising on Google and Facebook"
          ],
          modules: [
            { id: 1, title: "Digital Marketing Foundations", duration: "1 week" },
            { id: 2, title: "SEO & Search Marketing", duration: "2 weeks" },
            { id: 3, title: "Content Marketing Strategy", duration: "1.5 weeks" },
            { id: 4, title: "Social Media Marketing", duration: "1.5 weeks" },
            { id: 5, title: "Email Marketing", duration: "1 week" },
            { id: 6, title: "Analytics & Optimization", duration: "1 week" }
          ]
        }
      ];
      await fs.writeFile(COURSES_FILE, JSON.stringify(initialCourses, null, 2));
    }
    
    // Check if completions.json exists
    try {
      await fs.access(COMPLETIONS_FILE);
    } catch {
      await fs.writeFile(COMPLETIONS_FILE, JSON.stringify([], null, 2));
    }
  } catch (error) {
    console.error('Error initializing data files:', error);
  }
}

// API Routes

// Get all courses
app.get('/api/courses', async (req, res) => {
  try {
    const data = await fs.readFile(COURSES_FILE, 'utf8');
    const courses = JSON.parse(data);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// Get single course by ID
app.get('/api/courses/:id', async (req, res) => {
  try {
    const data = await fs.readFile(COURSES_FILE, 'utf8');
    const courses = JSON.parse(data);
    const course = courses.find(c => c.id === parseInt(req.params.id));
    
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ error: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch course' });
  }
});

// Get all completions
app.get('/api/completions', async (req, res) => {
  try {
    const data = await fs.readFile(COMPLETIONS_FILE, 'utf8');
    const completions = JSON.parse(data);
    res.json(completions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch completions' });
  }
});

// Mark course as completed
app.post('/api/completions', async (req, res) => {
  try {
    const { courseId } = req.body;
    
    if (!courseId) {
      return res.status(400).json({ error: 'Course ID is required' });
    }
    
    const data = await fs.readFile(COMPLETIONS_FILE, 'utf8');
    const completions = JSON.parse(data);
    
    // Check if already completed
    if (!completions.includes(courseId)) {
      completions.push(courseId);
      await fs.writeFile(COMPLETIONS_FILE, JSON.stringify(completions, null, 2));
    }
    
    res.json({ success: true, completions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to mark course as completed' });
  }
});

// Remove completion
app.delete('/api/completions/:courseId', async (req, res) => {
  try {
    const courseId = parseInt(req.params.courseId);
    const data = await fs.readFile(COMPLETIONS_FILE, 'utf8');
    let completions = JSON.parse(data);
    
    completions = completions.filter(id => id !== courseId);
    await fs.writeFile(COMPLETIONS_FILE, JSON.stringify(completions, null, 2));
    
    res.json({ success: true, completions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove completion' });
  }
});

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Initialize and start server
initializeDataFiles().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 E-Learning Platform running on http://localhost:${PORT}`);
    console.log(`📚 API endpoints available at http://localhost:${PORT}/api/courses`);
  });
});