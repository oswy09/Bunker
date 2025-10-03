<template>
  <div class="quote-list-container">
    <div class="quote-header">
      <div class="quote-title-wrapper">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="quote-icon">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
        </svg>
        <h2 class="quote-title">Lista de Cotización</h2>
      </div>
      <div class="quote-badge">{{ selectedBooks.length }}</div>
    </div>

    <div v-if="selectedBooks.length === 0" class="empty-state">
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        class="empty-icon"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
      <p class="empty-title">Tu lista está vacía.</p>
      <p class="empty-subtitle">Agrega libros desde los resultados de búsqueda.</p>
    </div>

    <div v-else class="quote-content">
      <div class="book-list-wrapper">
        <div class="book-list">
          <div v-for="book in selectedBooks" :key="book.id" class="quote-book-item">
            <img
              v-if="book.thumbnail"
              :src="book.thumbnail"
              :alt="book.title"
              class="quote-book-thumbnail"
            />
            <div v-else class="quote-book-thumbnail-placeholder">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
              </svg>
            </div>
            <div class="quote-book-info">
              <p class="quote-book-title">{{ book.title }}</p>
              <p class="quote-book-author">{{ book.authors }}</p>
            </div>
            <button @click="removeBook(book.id)" class="remove-button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <div class="whatsapp-button-wrapper">
        <button @click="sendToWhatsApp" class="whatsapp-button">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Enviar Cotización por WhatsApp
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SelectedBook } from '../types/book';

defineProps<{
  selectedBooks: SelectedBook[];
}>();

const emit = defineEmits<{
  removeBook: [id: string];
  sendToWhatsApp: [];
}>();

const removeBook = (id: string) => {
  emit('removeBook', id);
};

const sendToWhatsApp = () => {
  emit('sendToWhatsApp');
};
</script>

<style scoped>
.quote-list-container {
  background: transparent;
  border-radius: 16px;
  padding: 24px;
  box-shadow: none;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.quote-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.quote-title-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quote-icon {
  color: var(--color-primary);
  flex-shrink: 0;
}

.quote-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.quote-badge {
  background: var(--color-primary);
  color: var(--color-white);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.empty-state {
  text-align: center;
  padding: 48px 24px;
}

.empty-icon {
  color: var(--color-text-secondary);
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-title {
  font-size: 16px;
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.empty-subtitle {
  font-size: 14px;
  color: var(--color-text-secondary);
  opacity: 0.8;
}

.quote-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.book-list-wrapper {
  flex: 1;
  overflow: hidden;
  margin-bottom: 16px;
}

.book-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 300px;
  overflow-y: auto;
  padding-right: 8px;
}

.whatsapp-button-wrapper {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--color-light);
}

.book-list::-webkit-scrollbar {
  width: 6px;
}

.book-list::-webkit-scrollbar-track {
  background: var(--color-light);
  border-radius: 3px;
}

.book-list::-webkit-scrollbar-thumb {
  background: var(--color-text-secondary);
  border-radius: 3px;
}

.quote-book-item {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  background: var(--color-light);
  border-radius: 8px;
  transition: background 0.2s ease;
}

.quote-book-item:hover {
  background: #e5e5e3;
}

.quote-book-thumbnail {
  width: 48px;
  height: 64px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}

.quote-book-thumbnail-placeholder {
  width: 48px;
  height: 64px;
  background: var(--color-white);
  border-radius: 4px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
}

.quote-book-info {
  flex: 1;
  min-width: 0;
}

.quote-book-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.quote-book-author {
  font-size: 12px;
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-button {
  padding: 8px;
  background: transparent;
  color: var(--color-text-secondary);
  border-radius: 4px;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.remove-button:hover {
  background: var(--color-white);
  color: #e74c3c;
  transform: none;
  box-shadow: none;
}

.whatsapp-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 16px 24px;
  background: #25D366;
  color: var(--color-white);
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
}

.whatsapp-button:hover {
  background: #22c55e;
  box-shadow: 0 6px 16px rgba(37, 211, 102, 0.4);
}
</style>
