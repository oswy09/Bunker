<template>
  <div class="search-container">
    <div class="search-wrapper">
      <input
        v-model="searchQuery"
        @input="onSearchInput"
        type="text"
        :placeholder="getPlaceholderWithEmoji()"
        class="search-input"
      />
      
      <select v-model="selectedCategory" @change="handleCategoryChange" class="category-select">
        <option value="">Todas las categorías</option>
        <option value="subject:fiction">Ficción</option>
        <option value="subject:business">Negocios</option>
        <option value="subject:science">Ciencia</option>
        <option value="subject:history">Historia</option>
        <option value="subject:art">Arte</option>
        <option value="subject:technology">Tecnología</option>
      </select>

      <button @click="handleSearch" class="search-button">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        Buscar
      </button>
    </div>

    <div v-if="showSuggestions && suggestions.length > 0" class="suggestions-dropdown">
      <div
        v-for="book in suggestions"
        :key="book.id"
        @click="selectSuggestion(book)"
        class="suggestion-item"
      >
        <img
          v-if="book.volumeInfo.imageLinks?.smallThumbnail"
          :src="book.volumeInfo.imageLinks.smallThumbnail"
          :alt="book.volumeInfo.title"
          class="suggestion-thumbnail"
        />
        <div class="suggestion-info">
          <div class="suggestion-title">{{ book.volumeInfo.title }}</div>
          <div class="suggestion-author">
            {{ book.volumeInfo.authors?.join(', ') || 'Autor Desconocido' }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { searchBooks } from '../services/bookService';
import type { Book } from '../types/book';

const emit = defineEmits<{
  search: [query: string];
  selectBook: [book: Book];
  categoryChange: [category: string];
}>();

const searchQuery = ref('');
const selectedCategory = ref('');
const suggestions = ref<Book[]>([]);
const showSuggestions = ref(false);
let searchTimeout: number | null = null;

const onSearchInput = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  if (searchQuery.value.trim().length < 2) {
    suggestions.value = [];
    showSuggestions.value = false;
    return;
  }

  searchTimeout = window.setTimeout(async () => {
    suggestions.value = await searchBooks(searchQuery.value);
    showSuggestions.value = suggestions.value.length > 0;
  }, 300);
};

const handleSearch = () => {
  let query = searchQuery.value.trim();

  if (selectedCategory.value) {
    query = query ? `${query} ${selectedCategory.value}` : selectedCategory.value;
  }

  if (query) {
    emit('search', query);
    showSuggestions.value = false;
  }
};

const handleCategoryChange = () => {
  if (selectedCategory.value) {
    emit('categoryChange', selectedCategory.value);
  }
};

const selectSuggestion = (book: Book) => {
  searchQuery.value = book.volumeInfo.title;
  showSuggestions.value = false;
  emit('selectBook', book);
};

const getPlaceholderWithEmoji = () => {
  const query = searchQuery.value.toLowerCase().trim();
  
  if (query.includes('autor') || query.includes('writer') || query.includes('author')) {
    return '👤 Buscar por autor...';
  } else if (query.includes('título') || query.includes('title') || query.includes('libro') || query.includes('book')) {
    return '📚 Buscar por título...';
  } else if (query.includes('categoría') || query.includes('category') || query.includes('género') || query.includes('genre')) {
    return '🏷️ Buscar por categoría...';
  } else if (query.includes('año') || query.includes('year') || query.includes('fecha') || query.includes('date')) {
    return '📅 Buscar por año...';
  } else if (query.includes('editorial') || query.includes('publisher')) {
    return '🏢 Buscar por editorial...';
  } else if (query === '') {
    return '🔍 Buscar por título, autor...';
  } else {
    return '📖 Buscar libros...';
  }
};

watch(searchQuery, (newValue) => {
  if (!newValue.trim()) {
    suggestions.value = [];
    showSuggestions.value = false;
  }
});
</script>

<style scoped>
.search-container {
  position: relative;
  width: 100%;
  max-width: 800px;
}

.search-wrapper {
  display: flex;
  gap: 12px;
  align-items: center;
}

.category-select {
  padding: 16px 20px;
  background: var(--color-white);
  border: 2px solid #e1f5f7;
  border-radius: 8px;
  font-size: 15px;
  color: var(--color-text-primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  min-width: 180px;
  font-weight: 500;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2300808c' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 12px center;
  background-repeat: no-repeat;
  background-size: 16px;
  padding-right: 40px;
}

.category-select:hover {
  border-color: var(--color-primary);
  box-shadow: 0 4px 12px rgba(0, 128, 140, 0.15);
}

.category-select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 4px 16px rgba(0, 128, 140, 0.2);
  outline: none;
}

.search-input {
  flex: 1;
  padding: 16px 24px;
  background: var(--color-white);
  border-radius: 8px;
  font-size: 16px;
  color: var(--color-text-primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.3s ease;
}

.search-input::placeholder {
  color: var(--color-text-secondary);
}

.search-input:focus {
  box-shadow: 0 4px 16px rgba(0, 128, 140, 0.2);
}

.search-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 32px;
  background: var(--color-primary);
  color: var(--color-white);
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(0, 128, 140, 0.3);
}

.search-button:hover {
  background: #007078;
}

.suggestions-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: var(--color-white);
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  max-height: 400px;
  overflow-y: auto;
  z-index: 100;
}

.suggestion-item {
  display: flex;
  gap: 12px;
  padding: 12px 16px;
  cursor: pointer;
  transition: background 0.2s ease;
  border-bottom: 1px solid var(--color-light);
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-item:hover {
  background: var(--color-light);
}

.suggestion-thumbnail {
  width: 40px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}

.suggestion-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.suggestion-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
  line-height: 1.4;
}

.suggestion-author {
  font-size: 12px;
  color: var(--color-text-secondary);
}

@media (max-width: 768px) {
  .search-wrapper {
    flex-direction: column;
    gap: 12px;
  }

  .category-select {
    width: 100%;
    min-width: unset;
  }

  .search-button {
    width: 100%;
    justify-content: center;
  }
}
</style>
