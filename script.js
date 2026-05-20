// Полная и выверенная база данных вопросов (Вариант 1)
const variant1Questions = [
    {
        question: "Какой тип графики описывается математическими формулами и не теряет качества при масштабировании?",
        options: ["Растровая", "Фрактальная", "Векторная", "Текстурная", "Пиксельная"],
        correct: 2, // Векторная
        explanation: "Векторная графика основана на математических описаниях геометрических объектов (точек, линий, сплайнов) и идеально масштабируется без потери качества."
    },
    {
        question: "Какая библиотека является стандартом для работы с 2D-графикой в языке Python?",
        options: ["NumPy", "Pillow (PIL)", "Requests", "Pandas", "Math"],
        correct: 1, // Pillow (PIL)
        explanation: "Библиотека Pillow (форк PIL) — это основной стандартный инструмент в Python для обработки растровых изображений."
    },
    {
        question: "В программе Blender для переключения между объектным режимом и режимом редактирования (Edit Mode) используется клавиша:",
        options: ["Shift", "Ctrl", "Alt", "Tab", "Space"],
        correct: 3, // Tab
        explanation: "Клавиша Tab — это главная горячая клавиша в Blender для быстрого переключения контекста между Object Mode и Edit Mode."
    },
    {
        question: "Какое расширение файла является стандартным для проектов в среде Blender?",
        options: [".fbx", ".obj", ".blend", ".exe", ".stl"],
        correct: 2, // .blend
        explanation: "Родным форматом сохранения всех сцен, мешей и настроек в Blender является файл с расширением .blend."
    },
    {
        question: "Что такое «фреймворк» (Framework) в контексте разработки мультимедиа?",
        options: [
            "Формат сжатия видео",
            "Готовая структура или библиотека для ускорения разработки ПО",
            "Инструмент для обрезки фотографий",
            "Тип оперативной памяти",
            "Метод создания 3D-моделей из облака точек"
        ],
        correct: 1, // Готовая структура...
        explanation: "Фреймворк предоставляет готовую архитектурную основу и набор инструментов, значительно ускоряя интеграцию кода и разработку."
    },
    {
        question: "Какая программа лучше всего подходит для создания UI/UX дизайна и прототипов интерфейсов?",
        options: ["CorelDRAW", "Blender", "Figma", "MS Access", "Notepad++"],
        correct: 2, // Figma
        explanation: "Figma — это лидирующий векторный онлайн-инструмент для проектирования интерфейсов, создания интерактивных прототипов и UI/UX систем."
    },
    {
        question: "Процесс превращения 3D-сцены в финальное 2D-изображение или видеоролик называется:",
        options: ["Моделирование", "Текстурирование", "Рендеринг", "Скульптуринг", "Риггинг"],
        correct: 2, // Рендеринг
        explanation: "Рендеринг (или визуализация) — это финальный этап генерации плоского изображения на основе построенной 3D-сцены."
    },
    {
        question: "В растровой графике минимаческим элементом изображения является:",
        options: ["Линия", "Узел", "Пиксель", "Вектор", "Слой"],
        correct: 2, // Пиксель
        explanation: "Растровое изображение представляет собой прямоугольную матрицу, состоящую из неделимых точек цвета — пикселей."
    },
    {
        question: "Какая цветовая модель используется преимущественно для подготовки макетов к печати (полиграфии)?",
        options: ["RGB", "HSL", "CMYK", "HEX", "Grayscale"],
        correct: 2, // CMYK
        explanation: "В полиграфии применяется субтрактивная модель CMYK (Cyan, Magenta, Yellow, Key/Black), описывающая смешение реальных физических красок."
    },
    {
        question: "Что в анимации означает термин «Ключевой кадр» (Keyframe)?",
        options: [
            "Самый длинный кадр в видео",
            "Кадр, определяющий начальное или конечное состояние параметра",
            "Кадр, который нельзя удалить",
            "Скрытый кадр с метаданными",
            "Первый кадр любой анимации"
        ],
        correct: 1, // Кадр, определяющий...
        explanation: "Ключевые кадры фиксируют опорные состояния объекта в определенные моменты времени. Промежуточную анимацию между ними просчитывает компьютер."
    },
    {
        question: "Какая библиотека в JavaScript часто используется для создания сложной 3D-графики в браузере (WebGL)?",
        options: ["React", "jQuery", "Three.js", "Bootstrap", "Angular"],
        correct: 2, // Three.js
        explanation: "Three.js — это мощная JavaScript-библиотека, упрощающая низкоуровневую работу с WebGL для отображения интерактивного 3D в вебе."
    },
    {
        question: "Как называется процесс наложения изображения (карты) на поверхность 3D-объекта?",
        options: ["Импорт", "Текстурирование", "Группировка", "Экспорт", "Масштабирование"],
        correct: 1, // Текстурирование
        explanation: "Текстурирование — этап, на котором полигональной сетке модели назначаются карты цвета, рельефа и других оптических свойств материалов."
    },
    {
        question: "Какой формат изображений поддерживает прозрачность и при этом является растровым?",
        options: ["JPG", "BMP", "PNG", "SVG", "GIF (без анимации)"],
        correct: 2, // PNG
        explanation: "PNG — популярный растровый формат сжатия без потерь, поддерживающий полноценный альфа-канал прозрачности."
    },
    {
        question: "Что такое «FPS» в контексте видео и анимации?",
        options: [
            "Формат хранения звука",
            "Количество кадров в секунду",
            "Скорость передачи данных по сети",
            "Размер файла в мегабайтах",
            "Программное обеспечение для отрисовки"
        ],
        correct: 1, // Количество кадров в секунду
        explanation: "FPS (Frames Per Second) определяет кадровую частоту — число сменяемых кадров в единицу времени для создания иллюзии движения."
    },
    {
        question: "Для быстрого перемещения (Grab/Move) объекта в Blender используется горячая клавиша:",
        options: ["R", "S", "G", "E", "X"],
        correct: 2, // G
        explanation: "Горячая клавиша G запускает режим трансформации Grab (свободное перемещение выделенного объекта или геометрии)."
    },
    {
        question: "Какой инструмент в графических редакторах позволяет копировать цвет с одного объекта на другой?",
        options: ["Карандаш", "Заливка", "Пипетка", "Ластик", "Градиент"],
        correct: 2, // Пипетка
        explanation: "Инструмент 'Пипетка' (Eyedropper) берет пробу цвета из любой точки холста или интерфейса программы."
    },
    {
        question: "Что такое «Шейдер» (Shader)?",
        options: [
            "Программа, определяющая окончательный вид поверхности объекта (цвет, свет, блеск)",
            "Тип компьютерного вируса",
            "Инструмент для рисования теней в CorelDRAW",
            "Метод сохранения файлов в облако",
            "Устройство для ввода графической информации"
        ],
        correct: 0, // Программа, определяющая...
        explanation: "Шейдер — это специализированный скрипт, выполняемый видеокартой, для вычисления параметров пикселей поверхности (освещение, отражения)."
    },
    {
        question: "Какая технология используется для создания анимации на веб-страницах с помощью кода?",
        options: ["HTML5 Canvas и CSS3", "SQL", "MS Access Forms", "C++ (стандартная библиотека)", "BIOS"],
        correct: 0, // HTML5 Canvas и CSS3
        explanation: "Для анимации интерфейсов в вебе используются каскадные таблицы стилей CSS3 и элемент рисования Canvas с интерактивным JS."
    },
    {
        question: "Для пропорционального изменения размера объекта в Blender используется клавиша:",
        options: ["P", "S (Scale)", "M", "Shift + D", "Ctrl + Z"],
        correct: 1, // S (Scale)
        explanation: "Клавиша S (Scale) отвечает за интерактивное масштабирование объектов или элементов меша."
    },
    {
        question: "Какой из перечисленных форматов является векторным?",
        options: ["TIFF", "PNG", "SVG", "JPEG", "PSD"],
        correct: 2, // SVG
        explanation: "SVG (Scalable Vector Graphics) — двухмерный векторный формат, описываемый языком разметки XML, используемый в веб-разработке."
    },
    {
        question: "В Figma «Компоненты» используются для:",
        options: [
            "Обработки фотографий",
            "Создания повторяющихся элементов интерфейса, которыми легко управлять",
            "Написания программного кода на Python",
            "Монтажа видеороликов",
            "Создания 3D-персонажей"
        ],
        correct: 1, // Создания повторяющихся...
        explanation: "Компоненты — это мастер-элементы UI (кнопки, шапки), изменения в которых автоматически применяются ко всем их копиям (инстансам)."
    },
    {
        question: "Как называется процесс создания «скелета» 3D-модели для её последующей анимации?",
        options: ["Скульптуринг", "Рендеринг", "Риггинг", "Топология", "Композитинг"],
        correct: 2, // Риггинг
        explanation: "Риггинг (Rigging) — процесс настройки внутренней костной структуры (скелета) и связей для возможности последующей деформации и анимации модели."
    },
    {
        question: "Какое свойство в CSS отвечает за прозрачность элемента?",
        options: ["Visibility", "Display", "Opacity"],
        correct: 2, // Opacity
        explanation: "Свойство opacity управляет общим уровнем прозрачности элемента и его потомков, принимая дробные значения от 0.0 до 1.0."
    },
    {
        question: "Какая программа из списка является профессиональным инструментом для векторной графики?",
        options: ["Adobe Photoshop", "CorelDRAW", "Paint", "Blender", "Excel"],
        correct: 1, // CorelDRAW
        explanation: "CorelDRAW — мощный индустриальный программный пакет, ориентированный сугубо на создание и редактирование векторных иллюстраций."
    },
    {
        question: "Какой метод позволяет объединить несколько библиотек или модулей в единый программный продукт?",
        options: ["Архивация", "Интеграция", "Дефрагментация", "Форматирование", "Рендеринг"],
        correct: 1, // Интеграция
        explanation: "Интеграция программного обеспечения — это сборка, связывание и объединение различных модулей или библиотек в работоспособную единую систему."
    }
];

