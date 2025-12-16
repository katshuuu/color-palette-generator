// --------------------
// ColorCard компонент
// --------------------
const ColorCard = {
    template: `
        <div class="color-card" @click="$emit('copy', color)">
            <div class="color-preview" :style="{ backgroundColor: color }"></div>
            <div class="color-info">
                <div class="color-value">{{ formattedColor }}</div>
                <div class="color-actions">
                    <button @click.stop="$emit('toggle-pin', color)" 
                            class="pin-button"
                            :class="{ active: isPinned }">
                        <i class="fas fa-thumbtack"></i>
                        {{ isPinned ? 'Открепить' : 'Закрепить' }}
                    </button>
                    <button @click.stop="$emit('copy', color)"
                            class="copy-button">
                        <i class="fas fa-copy"></i> Копировать
                    </button>
                </div>
            </div>
        </div>
    `,
    
    props: {
        color: String,
        format: {
            type: String,
            default: 'hex'
        },
        isPinned: {
            type: Boolean,
            default: false
        }
    },
    
    computed: {
        formattedColor() {
            if (this.format === 'rgb') {
                const rgb = this.hexToRgb(this.color);
                return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
            }
            return this.color;
        }
    },
    
    methods: {
        hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? [
                parseInt(result[1], 16),
                parseInt(result[2], 16),
                parseInt(result[3], 16)
            ] : [0, 0, 0];
        }
    }
};

// --------------------
// PaletteGenerator компонент
// --------------------
const PaletteGenerator = {
    template: `
        <div class="control-panel">
            <h2 class="generator-title">
                <i class="fas fa-wand-magic-sparkles"></i>
                Генератор палитр
            </h2>
            
            <div class="control-grid">
                <div class="control-item">
                    <label for="colorCount">
                        <i class="fas fa-palette"></i> Количество цветов:
                    </label>
                    <select id="colorCount" v-model="colorCount" @change="$emit('update:count', colorCount)">
                        <option value="3">3 цвета</option>
                        <option value="5">5 цветов</option>
                        <option value="7">7 цветов</option>
                        <option value="9">9 цветов</option>
                    </select>
                </div>
                
                <div class="control-item">
                    <label for="colorFormat">
                        <i class="fas fa-code"></i> Формат отображения:
                    </label>
                    <select id="colorFormat" v-model="format" @change="$emit('update:format', format)">
                        <option value="hex">HEX (#FF6B6B)</option>
                        <option value="rgb">RGB (rgb(255, 107, 107))</option>
                    </select>
                </div>
            </div>
            
            <div class="btn-group">
                <button @click="$emit('generate')" class="btn btn-primary">
                    <i class="fas fa-random"></i> Случайная палитра
                </button>
                
                <router-link to="/theme-saver" class="btn btn-secondary">
                    <i class="fas fa-save"></i> Сохранить тему
                </router-link>
            </div>
            
            <div v-if="pinnedColors.length > 0" class="pinned-colors">
                <i class="fas fa-thumbtack"></i>
                <strong>Закреплено цветов: {{ pinnedColors.length }}</strong>
                <span> - эти цвета останутся при новой генерации</span>
            </div>
            
            <div class="palette-display">
                <color-card 
                    v-for="(color, index) in colors" 
                    :key="index"
                    :color="color"
                    :format="format"
                    :is-pinned="pinnedColors.includes(color)"
                    @toggle-pin="$emit('pin-color', color)"
                    @copy="$emit('copy-color', formatColor(color))"
                />
            </div>
        </div>
    `,
    
    props: {
        colors: Array,
        format: String,
        colorCount: Number,
        pinnedColors: Array
    },
    
    methods: {
        formatColor(color) {
            if (this.format === 'rgb') {
                const rgb = this.hexToRgb(color);
                return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
            }
            return color;
        },
        
        hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? [
                parseInt(result[1], 16),
                parseInt(result[2], 16),
                parseInt(result[3], 16)
            ] : [0, 0, 0];
        }
    }
};

