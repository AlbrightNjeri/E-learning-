let courses = [];
let completedCourses = [];
let courseProgress = [];
let currentCourse = null;

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetch all courses from the backend
 */
async function fetchCourses() {
    try {
        const response = await fetch('/api/courses');
        if (!response.ok) throw new Error('Failed to fetch courses');
        courses = await response.json();
        return courses;
    } catch (error) {
        console.error('Error fetching courses:', error);
        showError('Failed to load courses. Please refresh the page.');
        return [];
    }
}

/**
 * Fetch course completions from the backend
 */
async function fetchCompletions() {
    try {
        const response = await fetch('/api/completions');
        if (!response.ok) throw new Error('Failed to fetch completions');
        completedCourses = await response.json();
        return completedCourses;
    } catch (error) {
        console.error('Error fetching completions:', error);
        return [];
    }
}

/**
 * Fetch course progress from the backend
 */
async function fetchProgress() {
    try {
        const response = await fetch('/api/progress');
        if (!response.ok) throw new Error('Failed to fetch progress');
        courseProgress = await response.json().progress;
        return courseProgress;
    } catch (error) {
        console.error('Error fetching progress:', error);
        return [];
    }
}

/**
 * Update course progress on the backend
 */
async function updateCourseProgress(courseId, progress) {
    try {
        const response = await fetch('/api/progress', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ courseId, progress })
        });
        
        if (!response.ok) throw new Error('Failed to update progress');
        
        const data = await response.json();
        courseProgress = data.progress;
        return true;
    } catch (error) {
        console.error('Error updating progress:', error);
        showError('Failed to save progress.');
        return false;
    }
}

/**
 * Mark a course as completed on the backend
 */
async function markCourseCompleted(courseId) {
    try {
        const response = await fetch('/api/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ courseId })
        });
        
        if (!response.ok) throw new Error('Failed to mark course as completed');
        
        const data = await response.json();
        completedCourses = data.completions;
        // Update progress to 100% when marking as completed
        await updateCourseProgress(courseId, 100);
        return true;
    } catch (error) {
        console.error('Error marking course as completed:', error);
        showError('Failed to save completion status.');
        return false;
    }
}

/**
 * Remove course completion on the backend
 */
async function removeCourseCompletion(courseId) {
    try {
        const response = await fetch(`/api/completions/${courseId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to remove completion');
        
        const data = await response.json();
        completedCourses = data.completions;
        // Reset progress to 0 when marking as incomplete
        await updateCourseProgress(courseId, 0);
        return true;
    } catch (error) {
        console.error('Error removing completion:', error);
        showError('Failed to update completion status.');
        return false;
    }
}

// ============================================
// UI RENDERING FUNCTIONS
// ============================================

/**
 * Render courses with optional filtering
 * @param {Array} coursesToRender - Courses to display (filtered or unfiltered)
 */
function renderFilteredCourses(coursesToRender = courses) {
    const coursesGrid = document.getElementById('coursesGrid');
    
    if (coursesToRender.length === 0) {
        coursesGrid.innerHTML = '<div class="loading">No courses available.</div>';
        return;
    }
    
    coursesGrid.innerHTML = coursesToRender.map(course => {
        const isCompleted = completedCourses.includes(course.id);
        const completedClass = isCompleted ? 'completed' : '';
        const completionBadge = isCompleted ? '<div class="completion-badge">✓</div>' : '';
        const progress = courseProgress.find(p => p.courseId === course.id)?.progress || 0;
        
        return `
            <div class="course-card ${completedClass}" data-course-id="${course.id}">
                ${completionBadge}
                <div class="course-thumbnail">${course.thumbnail}</div>
                <div class="course-body">
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.shortDescription}</p>
                    <div class="course-footer">
                        <span class="course-meta-item">
                            <span>⏱️</span>
                            <span>${course.duration}</span>
                        </span>
                        <span class="difficulty-badge difficulty-${course.difficulty.toLowerCase()}">
                            ${course.difficulty}
                        </span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Add click event listeners to all course cards
    document.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => {
            const courseId = parseInt(card.dataset.courseId);
            openCourseModal(courseId);
        });
    });
}

/**
 * Render all courses to the grid
 */
function renderCourses() {
    renderFilteredCourses(courses); // Default to all courses
}

/**
 * Open the course details modal
 */
function openCourseModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    currentCourse = course;
    const modal = document.getElementById('courseModal');
    const isCompleted = completedCourses.includes(courseId);
    const progress = courseProgress.find(p => p.courseId === courseId)?.progress || 0;
    
    // Populate modal content
    document.getElementById('modalThumbnail').textContent = course.thumbnail;
    document.getElementById('modalTitle').textContent = course.title;
    document.getElementById('modalInstructor').textContent = course.instructor;
    document.getElementById('modalDuration').textContent = course.duration;
    document.getElementById('modalDifficulty').textContent = course.difficulty;
    document.getElementById('modalDescription').textContent = course.fullDescription;
    
    // Render learning objectives
    const objectivesList = document.getElementById('modalObjectives');
    objectivesList.innerHTML = course.learningObjectives
        .map(obj => `<li>${obj}</li>`)
        .join('');
    
    // Render modules with progress
    const modulesList = document.getElementById('modalModules');
    modulesList.innerHTML = course.modules
        .map((module, index) => `
            <div class="module-item">
                <span class="module-title">${module.title}</span>
                <span class="module-duration">${module.duration}</span>
                <button class="module-complete-btn" data-module-index="${index}">
                    ${progress >= ((index + 1) / course.modules.length) * 100 ? '✓ Completed' : 'Mark Complete'}
                </button>
            </div>
        `)
        .join('');
    
    // Update completion buttons
    const completeBtn = document.getElementById('completeBtn');
    const uncompleteBtn = document.getElementById('uncompleteBtn');
    
    if (isCompleted) {
        completeBtn.style.display = 'none';
        uncompleteBtn.style.display = 'flex';
    } else {
        completeBtn.style.display = 'flex';
        uncompleteBtn.style.display = 'none';
    }
    
    // Add progress bar to modal
    const courseHeader = document.querySelector('.course-header');
    courseHeader.insertAdjacentHTML('beforeend', `
        <div class="modal-progress-bar">
            <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
    `);
    
    // Add event listeners for module completion buttons
    document.querySelectorAll('.module-complete-btn').forEach(btn => {
        btn.addEventListener('click', () => handleModuleComplete(courseId, btn.dataset.moduleIndex));
    });
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/**
 * Close the course details modal
 */
function closeCourseModal() {
    const modal = document.getElementById('courseModal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
    currentCourse = null;
}

/**
 * Show error message to user
 */
function showError(message) {
    // Simple error display - you could enhance this with a toast notification
    alert(message);
}

/**
 * Show success message to user
 */
function showSuccess(message) {
    // Simple success display - you could enhance this with a toast notification
    console.log('Success:', message);
}

/**
 * Set active tab by updating the 'active' class
 */
function setActiveTab(tabId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const activeTab = document.getElementById(tabId);
    if (activeTab) {
        activeTab.classList.add('active');
    }
}

// ============================================
// EVENT HANDLERS
// ============================================

/**
 * Handle marking course as completed
 */
async function handleMarkCompleted() {
    if (!currentCourse) return;
    
    const success = await markCourseCompleted(currentCourse.id);
    if (success) {
        showSuccess('Course marked as completed!');
        renderCourses(); // Refresh the course grid
        
        // Update modal buttons
        document.getElementById('completeBtn').style.display = 'none';
        document.getElementById('uncompleteBtn').style.display = 'flex';
    }
}

/**
 * Handle marking course as incomplete
 */
async function handleMarkIncomplete() {
    if (!currentCourse) return;
    
    const success = await removeCourseCompletion(currentCourse.id);
    if (success) {
        showSuccess('Course marked as incomplete.');
        renderCourses(); // Refresh the course grid
        
        // Update modal buttons
        document.getElementById('completeBtn').style.display = 'flex';
        document.getElementById('uncompleteBtn').style.display = 'none';
    }
}

/**
 * Handle module completion
 */
async function handleModuleComplete(courseId, moduleIndex) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    const totalModules = course.modules.length;
    const completedModules = parseInt(moduleIndex) + 1;
    const progress = Math.min(100, Math.round((completedModules / totalModules) * 100));
    
    const success = await updateCourseProgress(courseId, progress);
    if (success) {
        showSuccess(`Progress updated to ${progress}%`);
        renderCourses();
        openCourseModal(courseId); // Refresh modal to update button states
    }
}

/**
 * Handle My Learning tab click to show only completed courses
 */
function handleMyLearningClick() {
    setActiveTab('myLearningTab');
    const completedCoursesList = courses.filter(course => completedCourses.includes(course.id));
    renderFilteredCourses(completedCoursesList);
}

/**
 * Handle All Courses tab click to show all courses
 */
function handleAllCoursesClick() {
    setActiveTab('allCoursesTab');
    renderCourses();
}

/**
 * Initialize the application
 */
async function init() {
    console.log('🚀 Initializing E-Learning Platform...');
    
    // Fetch data from backend
    await fetchCourses();
    await fetchCompletions();
    await fetchProgress();
    
    // Render initial UI
    renderCourses();
    
    // Set up event listeners
    setupEventListeners();
    
    console.log('✅ Application initialized successfully!');
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Modal close button
    const closeBtn = document.querySelector('.modal-close');
    closeBtn.addEventListener('click', closeCourseModal);
    
    // Modal overlay (close on click)
    const overlay = document.querySelector('.modal-overlay');
    overlay.addEventListener('click', closeCourseModal);
    
    // Complete/Uncomplete buttons
    const completeBtn = document.getElementById('completeBtn');
    const uncompleteBtn = document.getElementById('uncompleteBtn');
    
    completeBtn.addEventListener('click', handleMarkCompleted);
    uncompleteBtn.addEventListener('click', handleMarkIncomplete);
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('courseModal');
            if (modal.classList.contains('active')) {
                closeCourseModal();
            }
        }
    });
    
    // My Learning tab
    const myLearningTab = document.getElementById('myLearningTab');
    if (myLearningTab) {
        myLearningTab.addEventListener('click', handleMyLearningClick);
    }
    
    // All Courses tab
    const allCoursesTab = document.getElementById('allCoursesTab');
    if (allCoursesTab) {
        allCoursesTab.addEventListener('click', handleAllCoursesClick);
    }
}

// ============================================
// START APPLICATION
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', init);