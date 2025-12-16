const ColorCard = {
    template: `
        <div class="color-card" @click="$emit('copy', color)">
            <div class="color-preview" :style="{ backgroundColor: color }"></div>
            <div class="color-info">
                <div class="color-value">{{ formatColor(color) }}</div>
                <button @click.stop="$emit('toggle-pin', color)" 
                        class="pin-button"
                        :class="{ active: isPinned }">
                    <i class="fas fa-thumbtack"></i>
                </button>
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