// --------------------
// PalettePreview компонент
// --------------------
const PalettePreview = {
    template: `
        <div class="preview-section">
            <div class="preview-header">
                <h3><i class="fas fa-eye"></i> Превью палитры</h3>
                
                <div class="btn-group">
                    <button @click="$emit('toggle-dark-mode')" class="btn btn-secondary">
                        <i class="fas" :class="darkMode ? 'fa-sun' : 'fa-moon'"></i>
                        {{ darkMode ? 'Светлый режим' : 'Тёмный режим' }}
                    </button>
                    
                    <router-link to="/theme-saver" class="btn btn-secondary">
                        <i class="fas fa-palette"></i> Сохранить эту тему
                    </router-link>
                </div>
            </div>
            
            <div class="ui-mockup">
                <div class="mockup-item">
                    <h4>Пример кнопок</h4>
                    <button v-for="(color, index) in colors" 
                            :key="'btn-' + index"
                            class="mockup-button"
                            :style="{ 
                                backgroundColor: color, 
                                color: getTextColor(color),
                                border: '2px solid ' + color
                            }">
                        Кнопка {{ index + 1 }}
                    </button>
                </div>
                
                <div class="mockup-item">
                    <h4>Пример карточек</h4>
                    <div v-for="(color, index) in colors" 
                         :key="'card-' + index"
                         class="mockup-card"
                         :style="{ 
                            backgroundColor: color + '20',
                            border: '1px solid ' + color + '40',
                            color: getTextColor(color)
                         }">
                        <h5>Заголовок карточки {{ index + 1 }}</h5>
                        <p>Это пример текста карточки, которая использует цвета из вашей палитры.</p>
                    </div>
                </div>
                
                <div class="mockup-item">
                    <h4>Пример заголовков</h4>
                    <h1 :style="{ color: colors[0] || '#6366f1' }">Заголовок H1</h1>
                    <h2 :style="{ color: colors[1] || '#8b5cf6' }">Заголовок H2</h2>
                    <h3 :style="{ color: colors[2] || '#ec4899' }">Заголовок H3</h3>
                </div>
            </div>
        </div>
    `,
    
    props: {
        colors: Array,
        darkMode: Boolean
    },
    
    methods: {
        getTextColor(bgColor) {
            if (!bgColor) return '#000000';
            const rgb = this.hexToRgb(bgColor);
            const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
            return luminance > 0.5 ? '#000000' : '#FFFFFF';
        },
        
        hexToRgb(hex) {
            if (!hex) return [0, 0, 0];
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? [
                parseInt(result[1], 16),
                parseInt(result[2], 16),
                parseInt(result[3], 16)
            ] : [0, 0, 0];
        }
    }
};

