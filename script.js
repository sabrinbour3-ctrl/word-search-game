// script.js

// 1. تحديد الكلمات اللي خاص اللاعب يلقاها (يمكن تغيير هذه الكلمات)
const wordsToFind = [
    "CODE",
    "HTML",
    "CSS",
    "SCRIPT",
    "GAME",
    "APPLE",
    "MACBOOK"
];

// 2. تحديد حجم الشبكة (مثلاً: شبكة 10 حروف في 10 حروف)
const GRID_SIZE = 10;

// 3. تحديد العناصر الأساسية من ملف index.html
const gridElement = document.getElementById('word-search-grid');
const listElement = document.getElementById('word-list');

// 4. مصفوفات لتخزين حالة اللعبة
let grid = [];             // هادي هي المصفوفة لي غادي تكون فيها الحروف ديال اللعبة
let foundWords = [];       // لتخزين الكلمات لي تم إيجادها

// -----------------------------------------------------
// الدوال (Functions) الأساسية:
// -----------------------------------------------------

// الدالة الأولى: باش كنعرضو الكلمات المستهدفة في القائمة
function displayWordList() {
    listElement.innerHTML = ''; // مسح أي شيء قديم
    wordsToFind.forEach(word => {
        const listItem = document.createElement('li');
        listItem.textContent = word;
        listItem.id = 'word-' + word; // كنعطيوها ID باش نلونوها من بعد
        listElement.appendChild(listItem);
    });
}


// الدالة الرئيسية: باش كتبدأ اللعبة
function initializeGame() {
    // 1. عرض الكلمات المطلوبة في القائمة
    displayWordList();

    // 2. هنا غادي تجي الدالة لي كتبني الشبكة (BuildGrid) لي غانكتبوها من بعد
    // buildGrid();
    
    // 3. هنا غادي تجي الدالة لي كتنظم التفاعل مع المستخدم (SetupListeners)
    // setupInteractionListeners();

    console.log("تم تهيئة اللعبة بنجاح! ننتقل لبناء الشبكة.");
}
initializeGame();
// دالة مساعدة: كتجيب حرف عشوائي (A-Z) لملء الفراغات
function getRandomLetter() {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return alphabet[Math.floor(Math.random() * alphabet.length)];
}

// الدالة الرئيسية: كتعمر الشبكة بالكلمات والحروف العشوائية
function buildGrid() {
    // 1. تهيئة الشبكة (grid) كمصفوفة فارغة
    grid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(null));

    // 2. وضع الكلمات في الشبكة (هذا الجزء هو اللي فيه المنطق المعقد)
    wordsToFind.forEach(word => {
        let placed = false;
        // كنحاولو نوضعو الكلمة حتى نلقاو بلاصة مناسبة
        while (!placed) {
            // كنزيدو الكلمة باش يكونو الحروف كبار (مثلا: 'CODE' عوض 'code')
            const upperWord = word.toUpperCase(); 

            // اختيار اتجاه عشوائي (0: أفقي, 1: عمودي)
            const direction = Math.floor(Math.random() * 2); 
            
            // تحديد نقطة بداية عشوائية
            let row = Math.floor(Math.random() * GRID_SIZE);
            let col = Math.floor(Math.random() * GRID_SIZE);

            // كنحسبو واش الكلمة غاتقدر تدخل فالبلاصة لي اختارينا
            let canPlace = true;
            if (direction === 0) { // أفقي
                if (col + upperWord.length > GRID_SIZE) {
                    canPlace = false; // الكلمة كتخرج من الإطار
                } else {
                    for (let i = 0; i < upperWord.length; i++) {
                        // كنتاكدو بلي الخانة خاوية أو فيها نفس الحرف
                        if (grid[row][col + i] !== null && grid[row][col + i] !== upperWord[i]) {
                            canPlace = false;
                            break;
                        }
                    }
                }
            } else { // عمودي
                if (row + upperWord.length > GRID_SIZE) {
                    canPlace = false; // الكلمة كتخرج من الإطار
                } else {
                    for (let i = 0; i < upperWord.length; i++) {
                        // كنتاكدو بلي الخانة خاوية أو فيها نفس الحرف
                        if (grid[row + i][col] !== null && grid[row + i][col] !== upperWord[i]) {
                            canPlace = false;
                            break;
                        }
                    }
                }
            }
            
            // إذا كانت البلاصة مزيانة: كنوضعو الكلمة
            if (canPlace) {
                if (direction === 0) { // أفقي
                    for (let i = 0; i < upperWord.length; i++) {
                        grid[row][col + i] = upperWord[i];
                    }
                } else { // عمودي
                    for (let i = 0; i < upperWord.length; i++) {
                        grid[row + i][col] = upperWord[i];
                    }
                }
                placed = true;
            }
        }
    });

    // 3. ملء الفراغات بالحروف العشوائية
    for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
            if (grid[r][c] === null) {
                grid[r][c] = getRandomLetter();
            }
        }
    }

    // 4. عرض الشبكة النهائية في HTML
    renderGrid(); 
}

