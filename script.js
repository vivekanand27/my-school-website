// Global variables
let currentGame = null;
let isDrawing = false;
let lastX = 0;
let lastY = 0;
let userProgress = {
    math: 0,
    reading: 0,
    science: 0,
    history: 0,
    art: 0
};

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeArtStudio();
    initializeNavigation();
    loadUserProgress();
    addFloatingAnimations();
    startHistoryRotation(); // Start history topic rotation
    startScienceRotation(); // Start science topic rotation
    startStoryRotation(); // Start story rotation
    startComprehensionRotation(); // Start comprehension question rotation
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // Close menu with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Close mobile menu after clicking a link
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Function to close mobile menu
function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}

// Math Games
function startMathGame(gameType) {
    const gameArea = document.getElementById('math-game-area');
    const gameTitle = document.getElementById('game-title');
    const gameContent = document.getElementById('game-content');
    
    currentGame = gameType;
    gameTitle.textContent = getGameTitle(gameType);
    
    let gameHTML = '';
    
    switch(gameType) {
        case 'addition':
            gameHTML = createAdditionGame();
            break;
        case 'multiplication':
            gameHTML = createMultiplicationGame();
            break;
        case 'fractions':
            gameHTML = createFractionGame();
            break;
        case 'geometry':
            gameHTML = createGeometryGame();
            break;
    }
    
    gameContent.innerHTML = gameHTML;
    gameArea.classList.remove('hidden');
    
    // Initialize game-specific functionality
    initializeGame(gameType);
}

function getGameTitle(gameType) {
    const titles = {
        'addition': 'Addition Adventure',
        'multiplication': 'Multiplication Master',
        'fractions': 'Fraction Fun',
        'geometry': 'Geometry Quest'
    };
    return titles[gameType] || 'Math Game';
}

function createAdditionGame() {
    const num1 = Math.floor(Math.random() * 50) + 10;
    const num2 = Math.floor(Math.random() * 50) + 10;
    const correctAnswer = num1 + num2;
    
    // Generate 3 wrong answers that are close but different
    const wrongAnswers = [
        correctAnswer + Math.floor(Math.random() * 10) + 1,
        correctAnswer - Math.floor(Math.random() * 10) - 1,
        correctAnswer + Math.floor(Math.random() * 20) + 5
    ];
    
    // Shuffle answers
    const allAnswers = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
    
    return `
        <div class="math-game">
            <h3>What is ${num1} + ${num2}?</h3>
            <div class="answer-options">
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[0]}</button>
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[1]}</button>
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[2]}</button>
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[3]}</button>
            </div>
            <div class="game-feedback"></div>
        </div>
    `;
}

function createMultiplicationGame() {
    const num1 = Math.floor(Math.random() * 12) + 1;
    const num2 = Math.floor(Math.random() * 12) + 1;
    const correctAnswer = num1 * num2;
    
    // Generate 3 wrong answers that are close but different
    const wrongAnswers = [
        correctAnswer + num1,
        correctAnswer - num2,
        correctAnswer + Math.floor(Math.random() * 10) + 1
    ];
    
    // Shuffle answers
    const allAnswers = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
    
    return `
        <div class="math-game">
            <h3>What is ${num1} × ${num2}?</h3>
            <div class="answer-options">
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[0]}</button>
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[1]}</button>
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[2]}</button>
                <button class="answer-btn" onclick="checkAnswer(${correctAnswer}, this)">${allAnswers[3]}</button>
            </div>
            <div class="game-feedback"></div>
        </div>
    `;
}

function createFractionGame() {
    return `
        <div class="math-game">
            <h3>Which fraction is larger?</h3>
            <div class="fraction-comparison">
                <div class="fraction">
                    <span class="numerator">3</span>
                    <span class="fraction-line">—</span>
                    <span class="denominator">4</span>
                </div>
                <span class="vs">vs</span>
                <div class="fraction">
                    <span class="numerator">2</span>
                    <span class="fraction-line">—</span>
                    <span class="denominator">3</span>
                </div>
            </div>
            <div class="answer-options">
                <button class="answer-btn" onclick="checkFractionAnswer('3/4', this)">3/4</button>
                <button class="answer-btn" onclick="checkFractionAnswer('2/3', this)">2/3</button>
                <button class="answer-btn" onclick="checkFractionAnswer('equal', this)">They're equal</button>
            </div>
            <div class="game-feedback"></div>
        </div>
    `;
}

function createGeometryGame() {
    const shapes = ['circle', 'square', 'triangle', 'rectangle'];
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    
    return `
        <div class="math-game">
            <h3>How many sides does a ${randomShape} have?</h3>
            <div class="shape-display">
                <div class="shape ${randomShape}"></div>
            </div>
            <div class="answer-options">
                <button class="answer-btn" onclick="checkGeometryAnswer('${randomShape}', this)">${getShapeSides(randomShape)}</button>
                <button class="answer-btn" onclick="checkGeometryAnswer('${randomShape}', this)">${getShapeSides(randomShape) + 1}</button>
                <button class="answer-btn" onclick="checkGeometryAnswer('${randomShape}', this)">${getShapeSides(randomShape) - 1}</button>
                <button class="answer-btn" onclick="checkGeometryAnswer('${randomShape}', this)">${getShapeSides(randomShape) + 2}</button>
            </div>
            <div class="game-feedback"></div>
        </div>
    `;
}

function getShapeSides(shape) {
    const sides = {
        'circle': 0,
        'triangle': 3,
        'square': 4,
        'rectangle': 4
    };
    return sides[shape] || 0;
}

function checkAnswer(correctAnswer, button) {
    const userAnswer = parseInt(button.textContent);
    const feedback = document.querySelector('.game-feedback');
    
    if (userAnswer === correctAnswer) {
        button.style.background = '#4CAF50';
        button.style.color = 'white';
        feedback.innerHTML = '<p class="correct">🎉 Correct! Great job!</p>';
        updateProgress('math', 10);
        setTimeout(() => {
            startMathGame(currentGame);
        }, 2000);
    } else {
        button.style.background = '#f44336';
        button.style.color = 'white';
        feedback.innerHTML = '<p class="incorrect">❌ Try again! The answer is ' + correctAnswer + '</p>';
        setTimeout(() => {
            button.style.background = '';
            button.style.color = '';
            feedback.innerHTML = '';
        }, 2000);
    }
}

function checkFractionAnswer(correctAnswer, button) {
    const userAnswer = button.textContent;
    const feedback = document.querySelector('.game-feedback');
    
    if (userAnswer === '3/4') {
        button.style.background = '#4CAF50';
        button.style.color = 'white';
        feedback.innerHTML = '<p class="correct">🎉 Correct! 3/4 is larger than 2/3!</p>';
        updateProgress('math', 10);
        setTimeout(() => {
            startMathGame(currentGame);
        }, 2000);
    } else {
        button.style.background = '#f44336';
        button.style.color = 'white';
        feedback.innerHTML = '<p class="incorrect">❌ Try again! 3/4 is larger than 2/3</p>';
        setTimeout(() => {
            button.style.background = '';
            button.style.color = '';
            feedback.innerHTML = '';
        }, 2000);
    }
}

function checkGeometryAnswer(shape, button) {
    const correctSides = getShapeSides(shape);
    const userAnswer = parseInt(button.textContent);
    const feedback = document.querySelector('.game-feedback');
    
    if (userAnswer === correctSides) {
        button.style.background = '#4CAF50';
        button.style.color = 'white';
        feedback.innerHTML = '<p class="correct">🎉 Correct! Well done!</p>';
        updateProgress('math', 10);
        setTimeout(() => {
            startMathGame(currentGame);
        }, 2000);
    } else {
        button.style.background = '#f44336';
        button.style.color = 'white';
        feedback.innerHTML = '<p class="incorrect">❌ Try again! A ' + shape + ' has ' + correctSides + ' sides</p>';
        setTimeout(() => {
            button.style.background = '';
            button.style.color = '';
            feedback.innerHTML = '';
        }, 2000);
    }
}

function closeGame() {
    document.getElementById('math-game-area').classList.add('hidden');
    currentGame = null;
}

// Initialize game functionality
function initializeGame(gameType) {
    // This function can be used for future game initialization
    console.log(`Initializing ${gameType} game`);
}

// Art Studio
function initializeArtStudio() {
    const canvas = document.getElementById('artCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 600;
    canvas.height = 400;
    
    // Drawing event listeners
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch support for mobile
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
}

function startDrawing(e) {
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
}

function draw(e) {
    if (!isDrawing) return;
    
    const ctx = e.target.getContext('2d');
    const color = document.getElementById('colorPicker').value;
    const size = document.getElementById('brushSize').value;
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    [lastX, lastY] = [e.offsetX, e.offsetY];
}

function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = e.target.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    
    if (e.type === 'touchstart') {
        startDrawing({ offsetX: x, offsetY: y });
    } else if (e.type === 'touchmove') {
        draw({ offsetX: x, offsetY: y, target: e.target });
    }
}

function stopDrawing() {
    isDrawing = false;
}