// --------------------
// ThemeSaver компонент
// --------------------
const ThemeSaver = {
    template: `
        <div class="theme-saver-container">
            <div class="main-header">
                <h1><i class="fas fa-palette"></i> Сохранение тем</h1>
                <p>Сохраняйте свои любимые цветовые палитры для повторного использования</p>
            </div>
            
            <div class="theme-form">
                <div class="form-group">
                    <label for="themeName">
                        <i class="fas fa-heading"></i> Название темы:
                    </label>
                    <input type="text" 
                           id="themeName" 
                           v-model="themeName" 
                           placeholder="Например: 'Моя летняя палитра' или 'Тёмная тема для сайта'"
                           class="theme-input">
                </div>

                <div class="form-group">
                    <label><i class="fas fa-paint-brush"></i> Цвета текущей палитры:</label>
                    <div class="theme-colors">
                        <div v-for="(color, index) in currentPalette" 
                             :key="index" 
                             class="theme-color-item">
                            <div class="theme-color-preview" :style="{ backgroundColor: color }"></div>
                            <div class="theme-color-value">{{ color }}</div>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label><i class="fas fa-moon"></i> Текущий режим:</label>
                    <div class="theme-mode">
                        <span class="mode-badge" :class="{ active: isDarkMode }">
                            <i :class="isDarkMode ? 'fas fa-moon' : 'fas fa-sun'"></i>
                            {{ isDarkMode ? 'Тёмный режим' : 'Светлый режим' }}
                        </span>
                    </div>
                </div>

                <div class="btn-group">
                    <button class="btn btn-primary" @click="saveTheme" :disabled="!themeName.trim()">
                        <i class="fas fa-save"></i> Сохранить тему
                    </button>
                    
                    <button class="btn btn-danger" @click="clearThemes">
                        <i class="fas fa-trash"></i> Очистить все темы
                    </button>
                    
                    <router-link to="/" class="btn btn-secondary">
                        <i class="fas fa-arrow-left"></i> Назад к генератору
                    </router-link>
                </div>

                <div v-if="savedMessage" class="notification success">
                    <i class="fas fa-check-circle"></i> {{ savedMessage }}
                </div>

                <div v-if="errorMessage" class="notification error">
                    <i class="fas fa-exclamation-circle"></i> {{ errorMessage }}
                </div>
            </div>

            <div v-if="savedThemes.length > 0" class="saved-themes">
                <h2><i class="fas fa-bookmark"></i> Сохранённые темы ({{ savedThemes.length }})</h2>
                <div class="themes-grid">
                    <div v-for="theme in savedThemes" :key="theme.id" class="theme-card">
                        <div class="theme-card-header">
                            <h3>{{ theme.name }}</h3>
                            <span class="theme-date">{{ formatDate(theme.created) }}</span>
                        </div>
                        
                        <div class="theme-card-colors">
                            <div v-for="(color, index) in theme.colors" 
                                 :key="index"
                                 class="theme-card-color"
                                 :style="{ backgroundColor: color }"
                                 :title="color">
                            </div>
                        </div>
                        
                        <div class="theme-card-info">
                            <span class="theme-mode-badge" :class="{ dark: theme.darkMode }">
                                <i :class="theme.darkMode ? 'fas fa-moon' : 'fas fa-sun'"></i>
                                {{ theme.darkMode ? 'Тёмная' : 'Светлая' }}
                            </span>
                            <span class="theme-colors-count">{{ theme.colors.length }} цветов</span>
                        </div>
                        
                        <div class="theme-card-actions">
                            <button @click="applyTheme(theme)" class="btn btn-primary">
                                <i class="fas fa-check"></i> Применить
                            </button>
                            <button @click="deleteTheme(theme.id)" class="btn btn-danger">
                                <i class="fas fa-trash"></i> Удалить
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div v-else class="empty-themes">
                <i class="fas fa-inbox"></i>
                <h3>Нет сохранённых тем</h3>
                <p>Сохраните свою первую тему, чтобы увидеть её здесь!</p>
            </div>
        </div>
    `,
    
    data() {
        return {
            themeName: '',
            savedMessage: '',
            errorMessage: '',
            savedThemes: []
        };
    },
    
    computed: {
        currentPalette() {
            return this.$root.currentPalette || [];
        },
        
        isDarkMode() {
            return this.$root.darkMode || false;
        }
    },
    
    created() {
        this.loadThemes();
    },
    
    methods: {
        saveTheme() {
            if (!this.themeName.trim()) {
                this.errorMessage = 'Пожалуйста, введите название темы';
                setTimeout(() => this.errorMessage = '', 3000);
                return;
            }

            const theme = {
                id: Date.now(),
                name: this.themeName.trim(),
                colors: [...this.currentPalette],
                darkMode: this.isDarkMode,
                created: new Date().toISOString()
            };

            this.savedThemes.unshift(theme); // Добавляем в начало
            localStorage.setItem('savedThemes', JSON.stringify(this.savedThemes));

            this.savedMessage = `Тема "${theme.name}" успешно сохранена!`;
            this.themeName = '';
            
            setTimeout(() => this.savedMessage = '', 3000);
        },

        loadThemes() {
            const stored = localStorage.getItem('savedThemes');
            this.savedThemes = stored ? JSON.parse(stored) : [];
        },

        applyTheme(theme) {
            // Обновляем данные в корневом компоненте
            this.$root.currentPalette = [...theme.colors];
            this.$root.darkMode = theme.darkMode;
            
            // Применяем тёмный режим
            if (theme.darkMode) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }

            // Обновляем localStorage для сессии
            localStorage.setItem('darkMode', theme.darkMode);
            localStorage.setItem('lastTheme', JSON.stringify(theme));

            this.savedMessage = `Тема "${theme.name}" успешно применена!`;
            setTimeout(() => this.savedMessage = '', 2000);
            
            // Возвращаемся на главную страницу
            setTimeout(() => {
                this.$router.push('/');
            }, 1500);
        },

        deleteTheme(id) {
            if (confirm('Вы уверены, что хотите удалить эту тему?')) {
                this.savedThemes = this.savedThemes.filter(theme => theme.id !== id);
                localStorage.setItem('savedThemes', JSON.stringify(this.savedThemes));
                
                this.savedMessage = 'Тема успешно удалена';
                setTimeout(() => this.savedMessage = '', 2000);
            }
        },

        clearThemes() {
            if (confirm('Вы уверены, что хотите удалить ВСЕ сохранённые темы? Это действие нельзя отменить.')) {
                this.savedThemes = [];
                localStorage.removeItem('savedThemes');
                this.savedMessage = 'Все темы удалены';
                setTimeout(() => this.savedMessage = '', 2000);
            }
        },

        formatDate(dateString) {
            return new Date(dateString).toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    }
};

