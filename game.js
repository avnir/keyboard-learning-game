// Game State
let gameState = {
    currentLevel: 1,
    currentText: '',
    typedText: '',
    errors: 0,
    keystrokes: 0,
    startTime: null,
    correctChars: 0,
    levelProgress: 0,
    wordBoundaries: [],
    difficulty: 'medium',
    difficultySettings: null,
    effectiveRequirements: null
};

// Levels Configuration - Progressive difficulty based on typing best practices
const levels = [
    {
        id: 1,
        title: 'Home Row Basics',
        description: 'Build accuracy on the home row keys before moving on.',
        allowedKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', 'h', ';'],
        exercises: [
            'asdf jkl; asdf jkl; asdf jkl; asdf jkl; asdf jkl; asdf jkl; asdf jkl; asdf jkl;',
            'sad lad dad had lass fall jaks lads all jaffas fads flash dash sads dads fads',
            'fall lass fall jaks dads jaffas had lads sad fall all flash dash jaks lads sad',
            'asdf jkl; sad lad dad had lass fall jaks lads all jaffas fads flash dash sads',
            'dads fads fall lass fall jaks dads jaffas had lads sad fall all flash dash jaks',
            'all sad dads lads had jaffas flash dash lass fall jaks all fads sad dad had lass'
        ],
        wordCount: 40,
        minWPM: 15,
        minAccuracy: 90
    },
    {
        id: 2,
        title: 'Home Row Extended',
        description: 'Add g and h to home row',
        allowedKeys: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
        exercises: [
            'asdf gh jkl; asdf gh jkl; asdf gh jkl; asdf gh jkl; asdf gh jkl; asdf gh jkl;',
            'had gas lag sad flash dash glad jaffas dads lads had gas lag sad flash dash',
            'flash dash glad had gas lag sad flash dash glad jaffas dads lads had gas lag',
            'had gas lag sad flash dash glad jaffas dads lads had gas lag sad flash dash glad',
            'glad had gas lag sad flash dash glad jaffas dads lads had gas lag sad flash dash',
            'jaffas dads lads had gas lag sad flash dash glad jaffas dads lads had gas lag'
        ],
        wordCount: 50,
        minWPM: 20,
        minAccuracy: 90
    },
    {
        id: 3,
        title: 'Top Row - Left Hand',
        description: 'Master q, w, e, r, t (left hand top row)',
        allowedKeys: ['q', 'w', 'e', 'r', 't', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
        exercises: [
            'qwert asdf qwert asdf qwert asdf qwert asdf qwert asdf qwert asdf qwert asdf',
            'wet hat was red faster water wet hat was red faster water wet hat was red',
            'faster water wet hat was red faster water wet hat was red faster water wet hat',
            'qwert asdf gh wet hat was red faster water qwert asdf gh wet hat was red faster',
            'water wet hat was red faster water qwert asdf gh wet hat was red faster water',
            'was red faster water wet hat was red faster water qwert asdf gh wet hat was red'
        ],
        wordCount: 60,
        minWPM: 25,
        minAccuracy: 88
    },
    {
        id: 4,
        title: 'Top Row - Right Hand',
        description: 'Master y, u, i, o, p (right hand top row)',
        allowedKeys: ['y', 'u', 'i', 'o', 'p', 'q', 'w', 'e', 'r', 't', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
        exercises: [
            'you pop i like top quality power yellow water you pop i like top quality power',
            'yellow water you pop i like top quality power yellow water you pop i like top',
            'quality power yellow water you pop i like top quality power yellow water you',
            'pop i like top quality power yellow water you pop i like top quality power yellow',
            'water you pop i like top quality power yellow water you pop i like top quality',
            'power yellow water you pop i like top quality power yellow water you pop i like'
        ],
        wordCount: 70,
        minWPM: 30,
        minAccuracy: 88
    },
    {
        id: 5,
        title: 'Bottom Row - Left Hand',
        description: 'Master z, x, c, v, b (left hand bottom row)',
        allowedKeys: ['z', 'x', 'c', 'v', 'b', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        exercises: [
            'vacation taxi vexed zombie complex value exercise cabinet vacation taxi vexed zombie',
            'complex value exercise cabinet vacation taxi vexed zombie complex value exercise',
            'cabinet vacation taxi vexed zombie complex value exercise cabinet vacation taxi vexed',
            'zombie complex value exercise cabinet vacation taxi vexed zombie complex value exercise',
            'cabinet vacation taxi vexed zombie complex value exercise cabinet vacation taxi vexed',
            'zombie complex value exercise cabinet vacation taxi vexed zombie complex value exercise'
        ],
        wordCount: 80,
        minWPM: 35,
        minAccuracy: 85
    },
    {
        id: 6,
        title: 'Bottom Row - Right Hand',
        description: 'Master n, m and punctuation',
        allowedKeys: ['n', 'm', ',', '.', 'z', 'x', 'c', 'v', 'b', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        exercises: [
            'main theme, now. number system, man. minimum value main theme, now. number system',
            'number system, man. minimum value main theme, now. number system, man. minimum value',
            'main theme, now. number system, man. minimum value main theme, now. number system',
            'system, man. minimum value main theme, now. number system, man. minimum value main',
            'theme, now. number system, man. minimum value main theme, now. number system, man.',
            'minimum value main theme, now. number system, man. minimum value main theme, now.'
        ],
        wordCount: 90,
        minWPM: 40,
        minAccuracy: 85
    },
    {
        id: 7,
        title: 'Numbers Row',
        description: 'Master the number keys: 1-9, 0',
        allowedKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'z', 'x', 'c', 'v', 'b', 'n', 'm'],
        exercises: [
            '12345 67890 test 12345 number 42 code 2024 year 2024 test 12345 67890 test 12345',
            'number 42 code 2024 year 2024 test 12345 67890 test 12345 number 42 code 2024',
            'year 2024 test 12345 67890 test 12345 number 42 code 2024 year 2024 test 12345',
            '67890 test 12345 number 42 code 2024 year 2024 test 12345 67890 test 12345 number',
            '42 code 2024 year 2024 test 12345 67890 test 12345 number 42 code 2024 year 2024',
            'test 12345 67890 test 12345 number 42 code 2024 year 2024 test 12345 67890 test'
        ],
        wordCount: 100,
        minWPM: 35,
        minAccuracy: 85
    },
    {
        id: 8,
        title: 'Common Words',
        description: 'Practice common English words and patterns',
        allowedKeys: [], // All keys allowed
        exercises: [
            'the quick brown fox jumps over the lazy dog the quick brown fox jumps over the lazy dog the quick brown fox jumps',
            'practice makes perfect practice makes perfect practice makes perfect practice makes perfect practice makes perfect',
            'typing speed and accuracy typing speed and accuracy typing speed and accuracy typing speed and accuracy typing speed',
            'learning keyboard skills learning keyboard skills learning keyboard skills learning keyboard skills learning keyboard',
            'the quick brown fox jumps over the lazy dog practice makes perfect typing speed and accuracy learning keyboard skills',
            'typing speed and accuracy learning keyboard skills the quick brown fox jumps over the lazy dog practice makes perfect'
        ],
        wordCount: 110,
        minWPM: 45,
        minAccuracy: 90
    },
    {
        id: 9,
        title: 'Sentences',
        description: 'Type full sentences with punctuation',
        allowedKeys: [], // All keys allowed
        exercises: [
            'Hello, how are you today? I am learning to type faster. Practice improves typing skills. The weather is nice today, isn\'t it? Typing games are fun and educational!',
            'I am learning to type faster. Practice improves typing skills. The weather is nice today, isn\'t it? Typing games are fun and educational! Hello, how are you today?',
            'Practice improves typing skills. The weather is nice today, isn\'t it? Typing games are fun and educational! Hello, how are you today? I am learning to type faster.',
            'The weather is nice today, isn\'t it? Typing games are fun and educational! Hello, how are you today? I am learning to type faster. Practice improves typing skills.',
            'Typing games are fun and educational! Hello, how are you today? I am learning to type faster. Practice improves typing skills. The weather is nice today, isn\'t it?',
            'Hello, how are you today? I am learning to type faster. Practice improves typing skills. The weather is nice today, isn\'t it? Typing games are fun and educational!'
        ],
        wordCount: 120,
        minWPM: 50,
        minAccuracy: 90
    },
    {
        id: 10,
        title: 'Advanced Challenge',
        description: 'Complex sentences with all characters',
        allowedKeys: [], // All keys allowed
        exercises: [
            'JavaScript is a powerful programming language. Practice typing every day to improve your speed. Touch typing helps you type without looking at the keyboard. Accuracy and speed both matter when learning to type. Keep practicing and you will become a typing master!',
            'Practice typing every day to improve your speed. Touch typing helps you type without looking at the keyboard. Accuracy and speed both matter when learning to type. Keep practicing and you will become a typing master! JavaScript is a powerful programming language.',
            'Touch typing helps you type without looking at the keyboard. Accuracy and speed both matter when learning to type. Keep practicing and you will become a typing master! JavaScript is a powerful programming language. Practice typing every day to improve your speed.',
            'Accuracy and speed both matter when learning to type. Keep practicing and you will become a typing master! JavaScript is a powerful programming language. Practice typing every day to improve your speed. Touch typing helps you type without looking at the keyboard.',
            'Keep practicing and you will become a typing master! JavaScript is a powerful programming language. Practice typing every day to improve your speed. Touch typing helps you type without looking at the keyboard. Accuracy and speed both matter when learning to type.',
            'JavaScript is a powerful programming language. Practice typing every day to improve your speed. Touch typing helps you type without looking at the keyboard. Accuracy and speed both matter when learning to type. Keep practicing and you will become a typing master!'
        ],
        wordCount: 130,
        minWPM: 60,
        minAccuracy: 92
    }
];

const DIFFICULTIES = {
    easy: {
        label: 'Easy',
        wordMultiplier: 0.7,
        wpmOffset: -5,
        accuracyOffset: -5
    },
    medium: {
        label: 'Medium',
        wordMultiplier: 1,
        wpmOffset: 0,
        accuracyOffset: 0
    },
    hard: {
        label: 'Hard',
        wordMultiplier: 1.3,
        wpmOffset: 5,
        accuracyOffset: 5
    }
};

// User Progress (loaded from localStorage)
function buildExercise(level, difficultySettings = DIFFICULTIES.medium) {
    if (!level || !Array.isArray(level.exercises) || level.exercises.length === 0) {
        return '';
    }

    const multiplier = Math.max(0.3, difficultySettings.wordMultiplier || 1);
    const baseTarget = level.wordCount || Math.max(40, level.id * 10);
    const targetWords = Math.max(10, Math.round(baseTarget * multiplier));
    const words = [];

    // Keep selecting phrases until we satisfy the target word count
    while (words.length < targetWords) {
        const phrase = level.exercises[Math.floor(Math.random() * level.exercises.length)].trim();
        if (!phrase) {
            continue;
        }
        const phraseWords = phrase.split(/\s+/);
        words.push(...phraseWords);
    }

    const trimmedWords = words.slice(0, targetWords);
    let exerciseText = trimmedWords.join(' ');

    // Ensure the exercise ends with punctuation for readability
    if (!/[.!?]$/.test(exerciseText)) {
        exerciseText += '.';
    }

    return exerciseText;
}

function computeWordBoundaries(text) {
    if (!text) {
        return [];
    }

    const words = text.split(' ');
    const boundaries = [];
    let position = 0;

    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const start = position;
        const end = start + word.length;
        boundaries.push({ word, start, end });
        position = end;
        if (i < words.length - 1) {
            position += 1; // account for space between words
        }
    }

    return boundaries;
}

function normalizeUnlockedLevels(unlocked) {
    const defaults = {
        easy: [1],
        medium: [1],
        hard: [1]
    };

    if (!unlocked) {
        return defaults;
    }

    if (Array.isArray(unlocked)) {
        const unique = Array.from(new Set([1, ...unlocked])).sort((a, b) => a - b);
        return {
            easy: [1],
            medium: unique,
            hard: [1]
        };
    }

    const result = { ...defaults };
    Object.keys(defaults).forEach(key => {
        const value = unlocked[key];
        if (Array.isArray(value)) {
            result[key] = Array.from(new Set([1, ...value])).sort((a, b) => a - b);
        }
    });
    return result;
}

function normalizeLevelStats(stats) {
    const result = {};
    if (!stats || typeof stats !== 'object') {
        return result;
    }

    Object.entries(stats).forEach(([levelId, value]) => {
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            const levelStats = {};

            if ('bestWPM' in value || 'bestAccuracy' in value || 'completed' in value) {
                levelStats.medium = {
                    bestWPM: value.bestWPM || 0,
                    bestAccuracy: value.bestAccuracy || 0,
                    attempts: value.attempts || 0,
                    completed: !!value.completed
                };
            } else {
                Object.entries(value).forEach(([difficulty, statsValue]) => {
                    if (!statsValue || typeof statsValue !== 'object') return;
                    levelStats[difficulty] = {
                        bestWPM: statsValue.bestWPM || 0,
                        bestAccuracy: statsValue.bestAccuracy || 0,
                        attempts: statsValue.attempts || 0,
                        completed: !!statsValue.completed
                    };
                });
            }

            if (Object.keys(levelStats).length) {
                result[levelId] = levelStats;
            }
        }
    });

    return result;
}

function getUnlockedLevels(difficulty) {
    return userProgress.unlockedLevels[difficulty] || [1];
}

function normalizeLastLevel(lastLevel) {
    const defaults = {
        easy: 1,
        medium: 1,
        hard: 1
    };

    if (!lastLevel || typeof lastLevel !== 'object') {
        return { ...defaults };
    }

    const result = { ...defaults };
    Object.keys(defaults).forEach(key => {
        const value = parseInt(lastLevel[key], 10);
        result[key] = Number.isFinite(value) && value >= 1 ? value : defaults[key];
    });

    return result;
}

function isLevelUnlocked(levelId, difficulty) {
    return getUnlockedLevels(difficulty).includes(levelId);
}

function getHighestUnlockedLevel(difficulty) {
    const unlocked = getUnlockedLevels(difficulty);
    return unlocked.length ? Math.max(...unlocked) : 1;
}

function getLastLevel(difficulty) {
    const last = userProgress.lastLevel?.[difficulty];
    const highest = getHighestUnlockedLevel(difficulty);
    if (!last || last < 1) return highest;
    return Math.min(last, highest);
}

function setLastLevel(difficulty, levelId) {
    if (!DIFFICULTIES[difficulty]) return;
    if (!userProgress.lastLevel) {
        userProgress.lastLevel = { easy: 1, medium: 1, hard: 1 };
    }
    userProgress.lastLevel[difficulty] = levelId;
}

function getDifficultySettings(difficulty = gameState.difficulty) {
    return DIFFICULTIES[difficulty] || DIFFICULTIES.medium;
}

function getEffectiveRequirements(level, difficultySettings = getDifficultySettings()) {
    const minWPM = Math.max(5, Math.round(level.minWPM + (difficultySettings.wpmOffset || 0)));
    const minAccuracy = Math.min(100, Math.max(50, Math.round(level.minAccuracy + (difficultySettings.accuracyOffset || 0))));
    return { minWPM, minAccuracy };
}

function createEmptyStats() {
    return {
        bestWPM: 0,
        bestAccuracy: 0,
        attempts: 0,
        completed: false
    };
}

function getOrCreateLevelStats(levelId, difficulty) {
    if (!userProgress.levelStats[levelId]) {
        userProgress.levelStats[levelId] = {};
    }

    if (!userProgress.levelStats[levelId][difficulty]) {
        userProgress.levelStats[levelId][difficulty] = createEmptyStats();
    }

    return userProgress.levelStats[levelId][difficulty];
}

function unlockLevel(levelId, difficulty) {
    if (!DIFFICULTIES[difficulty]) return;
    const current = getUnlockedLevels(difficulty);
    if (!current.includes(levelId)) {
        userProgress.unlockedLevels[difficulty] = Array.from(new Set([...current, levelId])).sort((a, b) => a - b);
    }
}

// User Progress (loaded from localStorage)
let userProgress = {
    unlockedLevels: {
        easy: [1],
        medium: [1],
        hard: [1]
    },
    levelStats: {},
    totalWPM: 0,
    totalAccuracy: 0,
    practiceTime: 0,
    lastLevel: {
        easy: 1,
        medium: 1,
        hard: 1
    }
};

// Keyboard Layout
const keyboardLayout = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', {key: 'apostrophe', display: "'"}],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.'],
    [{key: 'space', display: 'Space', class: 'space'}]
];