function clearCanvas() {
    const canvas = document.getElementById('artCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function saveArt() {
    const canvas = document.getElementById('artCanvas');
    const link = document.createElement('a');
    link.download = 'my-artwork.png';
    link.href = canvas.toDataURL();
    link.click();
    updateProgress('art', 5);
}

function selectColoring(type) {
    alert(`You selected ${type} coloring page! This feature will open a printable coloring page.`);
    updateProgress('art', 3);
}

function addSticker() {
    const stickers = ['🌟', '🎈', '🎁', '🎪', '🎭', '🎨', '🎯', '🎲'];
    const randomSticker = stickers[Math.floor(Math.random() * stickers.length)];
    alert(`Added ${randomSticker} sticker to your art!`);
    updateProgress('art', 2);
}

// Reading Activities with Auto-Changing Questions
let currentComprehensionIndex = 0;
let currentQuestion = null;
let comprehensionQuestions = [
    // Emma's Adventure Questions
    {
        story: 'Emma',
        questions: [
            {
                question: "What happened to Emma in the Magic Library?",
                options: [
                    "She found a regular book",
                    "She was transported to magical worlds",
                    "She met a librarian",
                    "She fell asleep"
                ],
                correct: 1,
                explanation: "Emma discovered that each story she read could take her to different magical places!"
            },
            {
                question: "What was the name of the book Emma picked up?",
                options: [
                    "The Magic Kingdom",
                    "The Lost Kingdom",
                    "The Hidden Kingdom",
                    "The Golden Kingdom"
                ],
                correct: 1,
                explanation: "Emma picked up a dusty old book called 'The Lost Kingdom'!"
            },
            {
                question: "What did the wizard ask Emma to help with?",
                options: [
                    "Find a lost treasure",
                    "Restore the lost kingdom to its former glory",
                    "Defeat a dragon",
                    "Learn magic spells"
                ],
                correct: 1,
                explanation: "The wizard asked Emma to help restore the lost kingdom to its former glory!"
            },
            {
                question: "How did Emma break the sorcerer's curse?",
                options: [
                    "By using magic spells",
                    "By telling stories to everyone she met",
                    "By fighting the sorcerer",
                    "By finding a magic wand"
                ],
                correct: 1,
                explanation: "Emma broke the curse by telling stories to everyone she met!"
            }
        ]
    },
    // Alex's Journey Questions
    {
        story: 'Alex',
        questions: [
            {
                question: "What did Alex find in the school library?",
                options: [
                    "A regular history book",
                    "A mysterious book with a golden lock",
                    "A magic wand",
                    "A time machine"
                ],
                correct: 1,
                explanation: "Alex found a mysterious book with a golden lock on the cover!"
            },
            {
                question: "What is the name of the keeper of the Time Library?",
                options: [
                    "Zeus",
                    "Chronos",
                    "Atlas",
                    "Hermes"
                ],
                correct: 1,
                explanation: "Chronos is the keeper of all stories from the past, present, and future!"
            },
            {
                question: "Where did Alex want to visit in ancient Egypt?",
                options: [
                    "The Nile River",
                    "The pyramids being built",
                    "The pharaoh's palace",
                    "The sphinx"
                ],
                correct: 1,
                explanation: "Alex wanted to visit ancient Egypt to see the pyramids being built!"
            },
            {
                question: "What was the name of the young worker Alex met?",
                options: [
                    "Nefer",
                    "Ramses",
                    "Tut",
                    "Cleo"
                ],
                correct: 0,
                explanation: "Alex met a young worker named Nefer who was building the pyramid!"
            }
        ]
    },
    // Maya's Quest Questions
    {
        story: 'Maya',
        questions: [
            {
                question: "What did the villagers say about the dragon?",
                options: [
                    "It was friendly and helpful",
                    "It was lonely and wanted someone to read to it",
                    "It was scary and dangerous",
                    "It was protecting treasure"
                ],
                correct: 1,
                explanation: "Maya thought the dragon was lonely and just wanted someone to read to it!"
            },
            {
                question: "What is the name of the dragon guardian?",
                options: [
                    "Draco",
                    "Eldrin",
                    "Flame",
                    "Storm"
                ],
                correct: 1,
                explanation: "The dragon's name is Eldrin, the guardian of stories!"
            },
            {
                question: "What did Maya bring with her to the dragon's library?",
                options: [
                    "A sword and shield",
                    "Her favorite books to share",
                    "Food and water",
                    "A magic potion"
                ],
                correct: 1,
                explanation: "Maya brought her favorite books to share with the dragon!"
            },
            {
                question: "What did Eldrin give Maya when she left?",
                options: [
                    "A magic sword",
                    "A story starter book",
                    "A golden key",
                    "A dragon scale"
                ],
                correct: 1,
                explanation: "Eldrin gave Maya a small, glowing book called a 'story starter'!"
            }
        ]
    },
    // Sam's Discovery Questions
    {
        story: 'Sam',
        questions: [
            {
                question: "What did Sam notice floating in the sky?",
                options: [
                    "A hot air balloon",
                    "A small island with a building on top",
                    "A cloud shaped like a library",
                    "A flying bird"
                ],
                correct: 1,
                explanation: "Sam noticed a small island with a building floating in the sky!"
            },
            {
                question: "What was the name of the librarian with butterfly wings?",
                options: [
                    "Flora",
                    "Luna",
                    "Stella",
                    "Aurora"
                ],
                correct: 1,
                explanation: "The librarian with butterfly wings is named Luna!"
            },
            {
                question: "How does the floating island stay in the sky?",
                options: [
                    "Magic spells",
                    "The power of imagination",
                    "Hot air balloons",
                    "Rocket engines"
                ],
                correct: 1,
                explanation: "The island floats on the power of imagination!"
            },
            {
                question: "Why do the books fly around in the library?",
                options: [
                    "They're magic books",
                    "They're so excited to be read",
                    "The wind blows them",
                    "They have wings"
                ],
                correct: 1,
                explanation: "The books fly because they're so excited to be read!"
            }
        ]
    }
];

function startReadingActivity(type) {
    console.log('startReadingActivity called with type:', type);
    
    if (type === 'comprehension') {
        console.log('Starting comprehension quiz...');
        // Show the interactive comprehension quiz instead of alert
        showComprehensionQuiz();
        updateProgress('reading', 8);
    } else if (type === 'spelling') {
        console.log('Starting spelling practice...');
        const content = `
            🐝 Spelling Bee Practice
            
            Spell these words:
            1. Magnificent - M-A-G-N-I-F-I-C-E-N-T
            2. Adventure - A-D-V-E-N-T-U-R-E
            3. Library - L-I-B-R-A-R-Y
            4. Magical - M-A-G-I-C-A-L
            5. Wonderful - W-O-N-D-E-R-F-U-L
            
            Great job! Keep practicing!
        `;
        alert(content);
        updateProgress('reading', 8);
    } else {
        console.log('Unknown reading activity type:', type);
    }
}

// Auto-change comprehension questions every 2 minutes
function startComprehensionRotation() {
    setInterval(() => {
        currentComprehensionIndex = (currentComprehensionIndex + 1) % 4; // 4 questions per story
        updateComprehensionDisplay();
    }, 120000); // 2 minutes = 120,000 milliseconds
}

function showComprehensionQuiz() {
    const currentStory = magicLibraryStories[currentStoryIndex];
    const storyName = currentStory.title.split(' - ')[0].split(' ').pop(); // Extract story name
    const storyQuestions = comprehensionQuestions.find(q => q.story === storyName);
    
    if (storyQuestions) {
        currentQuestion = storyQuestions.questions[currentComprehensionIndex % storyQuestions.questions.length];
        
        const quizHTML = `
            <div class="comprehension-quiz">
                <h3>📚 Reading Comprehension Quiz</h3>
                <p><strong>Story:</strong> ${currentStory.title}</p>
                <div class="question-area">
                    <h4>Question:</h4>
                    <p>${currentQuestion.question}</p>
                </div>
                <div class="answer-options">
                    <button class="quiz-btn" onclick="checkComprehensionAnswer(0)">A) ${currentQuestion.options[0]}</button>
                    <button class="quiz-btn" onclick="checkComprehensionAnswer(1)">B) ${currentQuestion.options[1]}</button>
                    <button class="quiz-btn" onclick="checkComprehensionAnswer(2)">C) ${currentQuestion.options[2]}</button>
                    <button class="quiz-btn" onclick="checkComprehensionAnswer(3)">D) ${currentQuestion.options[3]}</button>
                </div>
                <div class="quiz-feedback"></div>
            </div>
        `;
        
        // Create modal for quiz
        const modal = document.createElement('div');
        modal.className = 'quiz-modal';
        modal.innerHTML = quizHTML;
        document.body.appendChild(modal);
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Add close button
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 15px;
            background: #f44336;
            color: white;
            border: none;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            cursor: pointer;
            font-size: 16px;
        `;
        closeBtn.onclick = () => modal.remove();
        modal.querySelector('.comprehension-quiz').appendChild(closeBtn);
    } else {
        alert('No questions available for the current story. Please try again later.');
    }
}

function checkComprehensionAnswer(selectedAnswer) {
    if (!currentQuestion) {
        alert('Error: No question loaded. Please try again.');
        return;
    }
    
    const feedback = document.querySelector('.quiz-feedback');
    const buttons = document.querySelectorAll('.quiz-btn');
    
    if (!feedback || !buttons.length) {
        alert('Error: Quiz elements not found. Please try again.');
        return;
    }
    
    // Disable all buttons after any answer
    buttons.forEach(btn => btn.disabled = true);
    
    if (selectedAnswer === currentQuestion.correct) {
        feedback.innerHTML = '<p class="correct">🎉 Correct! Great job!</p>';
        updateProgress('reading', 10);
    } else {
        feedback.innerHTML = '<p class="incorrect">❌ That\'s not quite right.</p>';
    }
    
    // Always show the correct answer and explanation
    const correctOption = String.fromCharCode(65 + currentQuestion.correct);
    feedback.innerHTML += `
        <div class="answer-explanation">
            <p><strong>Correct Answer: ${correctOption}) ${currentQuestion.options[currentQuestion.correct]}</strong></p>
            <p><em>${currentQuestion.explanation}</em></p>
        </div>
    `;
    
    // Close quiz after 4 seconds to give time to read explanation
    setTimeout(() => {
        const modal = document.querySelector('.quiz-modal');
        if (modal) modal.remove();
    }, 4000);
}

function updateComprehensionDisplay() {
    // Update the reading comprehension display based on current rotation
    const readingCards = document.querySelectorAll('.reading-card');
    if (readingCards.length >= 2) {
        const currentStory = magicLibraryStories[currentStoryIndex];
        const storyName = currentStory.title.split(' - ')[0].split(' ').pop();
        const storyQuestions = comprehensionQuestions.find(q => q.story === storyName);
        
        if (storyQuestions) {
            const currentQuestion = storyQuestions.questions[currentComprehensionIndex % storyQuestions.questions.length];
            
            // Update the reading activities description
            readingCards.forEach((card, index) => {
                if (index === 1) { // Reading Activities card
                    const title = card.querySelector('h3');
                    const description = card.querySelector('p');
                    if (title && description) {
                        title.textContent = '📖 Reading Activities';
                        description.textContent = `Current Question: ${currentQuestion.question.substring(0, 50)}...`;
                    }
                }
            });
        }
    }
}

// Reading and Vocabulary with Auto-Changing Stories
let currentStoryIndex = 0;
let magicLibraryStories = [
    {
        title: 'The Magic Library - Emma\'s Adventure',
        content: `
            The Magic Library - Emma's Adventure
        
            Emma discovered a mysterious library where books came to life. Each story she read transported her to magical worlds filled with talking animals, brave knights, and wise wizards.
            
            One day, Emma picked up a dusty old book called "The Lost Kingdom." As she began to read, the library around her started to shimmer and fade. Suddenly, she found herself standing in a grand castle courtyard, surrounded by knights in shining armor.
            
            "Welcome, young reader!" boomed a voice. Emma turned to see a wise old wizard with a long white beard and twinkling eyes. "You have been chosen to help restore the lost kingdom to its former glory."
            
            Emma's heart raced with excitement. She had always dreamed of going on an adventure, and now she was living one! The wizard explained that the kingdom had been cursed by an evil sorcerer who had stolen all the stories from the books.
            
            "Without stories," the wizard said sadly, "the kingdom has lost its magic and joy. People have forgotten how to dream and imagine."
            
            Emma knew exactly what to do. She had read hundreds of stories in her life, and she could remember them all. She began telling stories to everyone she met - stories of brave heroes, magical creatures, and faraway lands.
            
            As she shared each story, the kingdom began to change. Flowers bloomed where there had been only weeds, laughter filled the air, and people's eyes sparkled with wonder once again.
            
            The evil sorcerer, seeing his curse being broken, tried to stop Emma. But the power of stories was too strong. Every person who had heard Emma's tales stood together, united by the magic of imagination.
            
            In the end, the sorcerer was defeated, and the kingdom was restored to its former glory. Emma was hailed as a hero, but she knew the real magic was in the stories themselves.
            
            When it was time to return to her own world, the wizard gave Emma a special book. "This book will always bring you back to the library," he said. "And remember, young reader, the greatest adventures are the ones you create with your own imagination."
            
            Emma returned to her library, but now she knew that every book held the possibility of adventure. She had learned that reading wasn't just about words on a page - it was about opening doors to new worlds and discovering the magic within herself.
            
            From that day on, Emma became known as the girl who could make stories come alive. And every night, she would open a new book, ready for the next adventure that awaited her.
            
            The End.
        `
    },
    {
        title: 'The Time-Traveling Book - Alex\'s Journey',
        content: `
            The Time-Traveling Book - Alex's Journey
        
            Alex was a curious 10-year-old who loved reading about history. One rainy afternoon, while exploring the school library, Alex found a mysterious book with a golden lock on the cover.
            
            As Alex touched the lock, it clicked open by itself! The pages began to glow with a soft blue light, and suddenly, Alex was surrounded by swirling colors and sounds from different time periods.
            
            "Welcome to the Time Library!" announced a voice that seemed to come from everywhere. "I am Chronos, the keeper of all stories from the past, present, and future."
            
            Alex looked around in amazement. The library had transformed into a grand hall with floating books that glowed with different colored lights - red for ancient times, blue for the present, and green for the future.
            
            "Choose your adventure," Chronos said. "You can visit any time period you wish, but remember - you can only stay for one story, and you must return before the book closes."
            
            Alex's eyes sparkled with excitement. "I want to visit ancient Egypt and see the pyramids being built!"
            
            With a flash of golden light, Alex found themselves standing in the hot desert sun, watching thousands of workers building the Great Pyramid. The air was filled with the sounds of chisels, ropes, and workers chanting.
            
            A young worker named Nefer approached Alex. "Are you a traveler from another time?" Nefer asked curiously. "I've never seen clothes like yours before."
            
            Alex nodded and explained about the magic book. Nefer's eyes widened with wonder. "You must tell me about the future! What will become of our great pyramid?"
            
            For the next hour, Alex shared stories about modern Egypt, cars, airplanes, and how people from all over the world would one day visit the pyramids. Nefer listened with rapt attention.
            
            "The future sounds amazing!" Nefer exclaimed. "I will work even harder to make this pyramid perfect, knowing that people will admire it for thousands of years!"
            
            As the sun began to set, Alex felt a gentle tug back to the library. "It's time to return," Chronos's voice echoed. "But you've made a friend across time, and that's a special kind of magic."
            
            Back in the library, Alex closed the book with a smile. The golden lock clicked shut, but now Alex knew that every history book held the possibility of real adventure.
            
            From that day on, Alex became known as the time-traveling reader, and every history lesson became an exciting journey through time.
            
            The End.
        `
    },
    {
        title: 'The Dragon\'s Library - Maya\'s Quest',
        content: `
            The Dragon's Library - Maya's Quest
        
            Maya lived in a village at the foot of a mysterious mountain. The villagers said that an ancient dragon lived at the top, guarding a library filled with the world's most precious stories.
            
            "The dragon is not scary," Maya told her friends. "I think it's lonely and just wants someone to read to it."
            
            One brave morning, Maya packed a bag with her favorite books and began climbing the mountain. The path was steep and winding, but Maya was determined to reach the dragon's library.
            
            After hours of climbing, Maya reached a massive cave entrance. Inside, she found the most beautiful library she had ever seen - books floated in the air, pages turned by themselves, and magical lights illuminated every corner.
            
            In the center of the library sat a huge, gentle dragon with scales that shimmered like precious gems. The dragon looked up from a book it was reading and smiled warmly.
            
            "Welcome, young reader," the dragon said in a voice that sounded like distant thunder. "I am Eldrin, the guardian of stories. I've been waiting for someone brave enough to visit my library."
            
            Maya's fear melted away. "I brought some books to share with you," she said, pulling out her collection. "I thought you might be lonely up here all by yourself."
            
            Eldrin's eyes filled with tears of joy. "You're absolutely right, dear child. I've been guarding these stories for centuries, but I've had no one to share them with."
            
            For the rest of the day, Maya and Eldrin took turns reading stories to each other. Maya read her favorite fairy tales, while Eldrin shared ancient legends about brave knights, wise wizards, and magical creatures.
            
            "These stories are meant to be shared," Eldrin explained. "They lose their magic when kept hidden away. You've reminded me of that important truth."
            
            As the sun set, Maya knew it was time to return home. "Can I come back and read with you again?" she asked hopefully.
            
            "Of course!" Eldrin replied. "You're always welcome in my library. And take this with you." The dragon gave Maya a small, glowing book. "This is a story starter - it will help you create your own magical tales."
            
            Back in her village, Maya became known as the girl who befriended the dragon. She started a reading club for all the children, and every week, they would climb the mountain to share stories with their dragon friend.
            
            The dragon's library was no longer a place of fear, but a place of friendship, imagination, and endless stories.
            
            The End.
        `
    },
    {
        title: 'The Floating Island Library - Sam\'s Discovery',
        content: `
            The Floating Island Library - Sam's Discovery
        
            Sam was a young inventor who loved building things. One day, while testing a new flying machine in the backyard, Sam noticed something strange floating in the sky - it looked like a small island with a building on top!
            
            "That's impossible!" Sam thought. "Islands don't float in the sky!"
            
            Curious, Sam adjusted the flying machine and soared up to investigate. As Sam got closer, the island came into clear view - it was covered in lush green trees and had a beautiful library building in the center.
            
            Sam landed carefully on the floating island and approached the library. The door had a sign that read: "Welcome to the Sky Library - Where Stories Take Flight."
            
            Inside, Sam found the most amazing sight - books were flying around the room, their pages fluttering like wings. A friendly librarian with butterfly wings greeted Sam warmly.
            
            "Welcome to our floating library!" the librarian said. "I'm Luna, and this is where we keep all the stories that are too magical to stay on the ground."
            
            Sam looked around in wonder. "How does this island float?" Sam asked. "And why are the books flying?"
            
            Luna smiled. "This island floats on the power of imagination. Every story we collect adds a little more magic to keep us in the sky. The books fly because they're so excited to be read!"
            
            "But why is it floating?" Sam wondered. "Wouldn't it be easier to have a regular library on the ground?"
            
            "Ah, that's the magic of it!" Luna explained. "When stories float in the sky, they inspire people to look up and dream. Plus, we can travel anywhere in the world to collect new stories from different cultures and places."
            
            Sam's eyes sparkled with understanding. "So this library brings stories to people who might not have access to books?"
            
            "Exactly!" Luna said. "We're like story ambassadors, spreading the joy of reading everywhere we go."
            
            For the next few hours, Sam helped organize the flying books and even shared some stories from Sam's own adventures. Luna was fascinated by Sam's inventions and flying machine.
            
            "You have a gift for making the impossible possible," Luna said. "Would you like to help us collect more stories from around the world?"
            
            Sam agreed enthusiastically. From that day on, Sam became a regular visitor to the floating library, helping to spread the magic of stories to children everywhere.
            
            The floating island library became a symbol of hope and imagination, proving that with enough creativity and determination, even the most impossible dreams can come true.
            
            The End.
        `
    }
];

function readFullStory() {
    const currentStory = magicLibraryStories[currentStoryIndex];
    alert(currentStory.content);
    updateProgress('reading', 15);
}

// Auto-change stories every 30 minutes
function startStoryRotation() {
    setInterval(() => {
        currentStoryIndex = (currentStoryIndex + 1) % magicLibraryStories.length;
        updateStoryDisplay();
    }, 1800000); // 30 minutes = 1,800,000 milliseconds
}

function updateStoryDisplay() {
    // Update the reading section display based on current story
    const readingCards = document.querySelectorAll('.reading-card');
    if (readingCards.length >= 2) {
        const currentStory = magicLibraryStories[currentStoryIndex];
        
        // Update the story preview
        const storyPreview = document.querySelector('.story-preview');
        if (storyPreview) {
            storyPreview.innerHTML = `
                <h3>${currentStory.title}</h3>
                <p>${currentStory.content.split('\n')[0]}</p>
                <button onclick="readFullStory()" class="read-btn">Read Full Story</button>
            `;
        }
        
        // Update reading activity descriptions
        readingCards.forEach((card, index) => {
            const title = card.querySelector('h3');
            const description = card.querySelector('p');
            if (title && description) {
                if (index === 0) {
                    title.textContent = '📚 Story Time';
                    description.textContent = `Currently featuring: ${currentStory.title}`;
                } else if (index === 1) {
                    title.textContent = '📖 Reading Activities';
                    description.textContent = 'Practice comprehension and spelling with our interactive activities!';
                }
            }
        });
    }
}

function practiceVocabulary() {
    const words = [
        { word: 'Magnificent', definition: 'Very beautiful, impressive, or grand', example: 'The magnificent castle stood tall on the hill.' },
        { word: 'Adventure', definition: 'An exciting or dangerous journey', example: 'Going camping was a great adventure!' },
        { word: 'Curious', definition: 'Eager to learn or know something', example: 'The curious cat explored every corner of the house.' },
        { word: 'Brave', definition: 'Ready to face danger or difficulty', example: 'The brave firefighter saved the family from the fire.' },
        { word: 'Wonderful', definition: 'Extremely good or pleasant', example: 'It was a wonderful day at the amusement park.' }
    ];
    
    const randomWord = words[Math.floor(Math.random() * words.length)];
    const practice = `
        Word: ${randomWord.word}
        
        Definition: ${randomWord.definition}
        
        Example: ${randomWord.example}
        
        Try using this word in a sentence of your own!
    `;
    
    alert(practice);
    updateProgress('reading', 5);
}

// Science Explorer with Auto-Changing Topics
let currentScienceTopic = 0;
let scienceTopics = [
    {
        title: '🌍 Earth Science',
        content: [
            `🌍 Earth Science Fun Facts!
            
            • The Earth is about 4.5 billion years old
            • 71% of Earth's surface is covered by water
            • The Earth's core is as hot as the surface of the sun
            • Earth is the only planet we know of with life
            • The Earth rotates on its axis every 24 hours
            
            Try this experiment: Make a mini volcano with baking soda and vinegar!`,
            
            `🌍 More Earth Science Facts!
            
            • The Earth's atmosphere is 78% nitrogen and 21% oxygen
            • The deepest part of the ocean is the Mariana Trench
            • Earth has one natural satellite - the Moon
            • The Earth's magnetic field protects us from solar radiation
            • There are over 1,500 active volcanoes on Earth
            
            Fun fact: The Earth is actually not perfectly round - it's slightly flattened at the poles!`,
            
            `🌍 Amazing Earth Discoveries!
            
            • The Earth's crust is made up of tectonic plates that move
            • The largest desert in the world is Antarctica (it's a cold desert!)
            • The Earth's rotation is slowing down very slowly
            • There are more than 3 trillion trees on Earth
            • The Earth's gravity keeps everything on the surface
            
            Did you know? The Earth's core is mostly made of iron and nickel!`
        ]
    },
    {
        title: '🔬 Simple Experiments',
        content: [
            `🔬 Fun Science Experiments You Can Try!
            
            1. Rainbow Milk Experiment:
               - Pour milk in a shallow dish
               - Add drops of food coloring
               - Dip a cotton swab in dish soap
               - Touch the milk surface and watch the colors dance!
            
            2. Invisible Ink:
               - Write with lemon juice on paper
               - Let it dry
               - Heat the paper gently to reveal your message
            
            3. Balloon Magic:
               - Put baking soda in a balloon
               - Pour vinegar in a bottle
               - Attach balloon to bottle
               - Watch the balloon inflate!`,
            
            `🔬 More Amazing Experiments!
            
            1. Dancing Raisins:
               - Fill a glass with clear soda
               - Drop in some raisins
               - Watch them dance up and down!
            
            2. Color Changing Flowers:
               - Put white flowers in colored water
               - Watch them change color over time
            
            3. Sound Wave Visualizer:
               - Put salt on a speaker
               - Play music and watch the salt dance!`,
            
            `🔬 Super Cool Science Projects!
            
            1. Homemade Lava Lamp:
               - Fill a bottle with oil and water
               - Add food coloring and an Alka-Seltzer tablet
               - Watch the colorful bubbles!
            
            2. Static Electricity Magic:
               - Rub a balloon on your hair
               - Hold it near small paper pieces
               - Watch them jump to the balloon!
            
            3. Density Tower:
               - Layer different liquids by density
               - Honey, syrup, water, oil, and alcohol
               - Create a beautiful rainbow tower!`
        ]
    },
    {
        title: '🦕 Animal Kingdom',
        content: [
            `🦕 Amazing Animal Facts!
            
            • Elephants are the only mammals that can't jump
            • A group of flamingos is called a "flamboyance"
            • Octopuses have three hearts
            • Butterflies taste with their feet
            • A group of lions is called a "pride"
            
            Did you know? Some animals can see colors that humans can't see!`,
            
            `🦕 More Incredible Animals!
            
            • A blue whale's heart is as big as a small car
            • Sloths can hold their breath underwater for 40 minutes
            • A group of crows is called a "murder"
            • Kangaroos can't walk backwards
            • A chameleon's tongue is twice as long as its body
            
            Fun fact: Honeybees can recognize human faces!`,
            
            `🦕 Wild Animal Wonders!
            
            • A giraffe's tongue is blue-black to protect it from sunburn
            • Penguins can jump as high as 6 feet out of water
            • A group of owls is called a "parliament"
            • Elephants are the only animals that can't jump
            • A crocodile can't stick its tongue out
            
            Did you know? Some frogs can freeze solid and survive!`
        ]
    },
    {
        title: '🌱 Plant Life',
        content: [
            `🌱 Amazing Plant Facts!
            
            • The largest living thing on Earth is a giant sequoia tree
            • Some plants can "hear" running water
            • The oldest known plant is over 5,000 years old
            • Plants can communicate with each other through their roots
            • Some plants can move to follow the sun
            
            Try this: Plant a seed and watch it grow day by day!`,
            
            `🌱 More Plant Wonders!
            
            • Bamboo can grow up to 3 feet in one day
            • The Venus flytrap can count to 5
            • Some plants can survive in space
            • The tallest tree is over 380 feet tall
            • Plants produce oxygen that we breathe
            
            Fun fact: Some plants can "remember" past events!`,
            
            `🌱 Incredible Plant Life!
            
            • The smallest flowering plant is the size of a grain of rice
            • Some plants can live for over 10,000 years
            • Plants can feel when they're being touched
            • The largest flower in the world smells like rotting meat
            • Some plants can grow in complete darkness
            
            Did you know? Plants can "talk" to insects to protect themselves!`
        ]
    }
];

