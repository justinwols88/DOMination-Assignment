Egypt Fundamentals Evaluation Quiz
A responsive and interactive web-based quiz application that tests your knowledge of ancient and modern Egypt.

Features
10 Engaging Questions: Covering various aspects of Egyptian history, culture, and geography

Interactive Interface: Clean, visually appealing design with black background and neon green accents

Immediate Feedback: Visual indicators for correct and incorrect answers

Score Tracking: Real-time score calculation throughout the quiz

Question Review: Detailed review of all answers at the end of the quiz

Responsive Design: Works on both desktop and mobile devices

Restart Functionality: Option to retake the quiz after completion

How to Use
Open the index.html file in any modern web browser

Click the "Start Quiz" button to begin

Read each question carefully and select your answer

After answering all questions, view your score and review your answers

Click "Restart Quiz" to try again

Technologies Used
HTML5: For page structure and content

CSS3: For styling and responsive design

JavaScript: For interactive functionality and quiz logic

File Structure
text
egypt-quiz/
│
├── index.html          # Main HTML file
├── README.md           # Project documentation (this file)
├── script.js           # Javascript document
└── styles.css          # CSS Customization

Adding New Questions
To add new questions to the quiz, modify the quizData array in the JavaScript section:

javascript
{
  question: "Your question here?",
  options: ["Option 1", "Option 2", "Option 3", "Option 4"],
  answer: 0 // Index of the correct option (0-3)
}
Styling Changes
The quiz uses CSS variables and a consistent color scheme that can be easily modified:

Background color: #000000

Primary accent color: #cafc00 (neon green/yellow)

Correct answer color: #2e7d32 (green)

Incorrect answer color: #c62828 (red)

Quiz Settings
You can adjust the following variables in the JavaScript code:

Number of questions

Question order (currently sequential)

Timing of automatic advancement after answering

Browser Compatibility
This quiz works on all modern browsers including:

Chrome (recommended)
Firefox
Safari
Edge

Future Enhancements
Potential improvements for future versions:

Timer functionality for each question

Difficulty levels (easy, medium, hard)

Sound effects for correct/incorrect answers

High score tracking with local storage

Category selection (history, culture, geography, etc.)

This README.md was brought to you in part by AI,
This site was crafted with love by Justin Wold!# DOMination-Assignment
# DOMination-Assignment