function getKeyIdForChar(char) {
    if (char === undefined || char === null) return null;

    switch (char) {
        case ' ':
            return 'key-space';
        case ';':
            return 'key-;';
        case ',':
            return 'key-,';
        case '.':
            return 'key-.';
        case "'":
            return 'key-apostrophe';
        default:
            if (typeof char === 'string' && char.length === 1) {
                return `key-${char.toLowerCase()}`;
            }
            return null;
    }
}

// Initialize game
function init() {
    loadProgress();
    createKeyboard();
    renderLevels();
    startLevel(gameState.currentLevel);
    setupEventListeners();
}

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('typingGameProgress');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            userProgress = {
                ...userProgress,
                ...parsed
            };
        } catch (err) {
            console.warn('Failed to parse saved progress', err);
        }
    }

    userProgress.unlockedLevels = normalizeUnlockedLevels(userProgress.unlockedLevels);
    userProgress.levelStats = normalizeLevelStats(userProgress.levelStats);
    userProgress.lastLevel = normalizeLastLevel(userProgress.lastLevel);

    const savedDifficulty = localStorage.getItem('typingGameDifficulty');
    if (savedDifficulty && DIFFICULTIES[savedDifficulty]) {
        gameState.difficulty = savedDifficulty;
    }

    gameState.difficultySettings = getDifficultySettings();
    gameState.currentLevel = getLastLevel(gameState.difficulty);
    updateUI();
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('typingGameProgress', JSON.stringify(userProgress));
}

