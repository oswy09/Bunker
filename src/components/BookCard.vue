<template>
  <div class="book-card">
    <div class="book-image-wrapper">
      <img
        v-if="book.volumeInfo.imageLinks?.thumbnail"
        :src="book.volumeInfo.imageLinks.thumbnail"
        :alt="book.volumeInfo.title"
        class="book-image"
      />
      <div v-else class="book-image-placeholder">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
        </svg>
      </div>
    </div>
    <div class="book-info">
      <div v-if="getBookCategories().length > 0" class="book-categories">
        <span 
          v-for="category in getBookCategories()" 
          :key="category" 
          class="category-tag"
        >
          {{ category }}
        </span>
      </div>
      <h3 class="book-title">{{ book.volumeInfo.title }}</h3>
      <p class="book-author">{{ book.volumeInfo.authors?.join(', ') || 'Autor Desconocido' }}</p>
      <p v-if="book.volumeInfo.publishedDate" class="book-date">
        {{ book.volumeInfo.publishedDate.split('-')[0] }}
      </p>
    </div>
    <button @click="handleAddToQuote" class="add-button" :disabled="isAdded">
      <span v-if="!isAdded">+ Agregar a Cotización</span>
      <span v-else>Agregado</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Book } from '../types/book';

const props = defineProps<{
  book: Book;
  isAdded: boolean;
}>();

const emit = defineEmits<{
  addToQuote: [book: Book];
}>();

const handleAddToQuote = () => {
  emit('addToQuote', props.book);
};

const getBookCategories = () => {
  const categories = props.book.volumeInfo.categories || [];
  // Limitar a 2 categorías máximo para no sobrecargar la UI
  return categories.slice(0, 2).map(category => {
    // Limpiar y acortar nombres de categorías muy largas
    const cleaned = category.replace(/\//g, ' / ').trim();
    return cleaned.length > 15 ? cleaned.substring(0, 15) + '...' : cleaned;
  });
};
</script>

<style scoped>
.book-card {
  display: flex;
  flex-direction: column;
  background: var(--color-white);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  height: 100%;
  width: 100%;
}

.book-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.book-image-wrapper {
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--color-light);
}

.book-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.book-image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: var(--color-text-secondary);
}

.book-info {
  flex: 1;
  margin-bottom: 12px;
}

.book-categories {
  display: flex;
  gap: 6px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.category-tag {
  background: linear-gradient(135deg, var(--color-primary), #007078);
  color: var(--color-white);
  font-size: 11px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 12px;
  white-space: nowrap;
  box-shadow: 0 2px 4px rgba(0, 128, 140, 0.2);
}

.book-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 6px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-author {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.book-date {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.add-button {
  width: 100%;
  padding: 10px 20px;
  background: var(--color-primary);
  color: var(--color-white);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.add-button:hover:not(:disabled) {
  background: #007078;
}

.add-button:disabled {
  background: var(--color-text-secondary);
  cursor: not-allowed;
  opacity: 0.6;
  transform: none;
}
</style>
