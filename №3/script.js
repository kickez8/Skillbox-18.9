// ===========================================
// 1. ДАННЫЕ И КОНСТАНТЫ
// ===========================================
const CAT_IMAGES = [
    'https://images.unsplash.com/photo-1514888286974-6d03bde4ba14?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=300&h=200&fit=crop'
];

const DOG_IMAGES = [
    'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=200&fit=crop'
];

// ===========================================
// 2. ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ DOM
// ===========================================
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const statusMessage = document.getElementById('statusMessage');
const catsContainer = document.getElementById('catsContainer');
const dogsContainer = document.getElementById('dogsContainer');
const catsSection = document.getElementById('catsSection');
const dogsSection = document.getElementById('dogsSection');
const catProgress = document.getElementById('catProgress');
const dogProgress = document.getElementById('dogProgress');
const catTimer = document.getElementById('catTimer');
const dogTimer = document.getElementById('dogTimer');
const totalTime = document.getElementById('totalTime');
const loadedCount = document.getElementById('loadedCount');
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');

// ===========================================
// 3. ФУНКЦИИ, ИМИТИРУЮЩИЕ ЗАПРОСЫ (ПО ЗАДАНИЮ)
// ===========================================

/**
 * Функция 1: Загрузка изображений кошек
 * Возвращает Promise с массивом URL изображений
 * Время выполнения: случайное от 2 до 5 секунд
 */
function loadCatImages() {
    return new Promise((resolve) => {
        // Генерируем случайное время от 2000 до 5000 мс
        const loadTime = 2000 + Math.random() * 3000;
        const roundedTime = Math.round(loadTime / 100) * 100; // Округляем до 100 мс
        
        console.log(`🐱 Загрузка кошек начнется через ${(roundedTime/1000).toFixed(1)} секунд`);
        
        setTimeout(() => {
            resolve({
                type: 'cats',
                images: CAT_IMAGES,
                loadTime: roundedTime
            });
        }, roundedTime);
    });
}

/**
 * Функция 2: Загрузка изображений собак
 * Возвращает Promise с массивом URL изображений
 * Время выполнения: случайное от 2 до 5 секунд
 */
function loadDogImages() {
    return new Promise((resolve) => {
        // Генерируем случайное время от 2000 до 5000 мс
        const loadTime = 2000 + Math.random() * 3000;
        const roundedTime = Math.round(loadTime / 100) * 100; // Округляем до 100 мс
        
        console.log(`🐶 Загрузка собак начнется через ${(roundedTime/1000).toFixed(1)} секунд`);
        
        setTimeout(() => {
            resolve({
                type: 'dogs',
                images: DOG_IMAGES,
                loadTime: roundedTime
            });
        }, roundedTime);
    });
}

// ===========================================
// 4. ФУНКЦИЯ PROGRESS BAR (ПО ЗАДАНИЮ)
// ===========================================

/**
 * Функция для отображения прогресс-бара
 * @param {number} totalTime - Общее время загрузки в миллисекундах
 * @param {string} progressBarId - ID элемента progress bar
 * @param {string} timerId - ID элемента таймера
 * @param {string} statusText - Текст статуса
 * @param {Function} onComplete - Callback при завершении
 * @returns {Promise} Promise, который резолвится при завершении
 */
function progress(totalTime, progressBarId, timerId, statusText, onComplete) {
    return new Promise((resolve) => {
        const progressBar = document.getElementById(progressBarId);
        const timerElement = document.getElementById(timerId);
        
        let startTime = Date.now();
        let elapsedTime = 0;
        let progressPercent = 0;
        
        // Обновляем статус
        statusMessage.textContent = statusText;
        
        // Запускаем анимацию прогресс-бара
        const interval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            progressPercent = Math.min((elapsedTime / totalTime) * 100, 100);
            
            // Обновляем прогресс-бар
            progressBar.style.width = `${progressPercent}%`;
            
            // Обновляем таймер
            const currentSec = (elapsedTime / 1000).toFixed(1);
            const totalSec = (totalTime / 1000).toFixed(1);
            timerElement.textContent = `${currentSec}с / ${totalSec}с`;
            
            // Если время вышло
            if (elapsedTime >= totalTime) {
                clearInterval(interval);
                progressBar.style.width = '100%';
                timerElement.textContent = `${totalSec}с / ${totalSec}с`;
                
                // Вызываем callback и резолвим промис
                if (onComplete) onComplete();
                resolve();
            }
        }, 50); // Обновляем каждые 50 мс для плавности
    });
}

// ===========================================
// 5. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ===========================================

/**
 * Отображение изображений в контейнере
 */
function displayImages(images, containerId, title) {
    const container = document.getElementById(containerId);
    container.innerHTML = images.map((url, index) => `
        <div class="image-card">
            <img src="${url}" alt="${title} ${index + 1}" loading="lazy">
            <div class="image-info">${title} ${index + 1}</div>
        </div>
    `).join('');
}

/**
 * Сброс состояния
 */