function exploreScience(topic) {
    let content = '';
    let currentContent = 0;
    
    switch(topic) {
        case 'earth':
            currentContent = currentScienceTopic % scienceTopics[0].content.length;
            content = scienceTopics[0].content[currentContent];
            break;
        case 'experiments':
            currentContent = currentScienceTopic % scienceTopics[1].content.length;
            content = scienceTopics[1].content[currentContent];
            break;
        case 'animals':
            currentContent = currentScienceTopic % scienceTopics[2].content.length;
            content = scienceTopics[2].content[currentContent];
            break;
        case 'plants':
            currentContent = currentScienceTopic % scienceTopics[3].content.length;
            content = scienceTopics[3].content[currentContent];
            break;
    }
    
    alert(content);
    updateProgress('science', 10);
}

// Auto-change science topics every 5 minutes
function startScienceRotation() {
    setInterval(() => {
        currentScienceTopic = (currentScienceTopic + 1) % (scienceTopics.length * 3); // 3 content variations per topic
        updateScienceDisplay();
    }, 300000); // 5 minutes = 300,000 milliseconds
}

function updateScienceDisplay() {
    // Update the science section display based on current rotation
    const scienceCards = document.querySelectorAll('.science-card');
    if (scienceCards.length >= 4) {
        const topics = ['earth', 'experiments', 'animals', 'plants'];
        const currentTopic = topics[Math.floor(currentScienceTopic / 3) % topics.length];
        const currentContent = currentScienceTopic % 3;
        
        // Update the displayed content
        scienceCards.forEach((card, index) => {
            const topic = topics[index];
            const topicData = scienceTopics.find(t => t.title.toLowerCase().includes(topic));
            
            if (topicData && topicData.content[currentContent]) {
                const title = card.querySelector('h3');
                const description = card.querySelector('p');
                if (title && description) {
                    title.textContent = topicData.title;
                    // Extract a short description from the content
                    const shortDesc = topicData.content[currentContent].split('\n')[0];
                    description.textContent = shortDesc;
                }
            }
        });
    }
}