// Create keyboard visualization
function createKeyboard() {
    const keyboardContainer = document.getElementById('keyboard');
    keyboardContainer.innerHTML = '';

    keyboardLayout.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'keyboard-row';

        row.forEach(item => {
            const key = typeof item === 'string' ? {key: item, display: item.toUpperCase()} : item;
            const keyElement = document.createElement('div');
            keyElement.className = `key ${key.class || ''}`;
            keyElement.id = `key-${key.key}`;
            keyElement.textContent = key.display || key.key.toUpperCase();
            rowDiv.appendChild(keyElement);
        });

        keyboardContainer.appendChild(rowDiv);
    });
}

// Start a level
function startLevel(levelId) {
    const level = levels.find(l => l.id === levelId);
    if (!level) return;

    const difficulty = gameState.difficulty || 'medium';
    const settings = getDifficultySettings(difficulty);

    if (!isLevelUnlocked(levelId, difficulty)) {
        alert(`Level ${levelId} is locked on ${settings.label} difficulty. Complete previous levels to unlock.`);
        return;
    }

    gameState.currentLevel = levelId;
    gameState.difficultySettings = settings;
    gameState.effectiveRequirements = getEffectiveRequirements(level, settings);

    gameState.typedText = '';
    gameState.errors = 0;
    gameState.keystrokes = 0;
    gameState.startTime = null;
    gameState.correctChars = 0;
    gameState.levelProgress = 0;

    // Generate a fresh exercise for the level
    gameState.currentText = buildExercise(level, settings);
    gameState.wordBoundaries = computeWordBoundaries(gameState.currentText);

    const requirements = gameState.effectiveRequirements;

    // Update UI
    document.getElementById('level-title').textContent = `Level ${levelId}: ${level.title}`;
    document.getElementById('level-description').textContent = `${level.description} (Goal ${settings.label}: ${requirements.minWPM} WPM · ${requirements.minAccuracy}% accuracy)`;
    updateTextDisplay();
    updateKeyboard();
    updateStats();
    updateProgress();

    // Hide completion message
    document.getElementById('completion-message').style.display = 'none';

    const input = document.getElementById('typing-input');
    input.value = '';
    input.disabled = false;
    input.classList.remove('completed', 'correct', 'error');
    input.focus();

    // Show/hide buttons
    const nextBtn = document.getElementById('next-level-btn');
    nextBtn.style.display = 'none';
    nextBtn.textContent = 'Next Level →';
    document.getElementById('practice-btn').style.display = 'none';
    document.getElementById('restart-btn').style.display = 'inline-block';

    setLastLevel(difficulty, levelId);
    saveProgress();

    renderLevels();
    renderDifficultyControls();
}