// --------------------
// Главная страница
// --------------------
const HomePage = {
    template: `
        <div class="container">
            <div class="navigation">
                <div class="nav-links">
                    <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
                        <i class="fas fa-home"></i> Генератор
                    </router-link>
                    <router-link to="/theme-saver" class="nav-link" :class="{ active: $route.path === '/theme-saver' }">
                        <i class="fas fa-save"></i> Мои темы ({{ savedThemesCount }})
                    </router-link>
                </div>
            </div>
            
            <div class="main-header" v-if="$route.path === '/'">
                <h1>Генератор палитр</h1>
            </div>
            
            <div class="content">
                <router-view 
                    :colors="currentPalette"
                    :format="colorFormat"
                    :color-count="colorCount"
                    :pinned-colors="pinnedColors"
                    :dark-mode="darkMode"
                    @generate="generatePalette"
                    @update:format="colorFormat = $event"
                    @update:count="colorCount = $event"
                    @pin-color="togglePin"
                    @copy-color="copyToClipboard"
                    @toggle-dark-mode="toggleDarkMode"
                />
            </div>
            
            <div v-if="notification" class="notification">
                <i class="fas fa-check"></i> {{ notification }}
            </div>
            
            <div class="footer">
                <div class="version-info">
                    <span>Palette Pro v3.0</span>
                    <span>•</span>
                    <span>С сохранением тем и маршрутизацией</span>
                    <span>•</span>
                    <router-link to="/theme-saver">Мои темы</router-link>
                </div>
                <p>Создавайте идеальные цветовые схемы для ваших проектов</p>
            </div>
        </div>
    `,
    
    data() {
        return {
            currentPalette: [],
            colorCount: 5,
            colorFormat: 'hex',
            pinnedColors: [],
            darkMode: false,
            notification: '',
            savedThemesCount: 0
        };
    },
    
    created() {
        this.initializeApp();
    },
    
    methods: {
        initializeApp() {
            // Загружаем сохранённые данные
            this.pinnedColors = JSON.parse(localStorage.getItem('pinnedColors') || '[]');
            this.darkMode = JSON.parse(localStorage.getItem('darkMode') || 'false');
            this.colorCount = parseInt(localStorage.getItem('colorCount') || '5');
            this.colorFormat = localStorage.getItem('colorFormat') || 'hex';
            
            // Применяем тёмный режим
            if (this.darkMode) {
                document.body.classList.add('dark-mode');
            }
            
            // Загружаем последнюю тему или генерируем новую
            const lastTheme = localStorage.getItem('lastTheme');
            if (lastTheme) {
                const theme = JSON.parse(lastTheme);
                this.currentPalette = theme.colors;
                this.darkMode = theme.darkMode;
            } else {
                this.generatePalette();
            }
            
            // Считаем сохранённые темы
            this.updateSavedThemesCount();
            
            // Делаем данные доступными для других компонентов
            this.$root.currentPalette = this.currentPalette;
            this.$root.darkMode = this.darkMode;
        },
        
        generatePalette() {
            const colors = [];
            const baseHue = Math.floor(Math.random() * 360);
            
            for (let i = 0; i < this.colorCount; i++) {
                // Генерируем гармоничные цвета
                const hue = (baseHue + (i * 360 / this.colorCount)) % 360;
                const saturation = 70 + Math.random() * 20;
                const lightness = 40 + Math.random() * 30;
                
                colors.push(this.hslToHex(hue, saturation, lightness));
            }
            
            // Вставляем закреплённые цвета на свои места
            this.pinnedColors.forEach((color, index) => {
                if (index < colors.length) {
                    colors[index] = color;
                }
            });
            
            this.currentPalette = colors;
            this.$root.currentPalette = colors;
        },
        
        hslToHex(h, s, l) {
            h /= 360;
            s /= 100;
            l /= 100;
            
            let r, g, b;
            
            if (s === 0) {
                r = g = b = l;
            } else {
                const hue2rgb = (p, q, t) => {
                    if (t < 0) t += 1;
                    if (t > 1) t -= 1;
                    if (t < 1/6) return p + (q - p) * 6 * t;
                    if (t < 1/2) return q;
                    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                    return p;
                };
                
                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                
                r = hue2rgb(p, q, h + 1/3);
                g = hue2rgb(p, q, h);
                b = hue2rgb(p, q, h - 1/3);
            }
            
            const toHex = x => {
                const hex = Math.round(x * 255).toString(16);
                return hex.length === 1 ? '0' + hex : hex;
            };
            
            return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
        },
        
        togglePin(color) {
            const index = this.pinnedColors.indexOf(color);
            if (index > -1) {
                this.pinnedColors.splice(index, 1);
            } else {
                this.pinnedColors.push(color);
            }
            localStorage.setItem('pinnedColors', JSON.stringify(this.pinnedColors));
            this.showNotification('Цвет ' + (index > -1 ? 'откреплён' : 'закреплён'));
        },
        
        copyToClipboard(color) {
            navigator.clipboard.writeText(color).then(() => {
                this.showNotification('Цвет скопирован: ' + color);
            }).catch(err => {
                this.showNotification('Ошибка копирования');
                console.error('Ошибка копирования:', err);
            });
        },
        
        toggleDarkMode() {
            this.darkMode = !this.darkMode;
            this.$root.darkMode = this.darkMode;
            
            if (this.darkMode) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
            
            localStorage.setItem('darkMode', this.darkMode);
            this.showNotification(this.darkMode ? 'Тёмный режим включён' : 'Светлый режим включён');
        },
        
        showNotification(message) {
            this.notification = message;
            setTimeout(() => {
                this.notification = '';
            }, 2000);
        },
        
        updateSavedThemesCount() {
            const stored = localStorage.getItem('savedThemes');
            this.savedThemesCount = stored ? JSON.parse(stored).length : 0;
        }
    }
};