// History Explorer with Auto-Changing Topics
let currentHistoryTopic = 0;
let historyTopics = [
    {
        title: '🏺 Ancient Egypt - Pyramids & Pharaohs',
        content: `
            🏺 Ancient Egypt - Amazing Facts!
            
            • The Great Pyramid was built over 4,500 years ago
            • Egyptians invented paper (papyrus) and writing
            • Pharaohs were considered living gods
            • Cats were sacred animals in ancient Egypt
            • The Nile River was the lifeblood of Egypt
            
            Fun fact: The ancient Egyptians loved board games and played one called "Senet"!
        `
    },
    {
        title: '⚔️ Roman Empire - Gladiators & Emperors',
        content: `
            ⚔️ Roman Empire - Incredible History!
            
            • Rome was founded in 753 BC by Romulus and Remus
            • Romans built amazing roads and aqueducts
            • Gladiators were trained fighters who entertained crowds
            • Julius Caesar was a famous Roman leader
            • The Roman Empire lasted for over 1,000 years
            
            Fun fact: Romans used to eat while lying down on couches!
        `
    },
    {
        title: '🏰 Medieval Times - Knights & Castles',
        content: `
            🏰 Medieval Times - Knights & Castles!
            
            • Knights wore heavy armor and fought on horseback
            • Castles were built for protection and defense
            • Kings and queens ruled over kingdoms
            • Jousting tournaments were popular entertainment
            • The Middle Ages lasted from 500-1500 AD
            
            Fun fact: Knights had to follow a code of honor called "chivalry"!
        `
    },
    {
        title: '🌍 Ancient Greece - Gods & Olympics',
        content: `
            🌍 Ancient Greece - Gods & Olympics!
            
            • Greeks invented democracy and philosophy
            • The Olympic Games started in ancient Greece
            • Greek gods lived on Mount Olympus
            • Athens and Sparta were powerful city-states
            • Greeks built amazing temples and statues
            
            Fun fact: The first Olympics only had one event - running!
        `
    }
];

function exploreHistory(period) {
    let content = '';
    
    switch(period) {
        case 'egypt':
            content = historyTopics[0].content;
            break;
        case 'rome':
            content = historyTopics[1].content;
            break;
        case 'medieval':
            content = historyTopics[2].content;
            break;
        case 'greece':
            content = historyTopics[3].content;
            break;
    }
    
    alert(content);
    updateProgress('history', 10);
}

// Auto-change history topics every 2 minutes
function startHistoryRotation() {
    setInterval(() => {
        currentHistoryTopic = (currentHistoryTopic + 1) % historyTopics.length;
        updateHistoryDisplay();
    }, 120000); // 2 minutes = 120,000 milliseconds
}

function updateHistoryDisplay() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length >= 4) {
        // Update the displayed topics based on current rotation
        const topics = ['egypt', 'rome', 'medieval', 'greece'];
        const currentTopic = topics[currentHistoryTopic];
        
        // Update the timeline display
        timelineItems.forEach((item, index) => {
            const topic = topics[(currentHistoryTopic + index) % topics.length];
            const topicData = historyTopics.find(t => t.title.includes(topic.charAt(0).toUpperCase() + topic.slice(1)));
            
            if (topicData) {
                const title = item.querySelector('h3');
                const content = item.querySelector('p');
                if (title && content) {
                    title.textContent = topicData.title.split(' - ')[1];
                    content.textContent = `Learn about ${topicData.title.split(' - ')[1].toLowerCase()}!`;
                }
            }
        });
    }
}

// Progress Tracking
function updateProgress(category, points) {
    userProgress[category] += points;
    saveUserProgress();
    updateDashboard();
}

function loadUserProgress() {
    const saved = localStorage.getItem('userProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
    }
    updateDashboard();
}

function saveUserProgress() {
    localStorage.setItem('userProgress', JSON.stringify(userProgress));
}

function updateDashboard() {
    const totalProgress = Object.values(userProgress).reduce((a, b) => a + b, 0);
    const maxProgress = 100; // Maximum points per category
    const percentage = Math.min(Math.round((totalProgress / (maxProgress * 5)) * 100), 100);
    
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.width = percentage + '%';
    }
    
    const progressText = document.querySelector('.dashboard-card p');
    if (progressText) {
        progressText.textContent = percentage + '% Complete';
    }
}

// Floating animations
function addFloatingAnimations() {
    const elements = document.querySelectorAll('.element');
    elements.forEach((element, index) => {
        element.style.animationDelay = (index * 1.5) + 's';
    });
}

