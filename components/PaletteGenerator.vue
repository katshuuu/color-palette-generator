const PaletteGenerator = {
    template: `
        <div class="control-panel">
            <h2 class="generator-title"><i class="fas fa-wand-magic-sparkles"></i> Генератор палитр</h2>
            
            <div class="control-group">
                <div class="control-item">
                    <label for="colorCount">Количество цветов:</label>
                    <select id="colorCount" v-model="internalCount" @change="$emit('update:count', internalCount)">
                        <option value="3">3 цвета</option>
                        <option value="5">5 цветов</option>
                        <option value="7">7 цветов</option>
                    </select>
                </div>
                
                <div class="control-item">
                    <label for="colorFormat">Формат отображения:</label>
                    <select id="colorFormat" v-model="internalFormat" @change="$emit('update:format', internalFormat)">
                        <option value="hex">HEX (#FF6B6B)</option>
                        <option value="rgb">RGB (rgb(255, 107, 107))</option>
                    </select>
                </div>
            </div>
            
            <div class="control-group">
                <button @click="$emit('generate')" class="primary-button">
                    <i class="fas fa-random"></i> Случайная палитра
                </button>
                
                <div v-if="pinnedColors.length > 0" class="pinned-info">
                    <i class="fas fa-thumbtack"></i> Закреплено: {{ pinnedColors.length }} цветов
                </div>
            </div>
            
            <div class="palette-display">
                <div v-for="(color, index) in colors" 
                     :key="index" 
                     class="color-card"
                     @click="$emit('copy-color', formatColor(color))">
                    
                    <div class="color-preview" :style="{ backgroundColor: color }"></div>
                    
                    <div class="color-info">
                        <div class="color-value">
                            {{ formatColor(color) }}
                        </div>
                        
                        <div class="color-actions">
                            <button @click.stop="$emit('pin-color', color)"
                                    class="pin-button"
                                    :class="{ active: pinnedColors.includes(color) }">
                                <i class="fas fa-thumbtack"></i>
                                {{ pinnedColors.includes(color) ? 'Открепить' : 'Закрепить' }}
                            </button>
                            
                            <button @click.stop="$emit('copy-color', formatColor(color))"
                                    class="copy-button">
                                <i class="fas fa-copy"></i> Копировать
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    
    props: {
        colors: Array,
        format: String,
        colorCount: Number,
        pinnedColors: Array
    },
    
    data() {
        return {
            internalFormat: this.format,
            internalCount: this.colorCount
        };
    },
    
    watch: {
        format(newVal) {
            this.internalFormat = newVal;
        },
        colorCount(newVal) {
            this.internalCount = newVal;
        }
    },
    
    methods: {
        formatColor(color) {
            if (this.internalFormat === 'rgb') {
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