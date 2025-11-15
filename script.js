
let habits = [
    {
        id: 1,
        name: '🌅 Утренняя медитация',
        description: '10 минут медитации для спокойного начала дня',
        time: 'morning',
        goal: 20,
        completed: 17,
        streak: 5,
        lastCompleted: null
    },
    {
        id: 2,
        name: '💧 Стакан воды',
        description: 'Выпить стакан воды сразу после пробуждения',
        time: 'morning',
        goal: 20,
        completed: 19,
        streak: 15,
        lastCompleted: null
    },
    {
        id: 3,
        name: '📚 Чтение книг',
        description: 'Читать минимум 30 минут в день',
        time: 'anytime',
        goal: 20,
        completed: 14,
        streak: 3,
        lastCompleted: null
    },
    {
        id: 4,
        name: '🏃‍♀️ Физическая активность',
        description: '30 минут упражнений или прогулка',
        time: 'anytime',
        goal: 20,
        completed: 12,
        streak: 2,
        lastCompleted: null
    },
    {
        id: 5,
        name: '📝 Ведение дневника',
        description: 'Записать главные события и мысли дня',
        time: 'evening',
        goal: 20,
        completed: 15,
        streak: 7,
        lastCompleted: null
    },
    {
        id: 6,
        name: '😴 Сон в 22:00',
        description: 'Лечь спать не позже 22:00 для здорового сна',
        time: 'evening',
        goal: 20,
        completed: 11,
        streak: 1,
        lastCompleted: null
    }
];


document.addEventListener('DOMContentLoaded', () => {
    console.log('🎯 Трекер привычек загружен!');
    
    loadFromLocalStorage();
    renderHabits();
    updateDashboard();
    setupEventListeners();
    generateCalendar();
});


function saveToLocalStorage() {
    localStorage.setItem('habits', JSON.stringify(habits));
    console.log('💾 Данные сохранены');
}

function loadFromLocalStorage() {
    const savedHabits = localStorage.getItem('habits');
    if (savedHabits) {
        habits = JSON.parse(savedHabits);
        console.log('📂 Данные загружены из хранилища');
    }
}


function renderHabits() {
    const habitsGrid = document.querySelector('.habits-grid');
    if (!habitsGrid) return;
    
    habitsGrid.innerHTML = '';
    
    habits.forEach(habit => {
        const habitCard = createHabitCard(habit);
        habitsGrid.appendChild(habitCard);
    });
}

function createHabitCard(habit) {
    const card = document.createElement('div');
    card.className = `habit-card ${habit.time}`;
    card.dataset.habitId = habit.id;
    
    const progress = Math.round((habit.completed / habit.goal) * 100);
    const timeLabels = {
        morning: 'Утро',
        afternoon: 'День',
        evening: 'Вечер',
        anytime: 'В любое время'
    };
    
    card.innerHTML = `
        <div class="habit-header">
            <div>
                <h3 class="habit-title">${habit.name}</h3>
                <span class="habit-time">${timeLabels[habit.time]}</span>
            </div>
        </div>
        <p class="habit-description">
            ${habit.description}
        </p>
        <div class="habit-progress">
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%;"></div>
            </div>
            <div class="progress-text">${habit.completed} из ${habit.goal} дней</div>
        </div>
        <div class="habit-actions">
            <button class="btn btn-success btn-small complete-btn" onclick="completeHabit(${habit.id})">
                ✓ Выполнено
            </button>
            <button class="btn btn-primary btn-small" onclick="showHabitDetails(${habit.id})">
                Подробнее
            </button>
        </div>
    `;
    
    return card;
}


function completeHabit(habitId) {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;
    
    const today = new Date().toDateString();
    
    
    if (habit.lastCompleted === today) {
        showNotification('⚠️ Эта привычка уже выполнена сегодня!', 'warning');
        return;
    }
    
    habit.completed++;
    habit.streak++;
    habit.lastCompleted = today;
    
    saveToLocalStorage();
    renderHabits();
    updateDashboard();
    
    showNotification(`🎉 Отлично! Привычка "${habit.name}" выполнена!`, 'success');
    
   
    createConfetti();
}