// Footer Functions
function showAbout() {
    alert(`
        🎓 About 4th Grade Learning Hub
        
        This website was created to make learning fun and engaging for 4th grade students!
        
        Features:
        • Interactive Math Games
        • Reading Stories & Activities
        • Science Experiments & Facts
        • History Time Machine
        • Digital Art Studio
        • Quiz Master
        • Homework Helper
        
        Made with ❤️ for amazing students!
    `);
}

function showHelp() {
    alert(`
        ❓ How to Use This Website
        
        1. Click on any section in the navigation menu
        2. Try the math games - they generate new questions each time!
        3. Read stories and practice vocabulary
        4. Explore science facts and experiments
        5. Travel through history with auto-changing topics
        6. Create digital art and save your masterpieces
        7. Take quizzes to test your knowledge
        8. Check your progress in the dashboard
        
        Have fun learning! 🎉
    `);
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
        userProgress = {
            math: 0,
            reading: 0,
            science: 0,
            history: 0,
            art: 0
        };
        saveUserProgress();
        updateDashboard();
        alert('Progress reset! Start fresh and earn new points! 🚀');
    }
}

// Olympiad Functions
let currentOlympiad = null;
let currentOlympiadQuestion = 0;
let olympiadTimer = null;
let olympiadTimeLeft = 3600; // 1 hour in seconds
let olympiadScore = 0;
let olympiadQuestions = [];

