// Quiz data
        const quizData = [
            {
                question: "1. Before the pyramids, ancient Egyptians were buried in flat-roofed, rectangular tombs with sloping sides. What were these structures called?",
                options: ["A. Obelisks", "B. Mastabas", "C. Sarcophagi", "D. Pylons"],
                answer: 1
            },
            {
                question: "2. The ancient Egyptian language evolved and was used for religious texts into the Middle Ages. What is this late form of the language called?",
                options: ["A. Hieratic", "B. Demotic", "C. Coptic", "D. Phoenician"],
                answer: 2
            },
            {
                question: "3. What is the name of the massive, historic cemetery in Cairo where a community has lived among the tombs for centuries?",
                options: ["A. The Valley of the Kings", "B. The Giza Necropolis", "C. The City of the Dead", "D. The Memphis Necropolis"],
                answer: 2
            },
            {
                question: "4. Which of these is considered Egypt's national dish, a hearty mix of rice, lentils, pasta, and chickpeas topped with a spicy tomato sauce?",
                options: ["A. Falafel", "B. Koshari", "C. Ful Medames", "D. Shawarma"],
                answer: 1
            },
            {
                question: "5. Aside from the famous Aswan High Dam, what is the name of the older, smaller dam built downstream by the British in 1902?",
                options: ["A. The Nile Barrage", "B. The Low Dam", "C. The Old Aswan Dam", "D. The British Dam"],
                answer: 2
            },
            {
                question: "6. Which ancient Egyptian goddess, depicted as a cat or a lioness, was the protector of the home and bringer of joy?",
                options: ["A. Isis", "B. Sekhmet", "C. Bastet", "D. Hathor"],
                answer: 2
            },
            {
                question: "7. What is the name of the vast depression in the Western Desert of Egypt, known for its massive salt pans and being one of the lowest points in Africa?",
                options: ["A. White Desert", "B. Siwa Oasis", "C. Qattara Depression", "D. Kharga Oasis"],
                answer: 2
            },
            {
                question: "8. Which of these famous landmarks is actually located in modern-day Sudan, not Egypt, despite being built by the pharaohs of the New Kingdom of Egypt?",
                options: ["A. The Temple of Karnak", "B. The Temple of Philae", "C. The Temples of Abu Simbel", "D. The Pyramids of Meroë"],
                answer: 3
            },
            {
                question: "9. What is the name of the fertile, green oasis west of the Nile known for its extensive irrigation systems dating back to the Pharaohs and its large population of water birds?",
                options: ["A. Faiyum Oasis", "B. Bahariya Oasis", "C. Siwa Oasis", "D. Farafra Oasis"],
                answer: 0
            },
            {
                question: "10. Which modern-day Egyptian city was founded by Alexander the Great and became home to the legendary Great Library?",
                options: ["A. Cairo", "B. Memphis", "C. Thebes", "D. Alexandria"],
                answer: 3
            }
        ];

        // DOM elements
        const welcomeContainer = document.getElementById('welcome-container');
        const quizContainer = document.getElementById('quiz-container');
        const scoreContainer = document.getElementById('score-container');
        const questionElement = document.getElementById('question');
        const optionsElement = document.getElementById('options');
        const nextButton = document.getElementById('next-button');
        const restartButton = document.getElementById('restart-button');
        const scoreElement = document.getElementById('score');
        const startButton = document.getElementById('start-button');
        const reviewContainer = document.getElementById('review-container');

        // Quiz state
        let currentQuestionIndex = 0;
        let score = 0;
        let userAnswers = [];

        // Initialize quiz
        function initQuiz() {
            welcomeContainer.classList.add('hidden');
            quizContainer.classList.remove('hidden');
            scoreContainer.classList.add('hidden');
            
            currentQuestionIndex = 0;
            score = 0;
            userAnswers = [];
            
            loadQuestion();
        }

        // Load question function
        function loadQuestion() {
            const currentQuestion = quizData[currentQuestionIndex];
            
            // Update question text
            questionElement.textContent = currentQuestion.question;
            
            // Clear previous options
            optionsElement.innerHTML = '';
            
            // Create buttons for each option
            currentQuestion.options.forEach((option, index) => {
                const optionButton = document.createElement('button');
                optionButton.textContent = option;
                
                // If user has already answered this question, show correct/incorrect styling
                if (userAnswers[currentQuestionIndex] !== undefined) {
                    if (index === currentQuestion.answer) {
                        optionButton.classList.add('correct');
                    } else if (userAnswers[currentQuestionIndex] === index && index !== currentQuestion.answer) {
                        optionButton.classList.add('incorrect');
                    }
                    optionButton.disabled = true;
                } else {
                    optionButton.addEventListener('click', () => selectOption(index));
                }
                
                optionsElement.appendChild(optionButton);
            });
            
            // Update next button
            nextButton.disabled = userAnswers[currentQuestionIndex] === undefined;
            
            if (currentQuestionIndex === quizData.length - 1) {
                nextButton.textContent = 'Finish Quiz';
            } else {
                nextButton.textContent = 'Next Question';
            }
        }

        // Handle option selection
        function selectOption(optionIndex) {
            const currentQuestion = quizData[currentQuestionIndex];
            userAnswers[currentQuestionIndex] = optionIndex;
            
            // Disable all buttons
            const optionButtons = optionsElement.querySelectorAll('button');
            optionButtons.forEach(button => {
                button.disabled = true;
            });
            
            // Check if answer is correct
            if (optionIndex === currentQuestion.answer) {
                score++;
                optionButtons[optionIndex].classList.add('correct');
            } else {
                optionButtons[optionIndex].classList.add('incorrect');
                optionButtons[currentQuestion.answer].classList.add('correct');
            }
            
            // Enable next button
            nextButton.disabled = false;
        }

        // Show score and review
        function showScore() {
            quizContainer.classList.add('hidden');
            scoreContainer.classList.remove('hidden');
            
            scoreElement.textContent = `You scored ${score} out of ${quizData.length}`;
            
            // Create review of answers
            reviewContainer.innerHTML = '<h3>Review your answers:</h3>';
            quizData.forEach((question, index) => {
                const reviewItem = document.createElement('div');
                reviewItem.innerHTML = `
                    <p><strong>Question ${index + 1}:</strong> ${question.question}</p>
                    <p class="${userAnswers[index] === question.answer ? 'correct' : 'incorrect'}">
                        Your answer: ${question.options[userAnswers[index]]}
                    </p>
                    <p>Correct answer: ${question.options[question.answer]}</p>
                    <hr>
                `;
                reviewContainer.appendChild(reviewItem);
            });
        }

        // Event listeners
        startButton.addEventListener('click', initQuiz);
        
        nextButton.addEventListener('click', () => {
            if (currentQuestionIndex < quizData.length - 1) {
                currentQuestionIndex++;
                loadQuestion();
            } else {
                showScore();
            }
        });

        restartButton.addEventListener('click', initQuiz);