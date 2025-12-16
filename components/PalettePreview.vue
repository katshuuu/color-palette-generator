const PalettePreview = {
    template: `
        <div class="preview-section">
            <div class="preview-header">
                <h3><i class="fas fa-eye"></i> Превью палитры</h3>
                
                <button @click="$emit('toggle-dark-mode')" class="secondary-button">
                    <i class="fas fa-moon"></i>
                    {{ darkMode ? 'Светлый фон' : 'Тёмный фон' }}
                </button>
            </div>
            
            <div class="ui-mockup">
                <div class="mockup-item">
                    <h4>Кнопки</h4>
                    <button v-for="(color, index) in colors" 
                            :key="'btn-' + index"
                            class="mockup-button"
                            :style="{ backgroundColor: color, color: getTextColor(color) }">
                        Кнопка {{ index + 1 }}
                    </button>
                </div>
                
                <div class="mockup-item">
                    <h4>Карточки</h4>
                    <div v-for="(color, index) in colors" 
                         :key="'card-' + index"
                         class="mockup-card"
                         :style="{ backgroundColor: color, color: getTextColor(color) }">
                        <h5>Заголовок карточки {{ index + 1 }}</h5>
                        <p>Пример текста на карточке с использованием этого цвета.</p>
                    </div>
                </div>
                
                <div class="mockup-item">
                    <h4>Заголовки</h4>
                    <h1 :style="{ color: colors[0] }">Заголовок 1</h1>
                    <h2 :style="{ color: colors[1] }">Заголовок 2</h2>
                    <h3 :style="{ color: colors[2] }">Заголовок 3</h3>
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
            const rgb = this.hexToRgb(bgColor);
            const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
            return luminance > 0.5 ? '#000000' : '#FFFFFF';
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