// Update text display
function updateTextDisplay() {
    const text = gameState.currentText;
    const typedText = gameState.typedText;
    const position = typedText.length;
    const boundaries = gameState.wordBoundaries || [];

    if (!text) {
        document.getElementById('typed-text').textContent = '';
        document.getElementById('current-char').textContent = ' ';
        document.getElementById('remaining-text').textContent = '';
        return;
    }

    if (!boundaries.length) {
        const currentChar = text[position] || '';
        document.getElementById('typed-text').textContent = typedText.replace(/ /g, '·');
        document.getElementById('current-char').textContent = currentChar === ' ' ? '▯' : (currentChar || ' ');
        document.getElementById('remaining-text').textContent = text.slice(position + 1).replace(/ /g, '·');
        return;
    }

    const totalWords = boundaries.length;
    let currentWordIndex = totalWords - 1;
    for (let i = 0; i < totalWords; i++) {
        const boundary = boundaries[i];
        const nextStart = i < totalWords - 1 ? boundaries[i + 1].start : text.length;
        if (position <= boundary.end || position < nextStart) {
            currentWordIndex = i;
            break;
        }
    }

    const PREV_WORDS = 3;
    const NEXT_WORDS = 2;
    const windowStartIndex = Math.max(0, currentWordIndex - PREV_WORDS);
    const windowEndIndex = Math.min(totalWords - 1, currentWordIndex + NEXT_WORDS);
    const windowStart = boundaries[windowStartIndex].start;
    const windowEnd = windowEndIndex < totalWords - 1
        ? boundaries[windowEndIndex + 1].start
        : text.length;

    const showLeftEllipsis = windowStart > 0;
    const showRightEllipsis = windowEnd < text.length;

    const typedEnd = Math.min(position, windowEnd);
    const typedSegment = text.slice(windowStart, typedEnd);
    const nextChar = typedEnd < windowEnd ? text[typedEnd] : '';
    const remainingStart = typedEnd + (nextChar ? 1 : 0);
    const remainingSegment = remainingStart < windowEnd ? text.slice(remainingStart, windowEnd) : '';

    const typedDisplay = typedSegment.replace(/ /g, '·');
    const currentDisplay = nextChar ? (nextChar === ' ' ? '▯' : nextChar) : ' ';
    const remainingDisplay = remainingSegment.replace(/ /g, '·');

    document.getElementById('typed-text').textContent = (showLeftEllipsis ? '…' : '') + typedDisplay;
    document.getElementById('current-char').textContent = currentDisplay;
    document.getElementById('remaining-text').textContent = remainingDisplay + (showRightEllipsis ? '…' : '');
}