// Function to shuffle array and return random subset
function getRandomQuestions(questionPool, count = 35) {
    // Create a copy of the array to avoid modifying the original
    const shuffled = [...questionPool];
    
    // Fisher-Yates shuffle algorithm
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    // Return first 'count' questions (or all if less than count)
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

function startOlympiad(type) {
    // Clear any existing timer first
    if (olympiadTimer) {
        clearInterval(olympiadTimer);
        olympiadTimer = null;
    }
    
    currentOlympiad = type;
    currentOlympiadQuestion = 0;
    olympiadTimeLeft = 3600; // 1 hour
    olympiadScore = 0;
    
    const olympiadArea = document.getElementById('olympiad-area');
    const olympiadTitle = document.getElementById('olympiad-title');
    const olympiadContent = document.getElementById('olympiad-content');
    
                        // Set title based on type
                    switch(type) {
                        case 'math-olympiad':
                            olympiadTitle.textContent = '🔢 Mathematics Olympiad';
                            olympiadQuestions = getRandomQuestions(generateMathOlympiadQuestions(), 35);
                            break;
                        case 'science-olympiad':
                            olympiadTitle.textContent = '🔬 Science Olympiad';
                            olympiadQuestions = getRandomQuestions(generateScienceOlympiadQuestions(), 35);
                            break;
                        case 'english-olympiad':
                            olympiadTitle.textContent = '📚 English Olympiad';
                            olympiadQuestions = getRandomQuestions(generateEnglishOlympiadQuestions(), 35);
                            break;
                        case 'logical-olympiad':
                            olympiadTitle.textContent = '🧩 Logical Reasoning Olympiad';
                            olympiadQuestions = getRandomQuestions(generateLogicalOlympiadQuestions(), 35);
                            break;
                        case 'hindi-olympiad':
                            olympiadTitle.textContent = '🇮🇳 Hindi Olympiad';
                            olympiadQuestions = getRandomQuestions(generateHindiOlympiadQuestions(), 35);
                            break;
                        case 'gk-olympiad':
                            olympiadTitle.textContent = '🌍 General Knowledge Olympiad';
                            olympiadQuestions = getRandomQuestions(generateGKOlympiadQuestions(), 35);
                            break;
                        case 'computer-olympiad':
                            olympiadTitle.textContent = '💻 Computer Olympiad';
                            olympiadQuestions = getRandomQuestions(generateComputerOlympiadQuestions(), 35);
                            break;
                        case 'social-olympiad':
                            olympiadTitle.textContent = '🏛️ Social Science Olympiad';
                            olympiadQuestions = getRandomQuestions(generateSocialOlympiadQuestions(), 35);
                            break;
                    }
    
                        // Show olympiad area
                    olympiadArea.classList.remove('hidden');

                    // Start timer
                    startOlympiadTimer();

                    // Log question count for debugging
                    console.log(`Loaded ${olympiadQuestions.length} questions for ${type}`);

                    // Load first question
                    loadOlympiadQuestion();
}

function startOlympiadTimer() {
    updateOlympiadTimer();
    olympiadTimer = setInterval(() => {
        olympiadTimeLeft--;
        updateOlympiadTimer();

        if (olympiadTimeLeft <= 0) {
            endOlympiad();
        }
    }, 1000); // 1 second interval
}

function updateOlympiadTimer() {
    const minutes = Math.floor(olympiadTimeLeft / 60);
    const seconds = olympiadTimeLeft % 60;
    const timerElement = document.getElementById('olympiad-timer');
    if (timerElement) {
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        console.log(`Timer: ${minutes}:${seconds.toString().padStart(2, '0')} (${olympiadTimeLeft} seconds left)`);
    }
}

function loadOlympiadQuestion() {
    const olympiadContent = document.getElementById('olympiad-content');
    const currentQuestionElement = document.getElementById('current-olympiad-question');
    const totalQuestionsElement = document.getElementById('total-olympiad-questions');
    
    if (currentQuestionElement) currentQuestionElement.textContent = currentOlympiadQuestion + 1;
    if (totalQuestionsElement) totalQuestionsElement.textContent = olympiadQuestions.length;
    
    const question = olympiadQuestions[currentOlympiadQuestion];
    
    if (question) {
        olympiadContent.innerHTML = `
            <div class="olympiad-question">
                <div class="chapter-info">
                    <h4>📖 Chapter: ${question.chapter}</h4>
                    <p class="chapter-description">${question.chapterDescription}</p>
                </div>
                
                <div class="question-content">
                    <h4>Question ${currentOlympiadQuestion + 1}</h4>
                    <p class="question-text">${question.question}</p>
                    
                    ${question.image ? `<div class="question-image">${question.image}</div>` : ''}
                    
                    <div class="answer-options">
                        <button class="quiz-btn" onclick="checkOlympiadAnswer(0)">A) ${question.options[0]}</button>
                        <button class="quiz-btn" onclick="checkOlympiadAnswer(1)">B) ${question.options[1]}</button>
                        <button class="quiz-btn" onclick="checkOlympiadAnswer(2)">C) ${question.options[2]}</button>
                        <button class="quiz-btn" onclick="checkOlympiadAnswer(3)">D) ${question.options[3]}</button>
                    </div>
                    
                    <div class="question-feedback"></div>
                </div>
            </div>
        `;
    }
}

function generateMathOlympiadQuestions() {
    return [
        // Number System & Place Value (6 questions)
        {
            chapter: "Number System & Place Value",
            chapterDescription: "Understanding large numbers, place value, and number patterns",
            question: "What is the place value of 7 in the number 47,892?",
            options: ["7", "70", "700", "7,000"],
            correct: 2,
            explanation: "In 47,892, the digit 7 is in the hundreds place, so its place value is 700."
        },
        {
            chapter: "Number System & Place Value",
            chapterDescription: "Understanding large numbers, place value, and number patterns",
            question: "What is the place value of 3 in the number 23,456?",
            options: ["3", "30", "300", "3,000"],
            correct: 3,
            explanation: "In 23,456, the digit 3 is in the thousands place, so its place value is 3,000."
        },
        {
            chapter: "Number System & Place Value",
            chapterDescription: "Understanding large numbers, place value, and number patterns",
            question: "Which number has 5 in the tens place?",
            options: ["5,432", "4,532", "4,352", "4,325"],
            correct: 1,
            explanation: "In 4,532, the digit 5 is in the tens place."
        },
        {
            chapter: "Number System & Place Value",
            chapterDescription: "Understanding large numbers, place value, and number patterns",
            question: "What is the expanded form of 8,247?",
            options: ["8+2+4+7", "8,000+200+40+7", "8×1000+2×100+4×10+7", "Both B and C"],
            correct: 3,
            explanation: "8,247 = 8,000 + 200 + 40 + 7 = 8×1000 + 2×100 + 4×10 + 7"
        },
        {
            chapter: "Number System & Place Value",
            chapterDescription: "Understanding large numbers, place value, and number patterns",
            question: "Which is the largest 4-digit number?",
            options: ["9,999", "9,990", "9,900", "9,000"],
            correct: 0,
            explanation: "9,999 is the largest 4-digit number."
        },
        {
            chapter: "Number System & Place Value",
            chapterDescription: "Understanding large numbers, place value, and number patterns",
            question: "What comes after 9,999?",
            options: ["10,000", "9,998", "9,999", "10,001"],
            correct: 0,
            explanation: "After 9,999 comes 10,000, which is a 5-digit number."
        },
        
        // Addition & Subtraction (6 questions)
        {
            chapter: "Addition & Subtraction",
            chapterDescription: "Mental math strategies and problem-solving with large numbers",
            question: "If you have ₹2,450 and spend ₹1,275, how much money do you have left?",
            options: ["₹1,175", "₹1,275", "₹1,375", "₹1,475"],
            correct: 0,
            explanation: "₹2,450 - ₹1,275 = ₹1,175. You can use mental math: 2,450 - 1,200 = 1,250, then 1,250 - 75 = 1,175."
        },
        {
            chapter: "Addition & Subtraction",
            chapterDescription: "Mental math strategies and problem-solving with large numbers",
            question: "What is 3,456 + 2,789?",
            options: ["6,245", "6,245", "6,245", "6,245"],
            correct: 0,
            explanation: "3,456 + 2,789 = 6,245. Add the thousands, hundreds, tens, and ones separately."
        },
        {
            chapter: "Addition & Subtraction",
            chapterDescription: "Mental math strategies and problem-solving with large numbers",
            question: "Subtract 1,234 from 5,678",
            options: ["4,444", "4,434", "4,444", "4,444"],
            correct: 0,
            explanation: "5,678 - 1,234 = 4,444"
        },
        {
            chapter: "Addition & Subtraction",
            chapterDescription: "Mental math strategies and problem-solving with large numbers",
            question: "What is 999 + 1?",
            options: ["1,000", "1,001", "998", "999"],
            correct: 0,
            explanation: "999 + 1 = 1,000"
        },
        {
            chapter: "Addition & Subtraction",
            chapterDescription: "Mental math strategies and problem-solving with large numbers",
            question: "If you add 456 to 789, what do you get?",
            options: ["1,245", "1,235", "1,255", "1,245"],
            correct: 0,
            explanation: "456 + 789 = 1,245"
        },
        {
            chapter: "Addition & Subtraction",
            chapterDescription: "Mental math strategies and problem-solving with large numbers",
            question: "What is 2,000 - 500?",
            options: ["1,500", "1,400", "1,600", "1,500"],
            correct: 0,
            explanation: "2,000 - 500 = 1,500"
        },
        
        // Multiplication & Division (6 questions)
        {
            chapter: "Multiplication & Division",
            chapterDescription: "Times tables, long multiplication, and division strategies",
            question: "What is 24 × 15?",
            options: ["300", "360", "380", "400"],
            correct: 1,
            explanation: "24 × 15 = (24 × 10) + (24 × 5) = 240 + 120 = 360. This uses the distributive property."
        },
        {
            chapter: "Multiplication & Division",
            chapterDescription: "Times tables, long multiplication, and division strategies",
            question: "What is 12 × 8?",
            options: ["96", "84", "88", "92"],
            correct: 0,
            explanation: "12 × 8 = 96"
        },
        {
            chapter: "Multiplication & Division",
            chapterDescription: "Times tables, long multiplication, and division strategies",
            question: "What is 7 × 9?",
            options: ["63", "56", "72", "63"],
            correct: 0,
            explanation: "7 × 9 = 63"
        },
        {
            chapter: "Multiplication & Division",
            chapterDescription: "Times tables, long multiplication, and division strategies",
            question: "What is 48 ÷ 6?",
            options: ["6", "7", "8", "9"],
            correct: 2,
            explanation: "48 ÷ 6 = 8"
        },
        {
            chapter: "Multiplication & Division",
            chapterDescription: "Times tables, long multiplication, and division strategies",
            question: "What is 5 × 11?",
            options: ["50", "55", "60", "65"],
            correct: 1,
            explanation: "5 × 11 = 55"
        },
        {
            chapter: "Multiplication & Division",
            chapterDescription: "Times tables, long multiplication, and division strategies",
            question: "What is 72 ÷ 8?",
            options: ["7", "8", "9", "10"],
            correct: 2,
            explanation: "72 ÷ 8 = 9"
        },
        
        // Fractions & Decimals (6 questions)
        {
            chapter: "Fractions & Decimals",
            chapterDescription: "Understanding fractions, equivalent fractions, and decimal operations",
            question: "Which fraction is equivalent to 2/4?",
            options: ["1/2", "1/3", "3/6", "Both A and C"],
            correct: 3,
            explanation: "2/4 = 1/2 (divide numerator and denominator by 2) and 2/4 = 3/6 (multiply numerator and denominator by 1.5)."
        },
        {
            chapter: "Fractions & Decimals",
            chapterDescription: "Understanding fractions, equivalent fractions, and decimal operations",
            question: "What is 1/2 + 1/4?",
            options: ["2/6", "3/4", "2/4", "3/6"],
            correct: 1,
            explanation: "1/2 + 1/4 = 2/4 + 1/4 = 3/4"
        },
        {
            chapter: "Fractions & Decimals",
            chapterDescription: "Understanding fractions, equivalent fractions, and decimal operations",
            question: "Which fraction is larger: 3/5 or 2/3?",
            options: ["3/5", "2/3", "They're equal", "Cannot compare"],
            correct: 1,
            explanation: "2/3 is larger than 3/5. Convert to decimals: 3/5 = 0.6, 2/3 = 0.67"
        },
        {
            chapter: "Fractions & Decimals",
            chapterDescription: "Understanding fractions, equivalent fractions, and decimal operations",
            question: "What is 0.5 as a fraction?",
            options: ["1/4", "1/2", "1/3", "2/3"],
            correct: 1,
            explanation: "0.5 = 1/2"
        },
        {
            chapter: "Fractions & Decimals",
            chapterDescription: "Understanding fractions, equivalent fractions, and decimal operations",
            question: "What is 1/3 + 1/6?",
            options: ["2/9", "1/2", "2/6", "1/9"],
            correct: 1,
            explanation: "1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2"
        },
        {
            chapter: "Fractions & Decimals",
            chapterDescription: "Understanding fractions, equivalent fractions, and decimal operations",
            question: "What is 0.25 as a fraction?",
            options: ["1/4", "1/2", "1/3", "2/4"],
            correct: 0,
            explanation: "0.25 = 1/4"
        },
        
        // Geometry & Measurement (6 questions)
        {
            chapter: "Geometry & Measurement",
            chapterDescription: "Shapes, angles, area, perimeter, and measurement units",
            question: "What is the perimeter of a rectangle with length 8 cm and width 6 cm?",
            options: ["14 cm", "28 cm", "48 cm", "56 cm"],
            correct: 1,
            explanation: "Perimeter = 2 × (length + width) = 2 × (8 + 6) = 2 × 14 = 28 cm."
        },
        {
            chapter: "Geometry & Measurement",
            chapterDescription: "Shapes, angles, area, perimeter, and measurement units",
            question: "How many sides does a hexagon have?",
            options: ["5", "6", "7", "8"],
            correct: 1,
            explanation: "A hexagon has 6 sides."
        },
        {
            chapter: "Geometry & Measurement",
            chapterDescription: "Shapes, angles, area, perimeter, and measurement units",
            question: "What is the area of a square with side length 5 cm?",
            options: ["10 cm²", "20 cm²", "25 cm²", "30 cm²"],
            correct: 2,
            explanation: "Area = side × side = 5 × 5 = 25 cm²"
        },
        {
            chapter: "Geometry & Measurement",
            chapterDescription: "Shapes, angles, area, perimeter, and measurement units",
            question: "How many degrees are in a right angle?",
            options: ["45°", "90°", "180°", "360°"],
            correct: 1,
            explanation: "A right angle is 90 degrees."
        },
        {
            chapter: "Geometry & Measurement",
            chapterDescription: "Shapes, angles, area, perimeter, and measurement units",
            question: "What is the perimeter of a square with side length 4 cm?",
            options: ["8 cm", "12 cm", "16 cm", "20 cm"],
            correct: 2,
            explanation: "Perimeter = 4 × side = 4 × 4 = 16 cm"
        },
        {
            chapter: "Geometry & Measurement",
            chapterDescription: "Shapes, angles, area, perimeter, and measurement units",
            question: "How many sides does a triangle have?",
            options: ["2", "3", "4", "5"],
            correct: 1,
            explanation: "A triangle has 3 sides."
        },
        
        // Data Handling & Patterns (5 questions)
        {
            chapter: "Data Handling & Patterns",
            chapterDescription: "Reading charts, finding patterns, and solving word problems",
            question: "If a pattern goes: 2, 4, 8, 16, 32, what comes next?",
            options: ["48", "64", "48", "60"],
            correct: 1,
            explanation: "Each number is multiplied by 2: 2×2=4, 4×2=8, 8×2=16, 16×2=32, so 32×2=64."
        },
        {
            chapter: "Data Handling & Patterns",
            chapterDescription: "Reading charts, finding patterns, and solving word problems",
            question: "What comes next: 3, 6, 9, 12, ?",
            options: ["13", "14", "15", "16"],
            correct: 2,
            explanation: "The pattern adds 3 each time: 3+3=6, 6+3=9, 9+3=12, so 12+3=15"
        },
        {
            chapter: "Data Handling & Patterns",
            chapterDescription: "Reading charts, finding patterns, and solving word problems",
            question: "What comes next: 1, 4, 9, 16, ?",
            options: ["20", "25", "30", "35"],
            correct: 1,
            explanation: "These are perfect squares: 1²=1, 2²=4, 3²=9, 4²=16, so 5²=25"
        },
        {
            chapter: "Data Handling & Patterns",
            chapterDescription: "Reading charts, finding patterns, and solving word problems",
            question: "What comes next: 2, 5, 10, 17, ?",
            options: ["24", "26", "28", "30"],
            correct: 1,
            explanation: "The difference increases by 2: +3, +5, +7, so next is +9, giving 17+9=26"
        },
        {
            chapter: "Data Handling & Patterns",
            chapterDescription: "Reading charts, finding patterns, and solving word problems",
            question: "What comes next: 1, 3, 6, 10, ?",
            options: ["14", "15", "16", "17"],
            correct: 1,
            explanation: "The difference increases by 1: +2, +3, +4, so next is +5, giving 10+5=15"
        }
    ];
}

function generateScienceOlympiadQuestions() {
    return [
        {
            chapter: "Living World - Plants & Animals",
            chapterDescription: "Understanding plant and animal life, their characteristics and life cycles",
            question: "Which part of a plant absorbs water and nutrients from the soil?",
            options: ["Stem", "Leaves", "Roots", "Flowers"],
            correct: 2,
            explanation: "Roots are the underground part of plants that absorb water and nutrients from the soil. They also anchor the plant."
        },
        {
            chapter: "Materials & Their Properties",
            chapterDescription: "Different types of materials, their properties and everyday uses",
            question: "Which material is best for making a cooking pot handle?",
            options: ["Metal", "Plastic", "Wood", "Glass"],
            correct: 2,
            explanation: "Wood is a poor conductor of heat, so it won't get hot when the pot is heated, making it safe to hold."
        },
        {
            chapter: "Energy & Forces",
            chapterDescription: "Different forms of energy, forces, and how they affect objects",
            question: "What happens when you push a ball on a smooth surface?",
            options: ["It stops immediately", "It moves and then stops", "It keeps moving forever", "It moves and gradually slows down"],
            correct: 3,
            explanation: "The ball moves and gradually slows down due to friction between the ball and the surface, even if it's smooth."
        },
        {
            chapter: "Earth & Space",
            chapterDescription: "Our planet, solar system, and natural phenomena",
            question: "Why do we have day and night?",
            options: ["The Earth orbits the Sun", "The Earth rotates on its axis", "The Moon orbits the Earth", "The Sun moves around the Earth"],
            correct: 1,
            explanation: "Day and night occur because the Earth rotates on its axis. When your side faces the Sun, it's day; when it faces away, it's night."
        },
        {
            chapter: "Environmental Science",
            chapterDescription: "Ecosystems, food chains, and human impact on environment",
            question: "What is a food chain?",
            options: ["A chain made of food", "A sequence of who eats whom", "A way to store food", "A type of food"],
            correct: 1,
            explanation: "A food chain shows the sequence of who eats whom in an ecosystem, starting with plants and ending with top predators."
        },
        {
            chapter: "Scientific Method & Experiments",
            chapterDescription: "How scientists work, conducting experiments and making observations",
            question: "What is the first step in the scientific method?",
            options: ["Conduct an experiment", "Make observations", "Form a hypothesis", "Draw conclusions"],
            correct: 1,
            explanation: "The first step is making observations. Scientists observe the world around them to identify problems or interesting phenomena."
        }
    ];
}

function generateEnglishOlympiadQuestions() {
    return [
        {
            chapter: "Grammar & Parts of Speech",
            chapterDescription: "Understanding nouns, verbs, adjectives, and sentence structure",
            question: "Which word is a verb in the sentence: 'The happy cat sleeps peacefully'?",
            options: ["happy", "cat", "sleeps", "peacefully"],
            correct: 2,
            explanation: "'Sleeps' is a verb because it shows action - what the cat is doing. 'Happy' is an adjective, 'cat' is a noun, and 'peacefully' is an adverb."
        },
        {
            chapter: "Vocabulary & Word Meanings",
            chapterDescription: "Building vocabulary, understanding context clues and word relationships",
            question: "What does 'magnificent' mean?",
            options: ["Very small", "Very beautiful and impressive", "Very fast", "Very old"],
            correct: 1,
            explanation: "'Magnificent' means very beautiful, impressive, or grand. It's used to describe something that is extraordinary and wonderful."
        },
        {
            chapter: "Reading Comprehension",
            chapterDescription: "Understanding what you read, finding main ideas and supporting details",
            question: "What is the main idea of a story about a boy who learns to ride a bike?",
            options: ["Bikes are expensive", "The boy likes the color blue", "Learning new things takes practice", "The boy's parents are strict"],
            correct: 2,
            explanation: "The main idea is 'Learning new things takes practice' because the story focuses on the boy's journey of learning to ride a bike."
        },
        {
            chapter: "Writing & Composition",
            chapterDescription: "Writing clear sentences, organizing ideas, and creative expression",
            question: "What should you do first when writing an essay?",
            options: ["Start writing immediately", "Make an outline", "Choose a font", "Count the words"],
            correct: 1,
            explanation: "Making an outline first helps you organize your thoughts and plan what you want to write before you begin."
        },
        {
            chapter: "Spelling & Phonics",
            chapterDescription: "Spelling rules, sound patterns, and word building",
            question: "Which word is spelled correctly?",
            options: ["recieve", "receive", "receeve", "receve"],
            correct: 1,
            explanation: "'Receive' is spelled correctly. Remember the rule: 'i' before 'e' except after 'c' - so it's 'receive' not 'recieve'."
        },
        {
            chapter: "Literature & Story Elements",
            chapterDescription: "Understanding characters, setting, plot, and themes in stories",
            question: "What is the setting of a story?",
            options: ["The characters in the story", "The time and place where the story happens", "The problem in the story", "The ending of the story"],
            correct: 1,
            explanation: "The setting is the time and place where the story happens. It helps readers understand the context and atmosphere of the story."
        }
    ];
}

function generateLogicalOlympiadQuestions() {
    return [
        {
            chapter: "Pattern Recognition",
            chapterDescription: "Finding patterns in numbers, shapes, and sequences",
            question: "Complete the sequence: 3, 6, 12, 24, ?",
            options: ["36", "48", "42", "30"],
            correct: 1,
            explanation: "Each number is multiplied by 2: 3×2=6, 6×2=12, 12×2=24, so 24×2=48."
        },
        {
            chapter: "Logical Reasoning",
            chapterDescription: "Using logic to solve problems and make conclusions",
            question: "If all roses are flowers and some flowers are red, then:",
            options: ["All roses are red", "Some roses are red", "No roses are red", "Cannot be determined"],
            correct: 1,
            explanation: "Since all roses are flowers and some flowers are red, some roses must be red. We can't say all roses are red, but we know some are."
        },
        {
            chapter: "Problem Solving",
            chapterDescription: "Breaking down complex problems into simpler steps",
            question: "A farmer has 15 chickens and 3 times as many ducks. How many ducks does he have?",
            options: ["18", "45", "35", "50"],
            correct: 1,
            explanation: "If the farmer has 3 times as many ducks as chickens, then ducks = 15 × 3 = 45."
        },
        {
            chapter: "Critical Thinking",
            chapterDescription: "Analyzing information and making informed decisions",
            question: "Which statement is always true?",
            options: ["All birds can fly", "All fish live in water", "All mammals have fur", "All plants are green"],
            correct: 1,
            explanation: "All fish live in water is always true. The other statements have exceptions: penguins can't fly, dolphins have little fur, and some plants are not green."
        },
        {
            chapter: "Spatial Reasoning",
            chapterDescription: "Understanding shapes, directions, and spatial relationships",
            question: "If you face north and turn right, then turn left, which direction are you facing?",
            options: ["North", "East", "South", "West"],
            correct: 0,
            explanation: "Facing north, turning right means facing east, then turning left from east means facing north again."
        },
        {
            chapter: "Analytical Thinking",
            chapterDescription: "Breaking down information and finding relationships",
            question: "What comes next: 1, 3, 6, 10, 15, ?",
            options: ["20", "21", "22", "23"],
            correct: 1,
            explanation: "The difference increases by 1 each time: +2, +3, +4, +5, +6. So 15 + 6 = 21."
        }
    ];
}

function generateHindiOlympiadQuestions() {
    return [
        {
            chapter: "व्याकरण - संज्ञा और सर्वनाम",
            chapterDescription: "संज्ञा के प्रकार, सर्वनाम और उनका प्रयोग",
            question: "'राम ने अपनी किताब पढ़ी' में 'अपनी' क्या है?",
            options: ["संज्ञा", "सर्वनाम", "क्रिया", "विशेषण"],
            correct: 1,
            explanation: "'अपनी' एक सर्वनाम है जो 'राम' की किताब को दर्शाता है।"
        },
        {
            chapter: "क्रिया और काल",
            chapterDescription: "क्रिया के प्रकार, काल और वचन",
            question: "'मैं खेल रहा हूँ' में क्रिया का काल क्या है?",
            options: ["भूतकाल", "वर्तमान काल", "भविष्यत काल", "संदिग्ध भूतकाल"],
            correct: 1,
            explanation: "'खेल रहा हूँ' वर्तमान काल की क्रिया है।"
        },
        {
            chapter: "विशेषण और क्रिया विशेषण",
            chapterDescription: "विशेषण के प्रकार और क्रिया विशेषण का प्रयोग",
            question: "'सुंदर फूल' में 'सुंदर' क्या है?",
            options: ["संज्ञा", "क्रिया", "विशेषण", "सर्वनाम"],
            correct: 2,
            explanation: "'सुंदर' एक विशेषण है जो 'फूल' की विशेषता बताता है।"
        },
        {
            chapter: "मुहावरे और लोकोक्तियाँ",
            chapterDescription: "हिंदी के प्रसिद्ध मुहावरे और उनका अर्थ",
            question: "'आग में घी डालना' का क्या अर्थ है?",
            options: ["आग बुझाना", "झगड़ा बढ़ाना", "खाना बनाना", "गर्मी बढ़ाना"],
            correct: 1,
            explanation: "'आग में घी डालना' का अर्थ है झगड़ा या समस्या को और बढ़ाना।"
        },
        {
            chapter: "समास और संधि",
            chapterDescription: "समास के प्रकार और संधि के नियम",
            question: "'राजा' और 'पुत्र' से कौन सा समास बनेगा?",
            options: ["तत्पुरुष", "कर्मधारय", "द्वंद्व", "बहुव्रीहि"],
            correct: 0,
            explanation: "'राजपुत्र' तत्पुरुष समास है जहाँ पहला शब्द दूसरे पर आधिपत्य रखता है।"
        },
        {
            chapter: "हिंदी साहित्य",
            chapterDescription: "प्रसिद्ध हिंदी लेखक, कवि और उनकी रचनाएँ",
            question: "'महाभारत' के रचयिता कौन हैं?",
            options: ["वाल्मीकि", "वेदव्यास", "तुलसीदास", "कबीरदास"],
            correct: 1,
            explanation: "'महाभारत' के रचयिता वेदव्यास हैं।"
        }
    ];
}

function generateGKOlympiadQuestions() {
    return [
        {
            chapter: "भारत का इतिहास",
            chapterDescription: "भारत का प्राचीन और आधुनिक इतिहास",
            question: "भारत को आज़ादी कब मिली?",
            options: ["15 अगस्त 1947", "26 जनवरी 1950", "2 अक्टूबर 1869", "14 नवंबर 1889"],
            correct: 0,
            explanation: "भारत को 15 अगस्त 1947 को आज़ादी मिली।"
        },
        {
            chapter: "भूगोल और पर्यावरण",
            chapterDescription: "भारत का भूगोल, जलवायु और पर्यावरण",
            question: "भारत की सबसे लंबी नदी कौन सी है?",
            options: ["गंगा", "यमुना", "ब्रह्मपुत्र", "सिंधु"],
            correct: 0,
            explanation: "गंगा भारत की सबसे लंबी नदी है।"
        },
        {
            chapter: "विज्ञान और तकनीक",
            chapterDescription: "आधुनिक विज्ञान और तकनीकी विकास",
            question: "कंप्यूटर का दिमाग क्या कहलाता है?",
            options: ["मॉनिटर", "कीबोर्ड", "CPU", "माउस"],
            correct: 2,
            explanation: "CPU (Central Processing Unit) कंप्यूटर का दिमाग कहलाता है।"
        },
        {
            chapter: "खेल और मनोरंजन",
            chapterDescription: "राष्ट्रीय और अंतरराष्ट्रीय खेल",
            question: "क्रिकेट में एक ओवर में कितने गेंदें होती हैं?",
            options: ["4", "5", "6", "8"],
            correct: 2,
            explanation: "क्रिकेट में एक ओवर में 6 गेंदें होती हैं।"
        },
        {
            chapter: "कला और संस्कृति",
            chapterDescription: "भारतीय कला, संस्कृति और परंपराएँ",
            question: "भारत का राष्ट्रीय फूल कौन सा है?",
            options: ["गुलाब", "कमल", "सूरजमुखी", "गेंदा"],
            correct: 1,
            explanation: "कमल भारत का राष्ट्रीय फूल है।"
        },
        {
            chapter: "वर्तमान मामले",
            chapterDescription: "देश-दुनिया की वर्तमान घटनाएँ और समाचार",
            question: "भारत की राजधानी क्या है?",
            options: ["मुंबई", "कोलकाता", "नई दिल्ली", "चेन्नई"],
            correct: 2,
            explanation: "नई दिल्ली भारत की राजधानी है।"
        }
    ];
}

function generateComputerOlympiadQuestions() {
    return [
        {
            chapter: "कंप्यूटर की बुनियादी जानकारी",
            chapterDescription: "कंप्यूटर के मुख्य भाग और उनका कार्य",
            question: "कंप्यूटर में डेटा कहाँ स्टोर होता है?",
            options: ["CPU", "RAM", "हार्ड डिस्क", "मॉनिटर"],
            correct: 2,
            explanation: "डेटा हार्ड डिस्क में स्थायी रूप से स्टोर होता है।"
        },
        {
            chapter: "ऑपरेटिंग सिस्टम",
            chapterDescription: "विभिन्न ऑपरेटिंग सिस्टम और उनकी विशेषताएँ",
            question: "Windows क्या है?",
            options: ["एक एप्लिकेशन", "एक ऑपरेटिंग सिस्टम", "एक गेम", "एक वेबसाइट"],
            correct: 1,
            explanation: "Windows एक ऑपरेटिंग सिस्टम है जो कंप्यूटर को चलाता है।"
        },
        {
            chapter: "इंटरनेट और वेब",
            chapterDescription: "इंटरनेट का उपयोग और वेब ब्राउज़िंग",
            question: "वेबसाइट खोलने के लिए क्या उपयोग किया जाता है?",
            options: ["वेब ब्राउज़र", "वर्ड प्रोसेसर", "कैलकुलेटर", "पेंट"],
            correct: 0,
            explanation: "वेबसाइट खोलने के लिए वेब ब्राउज़र का उपयोग किया जाता है।"
        },
        {
            chapter: "MS Office और एप्लिकेशन",
            chapterDescription: "MS Word, Excel, PowerPoint का उपयोग",
            question: "टेक्स्ट टाइप करने के लिए कौन सा प्रोग्राम उपयोग किया जाता है?",
            options: ["MS Excel", "MS Word", "MS PowerPoint", "MS Paint"],
            correct: 1,
            explanation: "टेक्स्ट टाइप करने के लिए MS Word का उपयोग किया जाता है।"
        },
        {
            chapter: "प्रोग्रामिंग की बुनियाद",
            chapterDescription: "प्रोग्रामिंग की मूल अवधारणाएँ और लॉजिक",
            question: "प्रोग्रामिंग में 'लूप' क्या है?",
            options: ["एक गेम", "दोहराव का नियम", "एक फाइल", "एक फोल्डर"],
            correct: 1,
            explanation: "लूप एक निर्देश है जो किसी कार्य को बार-बार दोहराता है।"
        },
        {
            chapter: "साइबर सुरक्षा",
            chapterDescription: "इंटरनेट सुरक्षा और सुरक्षित कंप्यूटर उपयोग",
            question: "अपना पासवर्ड किसे नहीं बताना चाहिए?",
            options: ["अपने माता-पिता को", "अपने दोस्तों को", "अपने शिक्षक को", "किसी भी अजनबी को"],
            correct: 3,
            explanation: "अपना पासवर्ड किसी भी अजनबी को नहीं बताना चाहिए।"
        }
    ];
}

function generateSocialOlympiadQuestions() {
    return [
        {
            chapter: "भारतीय संविधान",
            chapterDescription: "संविधान की मुख्य विशेषताएँ और मौलिक अधिकार",
            question: "भारत में कितने मौलिक अधिकार हैं?",
            options: ["5", "6", "7", "8"],
            correct: 1,
            explanation: "भारत में 6 मौलिक अधिकार हैं।"
        },
        {
            chapter: "लोकतंत्र और चुनाव",
            chapterDescription: "लोकतंत्र की विशेषताएँ और चुनाव प्रक्रिया",
            question: "भारत में कितने साल में एक बार लोकसभा चुनाव होते हैं?",
            options: ["3", "4", "5", "6"],
            correct: 2,
            explanation: "भारत में हर 5 साल में एक बार लोकसभा चुनाव होते हैं।"
        },
        {
            chapter: "सामाजिक मुद्दे",
            chapterDescription: "समाज में फैली समस्याएँ और उनके समाधान",
            question: "शिक्षा का अधिकार किस आयु तक के बच्चों को मिलता है?",
            options: ["6-14 साल", "6-16 साल", "5-14 साल", "5-16 साल"],
            correct: 0,
            explanation: "शिक्षा का अधिकार 6-14 साल तक के बच्चों को मिलता है।"
        },
        {
            chapter: "आर्थिक विकास",
            chapterDescription: "भारत की अर्थव्यवस्था और विकास",
            question: "भारत की मुद्रा क्या है?",
            options: ["डॉलर", "यूरो", "रुपया", "पाउंड"],
            correct: 2,
            explanation: "भारत की मुद्रा रुपया है।"
        },
        {
            chapter: "अंतरराष्ट्रीय संबंध",
            chapterDescription: "भारत के पड़ोसी देश और अंतरराष्ट्रीय संबंध",
            question: "भारत का सबसे बड़ा पड़ोसी देश कौन सा है?",
            options: ["पाकिस्तान", "बांग्लादेश", "चीन", "नेपाल"],
            correct: 2,
            explanation: "चीन भारत का सबसे बड़ा पड़ोसी देश है।"
        },
        {
            chapter: "सांस्कृतिक विरासत",
            chapterDescription: "भारत की सांस्कृतिक विरासत और परंपराएँ",
            question: "भारत का राष्ट्रीय पशु कौन सा है?",
            options: ["शेर", "बाघ", "हाथी", "हिरण"],
            correct: 1,
            explanation: "बाघ भारत का राष्ट्रीय पशु है।"
        }
    ];
}

function checkOlympiadAnswer(selectedAnswer) {
    const feedback = document.querySelector('.question-feedback');
    const buttons = document.querySelectorAll('.quiz-btn');
    
    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);
    
    const question = olympiadQuestions[currentOlympiadQuestion];
    
    if (selectedAnswer === question.correct) {
        feedback.innerHTML = '<p class="correct">🎉 Correct! Excellent work!</p>';
        olympiadScore += 10;
        updateProgress('math', 15); // Bonus points for olympiad
    } else {
        feedback.innerHTML = '<p class="incorrect">❌ That\'s not quite right.</p>';
    }
    
    // Always show correct answer and explanation
    const correctOption = String.fromCharCode(65 + question.correct);
    feedback.innerHTML += `
        <div class="answer-explanation">
            <p><strong>Correct Answer: ${correctOption}) ${question.options[question.correct]}</strong></p>
            <p><em>${question.explanation}</em></p>
        </div>
    `;
    
    // Move to next question after 4 seconds
    setTimeout(() => {
        currentOlympiadQuestion++;
        if (currentOlympiadQuestion < olympiadQuestions.length) {
            loadOlympiadQuestion();
        } else {
            endOlympiad();
        }
    }, 4000);
}