// Глобальные переменные состояния
let activeQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userHistory = []; // Хранение структуры: { questionObj, chosenOptionText, isCorrect }
let currentVariantName = "";

// DOM-элементы
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const modeButtons = document.querySelectorAll('.mode-btn');
const optionsContainer = document.getElementById('options-container');
const questionText = document.getElementById('question-text');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const currentModeTag = document.getElementById('current-mode-tag');

const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const homeBtn = document.getElementById('home-btn');

const scoreText = document.getElementById('score-text');
const reviewContainer = document.getElementById('review-container');

// Инициализация кликов на главном экране
modeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const variant = button.getAttribute('data-variant');
        
        if (variant === "1") {
            initQuiz([...variant1Questions], "Вариант 1");
        } else if (variant === "all") {
            // В будущем сюда можно добавлять через .concat() другие варианты
            initQuiz([...variant1Questions], "Общий тест");
        } else {
            alert(`Вариант №${variant} еще не загружен преподавателем. Пожалуйста, выберите Вариант 1 или Общий тест.`);
        }
    });
});

// Слушатели навигации
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < activeQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

restartBtn.addEventListener('click', () => {
    // Перезапуск текущего выбранного режима
    if (currentVariantName === "Вариант 1") {
        initQuiz([...variant1Questions], "Вариант 1");
    } else {
        initQuiz([...variant1Questions], "Общий тест");
    }
});