function resetState() {
    // Сбрасываем прогресс-бары
    catProgress.style.width = '0%';
    dogProgress.style.width = '0%';
    
    // Сбрасываем таймеры
    catTimer.textContent = '0.0с / 0.0с';
    dogTimer.textContent = '0.0с / 0.0с';
    
    // Скрываем изображения
    catsSection.style.display = 'none';
    dogsSection.style.display = 'none';
    
    // Очищаем контейнеры
    catsContainer.innerHTML = '';
    dogsContainer.innerHTML = '';
    
    // Сбрасываем статистику
    totalTime.textContent = '0.0с';
    loadedCount.textContent = '0';
    
    // Сбрасываем индикаторы шагов
    step1.className = 'step';
    step2.className = 'step';
    
    // Обновляем статус
    statusMessage.textContent = 'Готово к новой загрузке';
    
    // Активируем кнопку старта
    startBtn.disabled = false;
    startBtn.textContent = '🚀 Начать загрузку';
    resetBtn.disabled = true;
}

/**
 * Обновление статистики
 */
function updateStats(time, count) {
    totalTime.textContent = `${time.toFixed(1)}с`;
    loadedCount.textContent = count;
}

// ===========================================
// 6. ОСНОВНАЯ ФУНКЦИЯ ЗАГРУЗКИ
// ===========================================

/**
 * Главная функция, которая управляет процессом загрузки
 */
async function startLoadingProcess() {
    console.log('🚀 Начало процесса загрузки...');
    
    // Блокируем кнопки
    startBtn.disabled = true;
    startBtn.textContent = '⏳ Загрузка...';
    resetBtn.disabled = true;
    
    // Сбрасываем отображение
    catsSection.style.display = 'none';
    dogsSection.style.display = 'none';
    step1.className = 'step active';
    step2.className = 'step';
    
    let totalLoadTime = 0;
    let imagesLoaded = 0;
    
    try {
        // ===========================================
        // ШАГ 1: Загрузка кошек
        // ===========================================
        console.log('📝 Шаг 1: Получение времени загрузки кошек...');
        
        // Получаем время загрузки для кошек
        const catLoadTime = 2000 + Math.random() * 3000;
        const roundedCatTime = Math.round(catLoadTime / 100) * 100;
        
        console.log(`🐱 Время загрузки кошек: ${(roundedCatTime/1000).toFixed(2)} секунд`);
        
        // Запускаем прогресс-бар для кошек
        step1.className = 'step active';
        await progress(
            roundedCatTime,
            'catProgress',
            'catTimer',
            `⏳ Загружаем изображения кошек (${(roundedCatTime/1000).toFixed(1)} сек)...`,
            null
        );
        
        // После завершения прогресс-бара запускаем реальную загрузку
        console.log('✅ Прогресс-бар для кошек завершен, начинаем загрузку...');
        step1.className = 'step completed';
        
        const catResult = await loadCatImages();
        displayImages(catResult.images, 'catsContainer', 'Кошка');
        catsSection.style.display = 'block';
        
        imagesLoaded += catResult.images.length;
        totalLoadTime += catResult.loadTime;
        updateStats(totalLoadTime / 1000, imagesLoaded);
        
        statusMessage.textContent = `✅ Кошки загружены! (${(catResult.loadTime/1000).toFixed(1)} сек)`;
        
        // ===========================================
        // ШАГ 2: Загрузка собак
        // ===========================================
        console.log('📝 Шаг 2: Получение времени загрузки собак...');
        
        // Получаем время загрузки для собак
        const dogLoadTime = 2000 + Math.random() * 3000;
        const roundedDogTime = Math.round(dogLoadTime / 100) * 100;
        
        console.log(`🐶 Время загрузки собак: ${(roundedDogTime/1000).toFixed(2)} секунд`);
        
        // Небольшая пауза между загрузками
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Запускаем прогресс-бар для собак
        step2.className = 'step active';
        await progress(
            roundedDogTime,
            'dogProgress',
            'dogTimer',
            `⏳ Загружаем изображения собак (${(roundedDogTime/1000).toFixed(1)} сек)...`,
            null
        );
        
        // После завершения прогресс-бара запускаем реальную загрузку
        console.log('✅ Прогресс-бар для собак завершен, начинаем загрузку...');
        step2.className = 'step completed';
        
        const dogResult = await loadDogImages();
        displayImages(dogResult.images, 'dogsContainer', 'Собака');
        dogsSection.style.display = 'block';
        
        imagesLoaded += dogResult.images.length;
        totalLoadTime += dogResult.loadTime;
        updateStats(totalLoadTime / 1000, imagesLoaded);
        
        statusMessage.textContent = `🎉 Все изображения загружены! Общее время: ${(totalLoadTime/1000).toFixed(1)} сек`;
        
        console.log(`✅ Все загружено! Всего изображений: ${imagesLoaded}, Общее время: ${(totalLoadTime/1000).toFixed(2)} сек`);
        
    } catch (error) {
        console.error('❌ Ошибка при загрузке:', error);
        statusMessage.textContent = `❌ Ошибка: ${error.message}`;
    } finally {
        // Активируем кнопку сброса
        resetBtn.disabled = false;
    }
}

// ===========================================
// 7. ОБРАБОТЧИКИ СОБЫТИЙ
// ===========================================

// Кнопка "Начать загрузку"
startBtn.addEventListener('click', startLoadingProcess);

// Кнопка "Сбросить"
resetBtn.addEventListener('click', resetState);

// ===========================================
// 8. ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// ===========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 Страница загружена!');
    console.log('ℹ️  Нажмите "Начать загрузку" для последовательной загрузки изображений');
    console.log('ℹ️  Каждая загрузка занимает случайное время от 2 до 5 секунд');
    console.log('ℹ️  Прогресс-бары работают независимо друг от друга');
    
    // Устанавливаем начальное состояние
    resetState();
});