// Update keyboard visualization
function updateKeyboard() {
    // Clear all keyboard states
    document.querySelectorAll('.key').forEach(key => {
        key.classList.remove('active', 'next', 'correct', 'error');
        key.style.opacity = '1';
    });

    const level = levels.find(l => l.id === gameState.currentLevel);
    const nextChar = gameState.currentText[gameState.typedText.length];

    const nextKeyId = getKeyIdForChar(nextChar);
    if (nextKeyId) {
        const keyElement = document.getElementById(nextKeyId);
        if (keyElement) {
            keyElement.classList.add('next');
        }
    }

    const allowedKeys = level && Array.isArray(level.allowedKeys) ? level.allowedKeys : [];
    if (allowedKeys.length > 0) {
        const allowedKeyIds = new Set(
            allowedKeys
                .map(key => {
                    if (key.length === 1) {
                        return getKeyIdForChar(key);
                    }
                    return `key-${key}`;
                })
                .filter(Boolean)
        );

        allowedKeyIds.forEach(id => {
            const keyElement = document.getElementById(id);
            if (keyElement && !keyElement.classList.contains('next')) {
                keyElement.style.opacity = '1';
            }
        });

        document.querySelectorAll('.key').forEach(keyEl => {
            if (!allowedKeyIds.has(keyEl.id) && !keyEl.classList.contains('next') && keyEl.id !== 'key-space') {
                keyEl.style.opacity = '0.3';
            } else if (keyEl.id === 'key-space' && !keyEl.classList.contains('next')) {
                keyEl.style.opacity = '1';
            }
        });
    } else {
        document.querySelectorAll('.key').forEach(keyEl => {
            keyEl.style.opacity = '1';
        });
    }
}