homeBtn.addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});

// Алгоритм перемешивания Фишера-Йетса
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Запуск теста
function initQuiz(questionsArray, name) {
    currentVariantName = name;
    activeQuestions = shuffle(questionsArray); // Перемешиваем сами вопросы!
    currentQuestionIndex = 0;
    score = 0;
    userHistory = [];
    
    currentModeTag.innerText = name;
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    
    showQuestion();
}

// Вывод вопроса на экран
function showQuestion() {
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
    
    const currentQ = activeQuestions[currentQuestionIndex];
    
    // Обновляем визуальный прогресс бар
    progressText.innerText = `Вопрос ${currentQuestionIndex + 1} из ${activeQuestions.length}`;
    const percent = (currentQuestionIndex / activeQuestions.length) * 100;
    progressBar.style.width = `${percent}%`;
    
    questionText.innerText = currentQ.question;
    
    // Готовим ответы: маппим их, чтобы знать где правильный, и ПЕРЕМЕШИВАЕМ варианты
    let processedOptions = currentQ.options.map((optText, index) => {
        return {
            text: optText,
            isRight: index === currentQ.correct
        };
    });
    
    shuffle(processedOptions); // Перемешиваем кнопки ответов!
    
    // Рендерим кнопки ответов на страницу
    processedOptions.forEach((option, i) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.innerText = `${String.fromCharCode(65 + i)}) ${option.text}`; // Генерирует A), B), C)...
        
        button.addEventListener('click', () => {
            // Блокируем клики по всем кнопкам текущего вопроса
            const allBtns = optionsContainer.querySelectorAll('.option-btn');
            allBtns.forEach(b => b.disabled = true);
            
            // Запоминаем выбор для итогового разбора
            userHistory.push({
                questionText: currentQ.question,
                chosenText: option.text,
                correctText: currentQ.options[currentQ.correct],
                isCorrect: option.isRight,
                explanation: currentQ.explanation
            });
            
            if (option.isRight) {
                button.classList.add('correct');
                score++;
            } else {
                button.classList.add('wrong');
                // Находим кнопку с правильным текстом и подсвечиваем её зеленым
                allBtns.forEach(b => {
                    if (b.innerText.includes(currentQ.options[currentQ.correct])) {
                        b.classList.add('correct');
                    }
                });
            }
            
            nextBtn.classList.remove('hidden');
        });
        
        optionsContainer.appendChild(button);
    });
}

