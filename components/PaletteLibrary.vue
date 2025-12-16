const PaletteLibrary = {
    template: `
        <div class="library-section">
            <h2><i class="fas fa-bookmark"></i> Библиотека палитр</h2>
            
            <div class="control-group">
                <div class="control-item">
                    <input type="text" 
                           v-model="newPaletteName" 
                           placeholder="Название палитры"
                           @keyup.enter="savePalette">
                    <button @click="savePalette" class="primary-button">
                        <i class="fas fa-save"></i> Сохранить текущую
                    </button>
                </div>
                
                <div class="control-item">
                    <input type="text" 
                           v-model="searchQuery" 
                           placeholder="Поиск палитр..."
                           class="search-input">
                </div>
            </div>
            
            <div v-if="filteredPalettes.length > 0" class="palette-grid">
                <div v-for="palette in filteredPalettes" 
                     :key="palette.id" 
                     class="saved-palette">
                    
                    <div class="palette-header">
                        <h4>{{ palette.name }}</h4>
                        <div class="palette-date">
                            {{ new Date(palette.created).toLocaleDateString() }}
                        </div>
                    </div>
                    
                    <div class="palette-colors">
                        <div v-for="(color, index) in palette.colors" 
                             :key="index"
                             class="saved-color"
                             :style="{ backgroundColor: color }"
                             :title="color">
                        </div>
                    </div>
                    
                    <div class="palette-actions">
                        <button @click="loadPalette(palette)" 
                                class="secondary-button">
                            <i class="fas fa-eye"></i> Просмотр
                        </button>
                        <button @click="deletePalette(palette.id)"
                                class="delete-button">
                            <i class="fas fa-trash"></i> Удалить
                        </button>
                    </div>
                </div>
            </div>
            
            <div v-else class="empty-library">
                <i class="fas fa-inbox"></i>
                <p>Библиотека палитр пуста. Сохраните свою первую палитру!</p>
            </div>
        </div>
    `,
    
    props: {
        savedPalettes: Array
    },
    
    data() {
        return {
            newPaletteName: '',
            searchQuery: ''
        };
    },
    
    computed: {
        filteredPalettes() {
            if (!this.searchQuery) {
                return this.savedPalettes;
            }
            
            const query = this.searchQuery.toLowerCase();
            return this.savedPalettes.filter(palette => 
                palette.name.toLowerCase().includes(query) ||
                palette.colors.some(color => 
                    color.toLowerCase().includes(query.replace('#', ''))
                )
            );
        }
    },
    
    methods: {
        savePalette() {
            if (this.newPaletteName.trim()) {
                this.$emit('save-palette', this.newPaletteName);
                this.newPaletteName = '';
            } else {
                this.$emit('save-palette');
            }
        },
        
        loadPalette(palette) {
            this.$emit('load-palette', palette);
        },
        
        deletePalette(id) {
            this.$emit('delete-palette', id);
        }
    }
};