// Setup event listeners
function setupEventListeners() {
    const input = document.getElementById('typing-input');
    
    input.addEventListener('input', handleInput);
    input.addEventListener('keydown', handleKeyDown);
    input.addEventListener('keyup', handleKeyUp);
    
    document.getElementById('restart-btn').addEventListener('click', () => {
        startLevel(gameState.currentLevel);
    });

    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', () => setDifficulty(btn.dataset.difficulty));
    });

    document.getElementById('practice-btn').addEventListener('click', () => {
        startLevel(gameState.currentLevel);
    });

    document.getElementById('next-level-btn').addEventListener('click', () => {
        const nextLevel = gameState.currentLevel + 1;
        if (nextLevel <= levels.length) {
            startLevel(nextLevel);
        }
    });
}

// Handle keyboard input
function handleInput(e) {
    const inputValue = e.target.value;
    const previousValue = gameState.typedText;
    const expectedText = gameState.currentText;

    if (!gameState.startTime) {
        gameState.startTime = Date.now();
    }

    // Prevent pasting or jumping ahead by more than one character
    if (inputValue.length > previousValue.length + 1) {
        e.target.value = previousValue;
        return;
    }

    // Handle backspace
    if (inputValue.length < previousValue.length) {
        gameState.typedText = inputValue;
        updateTextDisplay();
        updateKeyboard();
        updateStats();
        updateProgress();
        return;
    }

    // No change
    if (inputValue.length === previousValue.length) {
        return;
    }

    const newChar = inputValue[inputValue.length - 1];
    const expectedChar = expectedText[previousValue.length];

    gameState.keystrokes++;

    if (newChar === expectedChar) {
        gameState.typedText = inputValue;
        gameState.correctChars++;

        e.target.classList.remove('error');
        e.target.classList.add('correct');

        const keyId = getKeyIdForChar(newChar);
        if (keyId) {
            const keyElement = document.getElementById(keyId);
            if (keyElement) {
                keyElement.classList.add('correct');
                setTimeout(() => keyElement.classList.remove('correct'), 200);
            }
        }

        updateTextDisplay();
        updateKeyboard();
        updateStats();
        updateProgress();

        if (gameState.typedText.length >= expectedText.length) {
            completeLevel();
        }
    } else {
        gameState.errors++;
        e.target.classList.add('error');
        e.target.classList.remove('correct');

        const keyId = getKeyIdForChar(newChar);
        if (keyId) {
            const keyElement = document.getElementById(keyId);
            if (keyElement) {
                keyElement.classList.add('error');
                setTimeout(() => keyElement.classList.remove('error'), 300);
            }
        }

        // Revert to last correct value
        e.target.value = previousValue;
        updateStats();
    }
}