function showHabitDetails(habitId) {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;
    
    const progress = Math.round((habit.completed / habit.goal) * 100);
    
    const message = `
        📊 Детали привычки:
        
        Название: ${habit.name}
        Прогресс: ${habit.completed} из ${habit.goal} дней (${progress}%)
        Текущая серия: ${habit.streak} дней 🔥
        Описание: ${habit.description}
    `;
    
    alert(message);
}


function updateDashboard() {
    const totalHabits = habits.length;
    const today = new Date().toDateString();
    const completedToday = habits.filter(h => h.lastCompleted === today).length;
    const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;
    const maxStreak = Math.max(...habits.map(h => h.streak), 0);
    const avgProgress = habits.length > 0 
        ? Math.round(habits.reduce((sum, h) => sum + (h.completed / h.goal * 100), 0) / habits.length)
        : 0;
    
    
    const statCards = document.querySelectorAll('.stat-card');
    
    if (statCards[0]) {
        statCards[0].querySelector('.stat-number').textContent = totalHabits;
    }
    
    if (statCards[1]) {
        statCards[1].querySelector('.stat-number').textContent = completedToday;
        statCards[1].querySelector('.badge').textContent = completionRate + '%';
    }
    
    if (statCards[2]) {
        statCards[2].querySelector('.stat-number').textContent = maxStreak;
    }
    
    if (statCards[3]) {
        statCards[3].querySelector('.stat-number').textContent = avgProgress + '%';
    }
}


function setupEventListeners() {
    
    const addBtnHeader = document.querySelector('.section-header .btn-primary');
    if (addBtnHeader) {
        addBtnHeader.addEventListener('click', () => {
            document.querySelector('.add-habit-form').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    
    const form = document.querySelector('.add-habit-form form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    
    setupCalendarEvents();
}


function handleFormSubmit(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('habit-name');
    const descInput = document.getElementById('habit-description');
    const timeSelect = document.getElementById('habit-time');
    const goalInput = document.getElementById('habit-goal');
    
    const name = nameInput.value.trim();
    const description = descInput.value.trim();
    const time = timeSelect.value;
    const goal = parseInt(goalInput.value) || 30;
    
    if (!name) {
        showNotification('⚠️ Пожалуйста, введите название привычки', 'warning');
        return;
    }
    
    const newHabit = {
        id: Date.now(),
        name: name,
        description: description || 'Новая привычка',
        time: time,
        goal: goal,
        completed: 0,
        streak: 0,
        lastCompleted: null
    };
    
    habits.push(newHabit);
    saveToLocalStorage();
    renderHabits();
    updateDashboard();
    
    
    nameInput.value = '';
    descInput.value = '';
    goalInput.value = '';
    
    showNotification('✅ Привычка успешно добавлена!', 'success');
    
    
    setTimeout(() => {
        document.querySelector('.habits-section').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}


function showNotification(message, type = 'info') {
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-weight: 600;
    `;
    
    if (type === 'success') {
        notification.style.borderLeft = '4px solid #10b981';
    } else if (type === 'warning') {
        notification.style.borderLeft = '4px solid #f59e0b';
    }
    
    document.body.appendChild(notification);
    
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}


function generateCalendar() {
   
}

function setupCalendarEvents() {
    const calendarDays = document.querySelectorAll('.calendar-day:not(.header)');
    calendarDays.forEach(day => {
        day.addEventListener('click', function() {
            const dayNumber = this.textContent;
            const status = this.classList.contains('completed') ? 'Все выполнено' :
                          this.classList.contains('partial') ? 'Частично выполнено' :
                          this.classList.contains('missed') ? 'Пропущено' : 'Нет данных';
            
            showNotification(`📅 День ${dayNumber}: ${status}`, 'info');
        });
    });
}


function createConfetti() {
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            opacity: 1;
            transform: rotate(${Math.random() * 360}deg);
            z-index: 9999;
            pointer-events: none;
        `;
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { 
                transform: `translate(0, 0) rotate(0deg)`,
                opacity: 1 
            },
            { 
                transform: `translate(${(Math.random() - 0.5) * 200}px, ${window.innerHeight}px) rotate(${Math.random() * 720}deg)`,
                opacity: 0 
            }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}


const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
