

let habits = [];


document.addEventListener('DOMContentLoaded', () => {
    console.log('📊 Страница аналитики загружена');
    
    loadHabitsData();
    updateAllStats();
    createCharts();
    displayAchievements();
    generateHeatmap();
    displayTopHabits();
    displayRandomQuote();
});


function loadHabitsData() {
    const savedHabits = localStorage.getItem('habits');
    if (savedHabits) {
        habits = JSON.parse(savedHabits);
    }
}


function updateAllStats() {
    const totalCompletions = habits.reduce((sum, h) => sum + h.completed, 0);
    const longestStreak = Math.max(...habits.map(h => h.streak), 0);
    const achievements = calculateAchievements();
    const activeDays = calculateActiveDays();
    
    document.getElementById('total-completions').textContent = totalCompletions;
    document.getElementById('longest-streak').textContent = longestStreak;
    document.getElementById('total-achievements').textContent = achievements.length;
    document.getElementById('active-days').textContent = activeDays;
}


function calculateActiveDays() {
    
    const uniqueDays = new Set();
    habits.forEach(habit => {
        if (habit.lastCompleted) {
            uniqueDays.add(habit.lastCompleted);
        }
    });
    return uniqueDays.size;
}


function createCharts() {
    createWeeklyChart();
    createTimeDistributionChart();
    createHabitsProgressChart();
}


function createWeeklyChart() {
    const ctx = document.getElementById('weeklyChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'],
            datasets: [{
                label: 'Выполненные привычки',
                data: [5, 6, 4, 7, 8, 6, 7],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}


function createTimeDistributionChart() {
    const ctx = document.getElementById('timeDistributionChart').getContext('2d');
    
    const timeCount = {
        morning: habits.filter(h => h.time === 'morning').length,
        afternoon: habits.filter(h => h.time === 'afternoon').length,
        evening: habits.filter(h => h.time === 'evening').length,
        anytime: habits.filter(h => h.time === 'anytime').length
    };
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Утро', 'День', 'Вечер', 'Любое время'],
            datasets: [{
                data: [timeCount.morning, timeCount.afternoon, timeCount.evening, timeCount.anytime],
                backgroundColor: [
                    '#fbbf24',
                    '#60a5fa',
                    '#a78bfa',
                    '#34d399'
                ]
            }]
        },
        options: {
            responsive: true
        }
    });
}


function createHabitsProgressChart() {
    const ctx = document.getElementById('habitsProgressChart').getContext('2d');
    
    const labels = habits.map(h => h.name);
    const data = habits.map(h => Math.round((h.completed / h.goal) * 100));
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Прогресс (%)',
                data: data,
                backgroundColor: '#6366f1'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}


function calculateAchievements() {
    const achievements = [];
    const totalCompletions = habits.reduce((sum, h) => sum + h.completed, 0);
    const longestStreak = Math.max(...habits.map(h => h.streak), 0);
    
    
    if (totalCompletions >= 1) achievements.push('first_step');
    if (totalCompletions >= 10) achievements.push('beginner');
    if (totalCompletions >= 50) achievements.push('dedicated');
    if (totalCompletions >= 100) achievements.push('master');
    
    
    if (longestStreak >= 3) achievements.push('streak_3');
    if (longestStreak >= 7) achievements.push('week_warrior');
    if (longestStreak >= 30) achievements.push('month_master');
    
    
    if (habits.length >= 5) achievements.push('habit_collector');
    if (habits.length >= 10) achievements.push('habit_master');
    
    return achievements;
}

