# 🎓 VibeCoding Academy - E-Learning Platform

A modern, full-stack mini e-learning platform built with Node.js, Express, and vanilla JavaScript. This project demonstrates course management, completion tracking, and a responsive user interface.

## 📋 Features

### ✅ Core Features Implemented

1. **Course Listing Page**
   - Displays 3 diverse courses (Web Development, Data Science, Digital Marketing)
   - Each course card shows: title, description, thumbnail, duration, and difficulty
   - Responsive grid layout that adapts to different screen sizes
   - Visual indicators for completed courses (checkmark badge and colored border)

2. **Course Details Modal**
   - Comprehensive course information including:
     - Full description and learning objectives
     - Complete module/lesson breakdown with duration
     - Instructor information
   - Smooth modal animations and transitions
   - Easy navigation back to course listing

3. **Course Completion Tracking**
   - Mark courses as completed/incomplete
   - Data persisted to backend JSON file
   - Visual feedback with badges and color changes
   - Real-time UI updates

### 🎨 Design Features

- Modern, clean interface with professional color scheme
- Smooth hover effects and transitions
- Fully responsive (mobile, tablet, desktop)
- Accessible design with proper semantic HTML
- Gradient backgrounds and shadow effects

## 🏗️ Project Structure

```
elearning-platform/
├── server.js              # Express server and API endpoints
├── package.json           # Node.js dependencies
├── data/                  # Backend data storage
│   ├── courses.json       # Course data (auto-generated)
│   └── completions.json   # Completion tracking (auto-generated)
└── public/                # Frontend files
    ├── index.html         # Main HTML structure
    ├── styles.css         # All styling
    └── script.js          # Frontend JavaScript
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Create the project directory:**
```bash
mkdir elearning-platform
cd elearning-platform
```

2. **Create the required folders:**
```bash
mkdir public
mkdir data
```

3. **Copy the files:**
   - Place `server.js` in the root directory
   - Place `package.json` in the root directory
   - Place `index.html`, `styles.css`, and `script.js` in the `public/` folder

4. **Install dependencies:**
```bash
npm install
```

5. **Start the server:**
```bash
npm start
```

6. **Open your browser:**
   Navigate to `http://localhost:3000`

### Development Mode

For auto-restart on file changes:
```bash
npm run dev
```

## 🔌 API Endpoints

The backend provides the following REST API endpoints:

### Courses

- `GET /api/courses` - Fetch all courses
- `GET /api/courses/:id` - Fetch a single course by ID

### Completions

- `GET /api/completions` - Fetch all completed course IDs
- `POST /api/completions` - Mark a course as completed
  - Body: `{ "courseId": 1 }`
- `DELETE /api/completions/:courseId` - Remove completion status

## 💾 Data Structure

### Course Object

```json
{
  "id": 1,
  "title": "Full Stack Web Development",
  "shortDescription": "Brief course description",
  "fullDescription": "Detailed course description",
  "duration": "12 weeks",
  "difficulty": "Intermediate",
  "thumbnail": "💻",
  "instructor": "Sarah Johnson",
  "learningObjectives": [
    "Objective 1",
    "Objective 2"
  ],
  "modules": [
    {
      "id": 1,
      "title": "Module Title",
      "duration": "1 week"
    }
  ]
}
```

### Completions Array

```json
[1, 3]  // Array of completed course IDs
```

## 🎯 How It Works

### Backend (server.js)

1. **Initialization:** 
   - Creates `data/` directory if it doesn't exist
   - Generates initial course data and empty completions file
   
2. **API Routes:**
   - Handles GET/POST/DELETE requests for courses and completions
   - Reads/writes to JSON files for data persistence
   
3. **Static Files:**
   - Serves frontend files from the `public/` directory

### Frontend (script.js)

1. **Data Fetching:**
   - Fetches courses and completions on page load
   - Stores data in JavaScript variables

2. **Rendering:**
   - Dynamically generates course cards with completion badges
   - Populates modal with detailed course information

3. **User Interactions:**
   - Course card clicks open the details modal
   - Complete/Incomplete buttons update backend and refresh UI
   - Modal can be closed via close button, overlay click, or ESC key

### Styling (styles.css)

- CSS custom properties (variables) for consistent theming
- Flexbox and Grid for responsive layouts
- Smooth transitions and hover effects
- Mobile-first responsive design with media queries

## 🎨 Customization

### Adding New Courses

Edit the `initialCourses` array in `server.js` (lines 34-147) before first run, or manually edit `data/courses.json`.

### Changing Colors

Modify CSS variables in `styles.css` (lines 18-38):

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #10b981;
    /* ... more variables */
}
```

### Adjusting Layout

Course grid columns are defined in `styles.css` (line 196):

```css
.courses-grid {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
}
```

## 🧪 Testing the Application

1. **View Courses:** Open the homepage to see all 3 courses
2. **Click a Course:** Click any course card to view details
3. **Mark Complete:** Click "Mark as Completed" button
4. **Check Persistence:** Refresh the page - completion status should persist
5. **Toggle Completion:** Click "Mark as Incomplete" to remove completion
6. **Responsive Design:** Resize browser window to test mobile layout

## 🐛 Troubleshooting

### Port 3000 already in use

Change the PORT in `server.js`:
```javascript
const PORT = 3001; // or any other available port
```

### Courses not loading

1. Check console for errors: Press F12 in browser
2. Verify `data/courses.json` exists and contains valid JSON
3. Ensure server is running: Check terminal for "🚀 E-Learning Platform running..."

### Completions not saving

1. Check file permissions on `data/completions.json`
2. Verify API calls in browser DevTools Network tab
3. Check server console for error messages

## 📚 Technologies Used

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Data Storage:** JSON files (file system)
- **Styling:** Custom CSS with Flexbox & Grid

## 🎓 Learning Outcomes

This project demonstrates:

- RESTful API design and implementation
- Asynchronous JavaScript (async/await, fetch API)
- DOM manipulation and event handling
- Responsive web design principles
- File system operations in Node.js
- State management in vanilla JavaScript
- Modern CSS features (Grid, Flexbox, custom properties)

## 🔮 Future Enhancements

- User authentication system
- Progress tracking per module
- Search and filter functionality
- Course ratings and reviews
- Video integration for lessons
- Certificate generation
- Database integration (MongoDB/PostgreSQL)

## 📝 License

MIT License - Feel free to use this project for learning purposes.

## 👨‍💻 Author

Created as a VibeCoding assignment to demonstrate full-stack web development skills.

---

**Happy Learning! 🚀**