// Экран результатов и интерактивная работа над ошибками
function showResults() {
    questionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    scoreText.innerText = score;
    document.querySelector('.score-total').innerText = `/ ${activeQuestions.length}`;
    
    // Динамическая оценка
    const percent = (score / activeQuestions.length) * 100;
    const commentEl = document.getElementById('result-comment');
    if (percent === 100) commentEl.innerText = "💥 Невероятно! Идеальный результат, ни единой ошибки!";
    else if (percent >= 80) commentEl.innerText = "🎉 Отличный результат! Ты прекрасно ориентируешься в теме.";
    else if (percent >= 50) commentEl.innerText = "👍 Хорошо, но есть над чем поработать. Изучи разбор ниже.";
    else commentEl.innerText = "📚 Стоит подучить теорию. Пройди тест еще раз после разбора ошибок.";

    reviewContainer.innerHTML = '';
    
    // Вывод разбора каждого вопроса
    userHistory.forEach((historyItem, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('review-item', historyItem.isCorrect ? 'no-error' : 'has-error');
        
        itemDiv.innerHTML = `
            <strong>${index + 1}. ${historyItem.questionText}</strong>
            <p class="review-item-ans">Твой ответ: <span style="font-weight:600; color: ${historyItem.isCorrect ? 'var(--success)' : 'var(--error)'}">${historyItem.chosenText}</span></p>
            ${!historyItem.isCorrect ? `<p class="review-item-ans" style="color: var(--success); font-weight:600;">Правильный ответ: ${historyItem.correctText}</p>` : ''}
            <div class="explanation">💡 Разбор: ${historyItem.explanation}</div>
        `;
        
        reviewContainer.appendChild(itemDiv);
    });
}