// Handle key down (for visual feedback)
function handleKeyDown(e) {
    // Check for Enter key to complete if text is done
    if (e.key === 'Enter') {
        const input = e.target.value;
        const expectedText = gameState.currentText;
        if (input.length >= expectedText.length && input.slice(0, expectedText.length) === expectedText) {
            e.preventDefault();
            completeLevel();
            return;
        }
    }

    const keyId = getKeyIdForChar(e.key);
    if (keyId) {
        const keyElement = document.getElementById(keyId);
        if (keyElement) {
            keyElement.classList.add('active');
        }
    }
}

// Handle key up (remove visual feedback)
function handleKeyUp(e) {
    const keyId = getKeyIdForChar(e.key);
    if (keyId) {
        const keyElement = document.getElementById(keyId);
        if (keyElement) {
            keyElement.classList.remove('active');
        }
    }
}

// Update statistics display
function updateStats() {
    if (!gameState.startTime) {
        document.getElementById('wpm').textContent = '0';
        document.getElementById('accuracy').textContent = '100%';
        return;
    }

    const timeElapsed = (Date.now() - gameState.startTime) / 1000 / 60; // minutes
    const trimmed = gameState.typedText.trim();
    const wordsTyped = trimmed.length > 0 ? trimmed.split(/\s+/).length : 0;
    const wpm = timeElapsed > 0 && wordsTyped > 0 ? Math.round(wordsTyped / timeElapsed) : 0;

    const attempts = gameState.correctChars + gameState.errors;
    const accuracy = attempts > 0
        ? Math.round((gameState.correctChars / attempts) * 100)
        : 100;

    document.getElementById('wpm').textContent = wpm;
    document.getElementById('accuracy').textContent = accuracy + '%';
    document.getElementById('current-level').textContent = gameState.currentLevel;
}

// Update progress bar
function updateProgress() {
    const progress = (gameState.typedText.length / gameState.currentText.length) * 100;
    gameState.levelProgress = progress;
    document.getElementById('progress-fill').style.width = progress + '%';
}

// Complete level
function completeLevel() {
    const level = levels.find(l => l.id === gameState.currentLevel);
    if (!level) return;

    const difficulty = gameState.difficulty || 'medium';
    const settings = getDifficultySettings(difficulty);
    const requirements = gameState.effectiveRequirements || getEffectiveRequirements(level, settings);

    const timeElapsed = (Date.now() - gameState.startTime) / 1000 / 60;
    const trimmed = gameState.typedText.trim();
    const wordsTyped = trimmed.length > 0 ? trimmed.split(/\s+/).length : 0;
    const wpm = timeElapsed > 0 && wordsTyped > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    const attempts = gameState.correctChars + gameState.errors;
    const accuracy = attempts > 0
        ? Math.round((gameState.correctChars / attempts) * 100)
        : 100;

    // Disable input
    const input = document.getElementById('typing-input');
    input.disabled = true;
    input.classList.add('completed');

    // Save level stats for the current difficulty
    const stats = getOrCreateLevelStats(gameState.currentLevel, difficulty);
    stats.attempts += 1;
    stats.bestWPM = Math.max(stats.bestWPM, wpm);
    stats.bestAccuracy = Math.max(stats.bestAccuracy, accuracy);

    // Update overall stats
    userProgress.totalWPM = wpm;
    userProgress.totalAccuracy = accuracy;

    // Check if requirements met
    const requirementsMet = wpm >= requirements.minWPM && accuracy >= requirements.minAccuracy;
    if (requirementsMet) {
        stats.completed = true;
    }

    // Show completion message
    showCompletionMessage(wpm, accuracy, requirementsMet, level, requirements, settings.label);

    if (requirementsMet) {
        // Unlock next level
        const nextLevel = gameState.currentLevel + 1;
        if (nextLevel <= levels.length) {
            unlockLevel(nextLevel, difficulty);
        }
    }

    saveProgress();
    renderLevels();
    renderDifficultyControls();

    // Show appropriate buttons
    if (requirementsMet) {
        // Unlock next level if it exists
        const nextLevel = gameState.currentLevel + 1;
        if (nextLevel <= levels.length) {
            document.getElementById('next-level-btn').style.display = 'inline-block';
            document.getElementById('next-level-btn').textContent = `Next Level → (Level ${nextLevel})`;
        } else {
            // User completed all levels!
            document.getElementById('next-level-btn').style.display = 'none';
        }
    } else {
        document.getElementById('next-level-btn').style.display = 'none';
    }
    
    // Always show practice button
    document.getElementById('practice-btn').style.display = 'inline-block';
}