function displayAchievements() {
    const container = document.getElementById('achievements-container');
    const unlocked = calculateAchievements();
    
    const allAchievements = [
        { id: 'first_step', icon: '🎯', name: 'Первый шаг', desc: 'Выполните первую привычку' },
        { id: 'beginner', icon: '🌟', name: 'Новичок', desc: '10 выполнений' },
        { id: 'dedicated', icon: '💪', name: 'Упорный', desc: '50 выполнений' },
        { id: 'master', icon: '👑', name: 'Мастер', desc: '100 выполнений' },
        { id: 'streak_3', icon: '🔥', name: 'Серия 3', desc: '3 дня подряд' },
        { id: 'week_warrior', icon: '⚡', name: 'Воин недели', desc: '7 дней подряд' },
        { id: 'month_master', icon: '🏆', name: 'Мастер месяца', desc: '30 дней подряд' },
        { id: 'habit_collector', icon: '📚', name: 'Коллекционер', desc: '5 привычек' },
        { id: 'habit_master', icon: '🎓', name: 'Эксперт', desc: '10 привычек' }
    ];
    
    allAchievements.forEach(ach => {
        const isUnlocked = unlocked.includes(ach.id);
        const div = document.createElement('div');
        div.className = `achievement-badge ${isUnlocked ? '' : 'locked'}`;
        div.innerHTML = `
            <div class="achievement-icon">${ach.icon}</div>
            <div class="achievement-name">${ach.name}</div>
            <div class="achievement-description">${ach.desc}</div>
        `;
        container.appendChild(div);
    });
}


function generateHeatmap() {
    const container = document.getElementById('activity-heatmap');
    
    
    for (let i = 0; i < 28; i++) {
        const cell = document.createElement('div');
        const level = Math.floor(Math.random() * 5); 
        cell.className = `heatmap-cell level-${level}`;
        cell.title = `День ${i + 1}`;
        container.appendChild(cell);
    }
}


function displayTopHabits() {
    const container = document.getElementById('top-habits');
    
    
    const sortedHabits = [...habits].sort((a, b) => {
        const progressA = (a.completed / a.goal) * 100;
        const progressB = (b.completed / b.goal) * 100;
        return progressB - progressA;
    });
    
    sortedHabits.slice(0, 5).forEach((habit, index) => {
        const progress = Math.round((habit.completed / habit.goal) * 100);
        const div = document.createElement('div');
        div.className = 'top-habit-item';
        
        let rankClass = '';
        if (index === 0) rankClass = 'gold';
        else if (index === 1) rankClass = 'silver';
        else if (index === 2) rankClass = 'bronze';
        
        div.innerHTML = `
            <div class="habit-rank ${rankClass}">#${index + 1}</div>
            <div class="habit-info">
                <div class="habit-name">${habit.name}</div>
                <div class="habit-stats">
                    Прогресс: ${progress}% • Серия: ${habit.streak} дней • ${habit.completed}/${habit.goal}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}


function displayRandomQuote() {
    const quotes = [
        { text: "Успех - это сумма небольших усилий, повторяемых изо дня в день.", author: "Роберт Кольер" },
        { text: "Не считайте дни, делайте так, чтобы дни считались.", author: "Мухаммед Али" },
        { text: "Путь в тысячу миль начинается с одного шага.", author: "Лао-цзы" },
        { text: "Мы - то, что мы постоянно делаем.", author: "Аристотель" },
        { text: "Привычка - вторая натура.", author: "Цицерон" }
            
    ];
    
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('motivational-quote').textContent = `"${random.text}"`;
    document.querySelector('.quote-author').textContent = `- ${random.author}`;
}


function exportToJSON() {
    const dataStr = JSON.stringify(habits, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `habits_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    alert('✅ Данные экспортированы в JSON!');
}

function exportToCSV() {
    let csv = 'Название,Описание,Время,Цель,Выполнено,Прогресс,Серия\n';
    
    habits.forEach(h => {
        const progress = Math.round((h.completed / h.goal) * 100);
        csv += `"${h.name}","${h.description}","${h.time}",${h.goal},${h.completed},${progress}%,${h.streak}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `habits_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('✅ Данные экспортированы в CSV!');
}

function printStats() {
    window.print();
}

console.log('✨ Аналитика инициализирована!');