function endOlympiad() {
    if (olympiadTimer) {
        clearInterval(olympiadTimer);
    }
    
    const olympiadArea = document.getElementById('olympiad-area');
    const olympiadContent = document.getElementById('olympiad-content');
    
    const percentage = Math.round((olympiadScore / (olympiadQuestions.length * 10)) * 100);
    let grade = '';
    if (percentage >= 90) grade = '🏆 Gold Medal';
    else if (percentage >= 80) grade = '🥈 Silver Medal';
    else if (percentage >= 70) grade = '🥉 Bronze Medal';
    else grade = '📚 Good Effort';
    
    olympiadContent.innerHTML = `
        <div class="olympiad-complete">
            <h3>🏆 Olympiad Complete!</h3>
            <p>Congratulations on completing the ${currentOlympiad.replace('-', ' ')}!</p>
            <div class="olympiad-results">
                <p><strong>Score:</strong> ${olympiadScore}/${olympiadQuestions.length * 10}</p>
                <p><strong>Percentage:</strong> ${percentage}%</p>
                <p><strong>Grade:</strong> ${grade}</p>
            </div>
            <p>You've earned bonus points for your dedication!</p>
            <button class="btn btn-primary" onclick="closeOlympiad()">Close</button>
        </div>
    `;
}

function closeOlympiad() {
    document.getElementById('olympiad-area').classList.add('hidden');
    currentOlympiad = null;
    if (olympiadTimer) {
        clearInterval(olympiadTimer);
        olympiadTimer = null;
        console.log('Olympiad timer cleared');
    }
}