// Show completion message
function showCompletionMessage(wpm, accuracy, requirementsMet, level, requirements, difficultyLabel) {
    const completionMessage = document.getElementById('completion-message');
    const completionWPM = document.getElementById('completion-wpm');
    const completionAccuracy = document.getElementById('completion-accuracy');
    const completionTitle = document.getElementById('completion-title');
    const completionStatus = document.getElementById('completion-status');

    const label = difficultyLabel || 'Current';

    completionWPM.textContent = wpm;
    completionAccuracy.textContent = accuracy + '%';
    
    completionMessage.style.display = 'block';

    if (requirementsMet) {
        const nextLevel = gameState.currentLevel + 1;
        if (nextLevel <= levels.length) {
            completionTitle.textContent = '🎉 Goal Achieved!';
            completionStatus.textContent = `You met the ${label} goal (WPM ≥ ${requirements.minWPM}, Accuracy ≥ ${requirements.minAccuracy}%). Click "Next Level →" to continue!`;
        } else {
            completionTitle.textContent = '🏆 Congratulations! All Levels Completed!';
            completionStatus.textContent = `You've mastered all ${levels.length} levels on ${label} difficulty! Keep practicing to maintain your skills.`;
        }
        completionStatus.className = 'completion-status success';
    } else {
        completionTitle.textContent = 'Exercise Complete!';
        completionStatus.textContent = `Keep going! You need WPM ≥ ${requirements.minWPM} and Accuracy ≥ ${requirements.minAccuracy}% to unlock the next level on ${label}.`;
        completionStatus.className = 'completion-status warning';
    }
}

// Render level selector
function renderLevels() {
    const levelsContainer = document.getElementById('levels-list');
    if (!levelsContainer) return;

    levelsContainer.innerHTML = '';

    const difficulty = gameState.difficulty || 'medium';
    const unlocked = new Set(getUnlockedLevels(difficulty));

    levels.forEach(level => {
        const levelCard = document.createElement('div');
        const statsByDifficulty = (userProgress.levelStats[level.id] || {})[difficulty];

        const isUnlocked = unlocked.has(level.id);
        const isActive = gameState.currentLevel === level.id;
        const completed = statsByDifficulty && statsByDifficulty.completed;

        levelCard.className = 'level-card';
        if (!isUnlocked) levelCard.classList.add('locked');
        if (isActive) levelCard.classList.add('active');
        if (completed) levelCard.classList.add('completed');

        const statsHtml = completed ? `
                <div class="level-stats">
                    Best: ${statsByDifficulty.bestWPM} WPM<br>
                    ${statsByDifficulty.bestAccuracy}% Accuracy
                </div>
            ` : '';

        levelCard.innerHTML = `
            <h4>Level ${level.id}</h4>
            <p>${level.title}</p>
            ${statsHtml}
        `;

        if (isUnlocked) {
            levelCard.addEventListener('click', () => startLevel(level.id));
        }

        levelsContainer.appendChild(levelCard);
    });
}

function renderDifficultyControls() {
    const buttons = document.querySelectorAll('.difficulty-btn');
    if (!buttons.length) return;

    buttons.forEach(btn => {
        const difficulty = btn.dataset.difficulty;
        const isActive = difficulty === gameState.difficulty;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
}

function setDifficulty(difficulty) {
    if (!DIFFICULTIES[difficulty]) {
        return;
    }

    if (gameState.difficulty === difficulty) {
        return;
    }

    gameState.difficulty = difficulty;
    localStorage.setItem('typingGameDifficulty', difficulty);
    gameState.difficultySettings = getDifficultySettings(difficulty);

    let targetLevel = getLastLevel(difficulty);
    if (!isLevelUnlocked(targetLevel, difficulty)) {
        targetLevel = getHighestUnlockedLevel(difficulty);
    }
    gameState.currentLevel = targetLevel;
    setLastLevel(difficulty, targetLevel);
    saveProgress();

    renderDifficultyControls();
    renderLevels();
    startLevel(gameState.currentLevel);
}

// Update UI with current progress
function updateUI() {
    document.getElementById('current-level').textContent = gameState.currentLevel;
    renderDifficultyControls();
}

// Initialize game when page loads
window.addEventListener('DOMContentLoaded', init);