// --------------------
// Компонент для маршрута генератора
// --------------------
const GeneratorRoute = {
    template: `
        <div>
            <palette-generator
                :colors="colors"
                :format="format"
                :color-count="colorCount"
                :pinned-colors="pinnedColors"
                @generate="$emit('generate')"
                @update:format="$emit('update:format', $event)"
                @update:count="$emit('update:count', $event)"
                @pin-color="$emit('pin-color', $event)"
                @copy-color="$emit('copy-color', $event)"
            />
            
            <palette-preview
                :colors="colors"
                :dark-mode="darkMode"
                @toggle-dark-mode="$emit('toggle-dark-mode')"
            />
        </div>
    `,
    
    props: ['colors', 'format', 'colorCount', 'pinnedColors', 'darkMode']
};

// --------------------
// Настройка маршрутизатора
// --------------------
const routes = [
    { 
        path: '/', 
        component: HomePage,
        children: [
            { 
                path: '', 
                component: GeneratorRoute
            }
        ]
    },
    { 
        path: '/theme-saver', 
        component: ThemeSaver 
    }
];

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes
});

// --------------------
// Создание и настройка приложения
// --------------------
const App = {
    template: `
        <router-view></router-view>
    `,
    
    data() {
        return {
            currentPalette: [],
            darkMode: false
        };
    }
};

// Создаём приложение
const app = Vue.createApp(App);

// Используем роутер
app.use(router);

// Регистрируем глобальные компоненты
app.component('palette-generator', PaletteGenerator);
app.component('palette-preview', PalettePreview);
app.component('color-card', ColorCard);
app.component('theme-saver', ThemeSaver);

// Делаем данные доступными через $root
app.config.globalProperties.$root = app.config.globalProperties;

// Монтируем приложение
app.mount('#app');

// Инициализируем данные после монтирования
app.config.globalProperties.$root.currentPalette = [];
app.config.globalProperties.$root.darkMode = false;

console.log('🚀 Приложение успешно загружено!');