// دالة مساعدة: كتعرض المصفوفة ديال الحروف في الصفحة ديالنا
function renderGrid() {
    gridElement.innerHTML = ''; // مسح أي شيء قديم
    
    // هاد التنسيق كيتأكد بلي الشبكة كتشد مساحة متساوية لكل حرف
    gridElement.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`; 

    for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
            const cell = document.createElement('div');
            cell.textContent = grid[r][c]; // الحرف
            cell.className = 'grid-cell'; // اسم الكلاس ديال التصميم
            
            // كنعطيوها معلومات باش نستعملوهم من بعد في التفاعل مع المستخدم
            cell.dataset.row = r;
            cell.dataset.col = c;
            
            gridElement.appendChild(cell);
        }
    }
}
// ... (المتغيرات لي كتبتيها قبل)
let grid = [];
let foundWords = [];

// 5. متغيرات لتتبع حالة الاختيار ديال المستخدم
let isSelecting = false; // واش المستخدم ضاغط وجارّ
let startCell = null;    // الخلية (الحرف) لي بدأ منها الاختيار
let endCell = null;      // الخلية لي سالا فيها الاختيار
let currentSelection = []; // الحروف لي تم اختيارها حالياً
// ...
function initializeGame() {
    // 1. عرض الكلمات المطلوبة في القائمة
    displayWordList();

    // 2. تفعيل دالة بناء الشبكة
    buildGrid(); 

    // 3. تفعيل دالة التفاعل مع المستخدم ⬅️ تأكدي أن هذه السطر أصبح هكذا
    setupInteractionListeners(); 

    console.log("تم تهيئة اللعبة بنجاح! ننتقل لبناء الشبكة.");
}
// ...
// -----------------------------------------------------
// الدوال ديال التفاعل مع المستخدم (Mouse/Touch Events)
// -----------------------------------------------------

function setupInteractionListeners() {
    // كنجيبو جميع الخلايا (الحروف) ديال الشبكة
    const cells = gridElement.querySelectorAll('.grid-cell');
    
    // كنربطو الأحداث (Events) مع جميع الخلايا
    cells.forEach(cell => {
        // للضغط بالزر الأيسر أو اللمس على الهاتف
        cell.addEventListener('mousedown', handleSelectionStart);
        cell.addEventListener('touchstart', handleSelectionStart); 

        // للجر (Swipe)
        cell.addEventListener('mouseover', handleSelectionMove);
        cell.addEventListener('touchmove', handleSelectionMove);

        // لرفع اليد/الإصبع (نهاية الاختيار)
        cell.addEventListener('mouseup', handleSelectionEnd);
        cell.addEventListener('touchend', handleSelectionEnd);
    });

    // مهم: إذا خرج المستخدم من الشبكة وهو ضاغط، خاص اللعبة توقف الاختيار
    gridElement.addEventListener('mouseleave', () => {
        if (isSelecting) {
            handleSelectionEnd();
        }
    });
}

function handleSelectionStart(event) {
    // كنمحي الاختيار القديم والتلوين القديم
    clearSelection(); 
    
    // كنأكدو أن المستخدم بدأ الاختيار
    isSelecting = true;
    
    // كنحتفظو بالخلية لي بدأ منها الاختيار
    startCell = event.target.closest('.grid-cell');
    if (!startCell) return; // تأكد من أننا ضغطنا على خلية
    
    // كنضيفو الخلية لي بدأنا منها للاختيار الحالي وكنلونوها
    currentSelection.push(startCell);
    startCell.classList.add('highlight');

    // منع المتصفح من القيام بأي إجراء تلقائي أثناء الجر
    event.preventDefault(); 
}

function handleSelectionMove(event) {
    // إذا ما كناش في حالة اختيار (ماشي ضاغطين)، كنوقفو الدالة
    if (!isSelecting) return;
    
    // كنحددو الخلية الجديدة لي داز عليها المؤشر أو الإصبع
    let cell;
    // كنفحصو واش الحدث هو لمس (touch) أو فأرة (mouse)
    if (event.touches) {
        // إذا كان لمس، كنحسبو إحداثيات اللمس
        const touch = event.touches[0];
        cell = document.elementFromPoint(touch.clientX, touch.clientY);
    } else {
        cell = event.target.closest('.grid-cell');
    }
    
    // إذا كانت نفس الخلية، أو ماشي خلية، كنوقفو
    if (!cell || cell === currentSelection[currentSelection.length - 1]) return;
    
    // هاد الجزء كيتأكد أن الاختيار كيتم في خط مستقيم (أفقي، عمودي، أو مائل)
    if (startCell && cell) {
        const startRow = parseInt(startCell.dataset.row);
        const startCol = parseInt(startCell.dataset.col);
        const newRow = parseInt(cell.dataset.row);
        const newCol = parseInt(cell.dataset.col);

        // الفرق بين الصفوف والأعمدة
        const dRow = Math.abs(startRow - newRow);
        const dCol = Math.abs(startCol - newCol);

        // إذا كان الاختيار ماشي أفقي (dRow == 0) أو عمودي (dCol == 0) أو مائل (dRow == dCol)
        if (dRow !== 0 && dCol !== 0 && dRow !== dCol) {
            return; // كنوقفو الجر إذا كان الاتجاه عشوائي
        }
    }

    // كنضيفو الخلية الجديدة للاختيار وكنلونوها
    if (cell.classList.contains('grid-cell')) {
        cell.classList.add('highlight');
        currentSelection.push(cell);
    }
    
    event.preventDefault();
}

function handleSelectionEnd() {
    // كنأكدو أن الاختيار سالا
    isSelecting = false;
    
    // كنحتفظو بالخلية لي سالا فيها الاختيار
    endCell = currentSelection[currentSelection.length - 1];
    
    if (startCell && endCell && currentSelection.length > 1) {
        // إذا كان الاختيار صحيح، كنتحققو من الكلمة
        checkWord(); 
    }
    
    // كنمسحو كلشي باش نوجدو للاختيار الجاي
    clearSelection();
}

function clearSelection() {
    // مسح التلوين من جميع الخلايا
    document.querySelectorAll('.highlight').forEach(cell => {
        cell.classList.remove('highlight');
    });
    // إعادة تعيين متغيرات الاختيار
    currentSelection = [];
    startCell = null;
    endCell = null;
}

// -----------------------------------------------------
// دالة التحقق من الكلمة
// -----------------------------------------------------
function checkWord() {
    // 1. تجميع الحروف المختارة
    let selectedWord = "";
    currentSelection.forEach(cell => {
        selectedWord += cell.textContent.trim();
    });

    // 2. التحقق من الكلمات المستهدفة (وكنتأكدو من العكس ديال الكلمة حيت ممكن تكون مقلوبة)
    const reversedWord = selectedWord.split('').reverse().join('');
    
    const isFound = wordsToFind.includes(selectedWord) || wordsToFind.includes(reversedWord);

    if (isFound) {
        // إذا كانت الكلمة صحيحة:
        // أ. كنلونوها بلون ديال النجاح
        currentSelection.forEach(cell => {
            cell.classList.add('found'); 
        });
        
        // ب. كنلونوها في قائمة الكلمات المطلوبة
        const wordElement = document.getElementById('word-' + (wordsToFind.includes(selectedWord) ? selectedWord : reversedWord));
        if (wordElement) {
            wordElement.classList.add('word-found');
        }

        // ج. كنضيفوها لقائمة الكلمات لي تم إيجادها
        const correctWord = wordsToFind.includes(selectedWord) ? selectedWord : reversedWord;
        foundWords.push(correctWord);

        // د. كنأكدو واش سالينا اللعبة
        if (foundWords.length === wordsToFind.length) {
            alert("مبروك! لقد قمت بحل اللغز بالكامل!");
        }
    }
}
/* style.css (الزيادة في نهاية الملف) */

/* تنسيق كل خلية (مربع) */
.grid-cell {
    border: 1px solid #eee;
    padding: 8px;
    font-size: 1.2em;
    font-weight: bold;
    cursor: pointer;
    user-select: none; /* مهم باش ما يحددش النص بشكل تلقائي */
    display: flex;
    justify-content: center;
    align-items: center;
}

/* التلوين عند الاختيار (الجر/Swipe) */
.highlight {
    background-color: #ffd700; /* لون أصفر */
    color: #333;
    transition: background-color 0.1s;
}

/* التلوين عند إيجاد الكلمة الصحيحة */
.found {
    background-color: #4CAF50; /* لون أخضر */
    color: white;
    font-style: italic;
    transition: background-color 0.5s;
}

/* تلوين الكلمات في القائمة عند إيجادها */
.word-found {
    text-decoration: line-through; /* كنشطبو عليها */
    color: #4CAF50 !important;
    font-weight: normal;
}