// Add some CSS for the math games and comprehension quiz
const style = document.createElement('style');
style.textContent = `
    .math-game {
        text-align: center;
        padding: 2rem;
    }
    
    .answer-options {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
        margin: 2rem 0;
    }
    
    .answer-btn {
        padding: 1rem 2rem;
        border: 2px solid #667eea;
        background: white;
        color: #667eea;
        border-radius: 10px;
        cursor: pointer;
        font-size: 1.2rem;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .answer-btn:hover {
        background: #667eea;
        color: white;
        transform: translateY(-2px);
    }
    
    .game-feedback {
        margin-top: 2rem;
        font-size: 1.2rem;
        font-weight: 600;
    }
    
    .correct {
        color: #4CAF50;
    }
    
    .incorrect {
        color: #f44336;
    }
    
    .fraction-comparison {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 2rem;
        margin: 2rem 0;
        font-size: 2rem;
    }
    
    .fraction {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    
    .numerator, .denominator {
        font-weight: bold;
        color: #667eea;
    }
    
    .fraction-line {
        font-size: 1.5rem;
        color: #333;
    }
    
    .vs {
        font-size: 1.5rem;
        font-weight: bold;
        color: #666;
    }
    
    .shape-display {
        margin: 2rem 0;
        text-align: center;
    }
    
    .shape {
        display: inline-block;
        margin: 1rem;
    }
    
    .circle {
        width: 80px;
        height: 80px;
        background: #667eea;
        border-radius: 50%;
    }
    
    .square {
        width: 80px;
        height: 80px;
        background: #ff6b6b;
    }
    
    .triangle {
        width: 0;
        height: 0;
        border-left: 40px solid transparent;
        border-right: 40px solid transparent;
        border-bottom: 80px solid #4CAF50;
    }
    
    .rectangle {
        width: 100px;
        height: 60px;
        background: #FF9800;
    }
    
    /* Comprehension Quiz Modal Styles */
    .quiz-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }
    
    .comprehension-quiz {
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }
    
    .comprehension-quiz h3 {
        color: #667eea;
        margin-bottom: 1rem;
    }
    
    .question-area {
        margin: 1.5rem 0;
        text-align: left;
    }
    
    .question-area h4 {
        color: #333;
        margin-bottom: 0.5rem;
    }
    
    .answer-options {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
        margin: 1.5rem 0;
    }
    
    .quiz-btn {
        padding: 1rem 1.5rem;
        border: 2px solid #667eea;
        background: white;
        color: #667eea;
        border-radius: 10px;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 600;
        transition: all 0.3s ease;
        text-align: left;
    }
    
    .quiz-btn:hover {
        background: #667eea;
        color: white;
        transform: translateY(-2px);
    }
    
    .quiz-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    
    .quiz-feedback {
        margin-top: 1.5rem;
        padding: 1rem;
        border-radius: 10px;
        background: #f8f9fa;
    }
    
    .quiz-feedback p {
        margin: 0.5rem 0;
    }
`;
document.head.appendChild(style);

// Test function to check timer speed
function testTimer() {
    console.log('Testing timer...');
    let testTime = 10; // 10 seconds
    const testTimer = setInterval(() => {
        testTime--;
        console.log(`Test timer: ${testTime} seconds left`);
        if (testTime <= 0) {
            clearInterval(testTimer);
            console.log('Test timer complete');
        }
    }, 1000);
}
