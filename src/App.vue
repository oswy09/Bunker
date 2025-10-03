<template>
  <div class="app">
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo-section">
            <img 
              src="https://res.cloudinary.com/ddqbnr9vo/image/upload/v1759534975/imagotipo-bunkerdelibros-rgb-negativo_ugbcbq.png" 
              alt="Bunker de Libros" 
              class="logo"
            />
          </div>
          <div class="title-section">
            <h1 class="main-title">Bunker de libros</h1>
            <p class="subtitle">Encuentra libros y cotiza por WhatsApp al instante.</p>
          </div>
        </div>
      </div>
    </header>

    <main class="main">
      <div class="container">
        <div class="search-section">
          <SearchBar
            @search="handleSearch"
            @selectBook="handleSelectBook"
            @categoryChange="handleCategorySearch"
          />
        </div>

        <div class="content-grid">
          <div class="results-section">
            <div v-if="!hasSearched" class="welcome-state">
              <img 
                src="https://res.cloudinary.com/ddqbnr9vo/image/upload/v1759532207/busqueda-libro_ytghqw.gif"
                alt="Búsqueda de libros"
                class="welcome-gif"
              />
              <h2 class="welcome-title">¡Tu próximo libro favorito te espera!</h2>
              <p class="welcome-text">Usa el buscador de arriba o selecciona una categoría para comenzar.</p>
            </div>

            <div v-else-if="isLoading" class="loading-state">
              <div class="spinner"></div>
              <p>Buscando libros...</p>
            </div>

            <div v-else-if="searchResults.length === 0" class="no-results">
              <p>No se encontraron libros. Intenta con otro término de búsqueda.</p>
            </div>

            <div v-else class="books-grid">
              <BookCard
                v-for="book in searchResults"
                :key="book.id"
                :book="book"
                :isAdded="isBookAdded(book.id)"
                @addToQuote="addBookToQuote"
              />
            </div>
          </div>

          <aside class="quote-section">
            <QuoteList
              :selectedBooks="selectedBooks"
              @removeBook="removeBook"
              @sendToWhatsApp="sendToWhatsApp"
            />
          </aside>
        </div>
      </div>
    </main>

    <FooterComponent />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SearchBar from './components/SearchBar.vue';
import BookCard from './components/BookCard.vue';
import QuoteList from './components/QuoteList.vue';
import FooterComponent from './components/FooterComponent.vue';
import { searchBooks } from './services/bookService';
import type { Book, SelectedBook } from './types/book';

const searchResults = ref<Book[]>([]);
const selectedBooks = ref<SelectedBook[]>([]);
const isLoading = ref(false);
const hasSearched = ref(false);

const isBookAdded = (bookId: string) => {
  return selectedBooks.value.some((book) => book.id === bookId);
};

const handleSearch = async (query: string) => {
  isLoading.value = true;
  hasSearched.value = true;

  try {
    searchResults.value = await searchBooks(query);
  } catch (error) {
    console.error('Error searching books:', error);
    searchResults.value = [];
  } finally {
    isLoading.value = false;
  }
};

const handleSelectBook = async (book: Book) => {
  isLoading.value = true;
  hasSearched.value = true;

  try {
    searchResults.value = [book];
  } finally {
    isLoading.value = false;
  }
};

const handleCategorySearch = async (query: string) => {
  isLoading.value = true;
  hasSearched.value = true;

  try {
    searchResults.value = await searchBooks(query);
  } catch (error) {
    console.error('Error searching books:', error);
    searchResults.value = [];
  } finally {
    isLoading.value = false;
  }
};

const addBookToQuote = (book: Book) => {
  if (isBookAdded(book.id)) {
    return;
  }

  const selectedBook: SelectedBook = {
    id: book.id,
    title: book.volumeInfo.title,
    authors: book.volumeInfo.authors?.join(', ') || 'Autor Desconocido',
    thumbnail: book.volumeInfo.imageLinks?.thumbnail,
  };

  selectedBooks.value.push(selectedBook);
};

const removeBook = (bookId: string) => {
  selectedBooks.value = selectedBooks.value.filter((book) => book.id !== bookId);
};

const sendToWhatsApp = () => {
  if (selectedBooks.value.length === 0) {
    return;
  }

  let message = '📚 *Solicitud de Cotización de Libros*\n\n';
  message += 'Hola! Me gustaría solicitar cotización para los siguientes libros:\n\n';

  selectedBooks.value.forEach((book, index) => {
    message += `${index + 1}. *${book.title}*\n`;
    message += `   Author: ${book.authors}\n\n`;
  });

  message += '¿Podrían proporcionarme precios y disponibilidad?\n\n';
  message += '¡Gracias!'

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/573162317231?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank');
};
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: var(--color-light);
}

.header {
  background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-primary) 100%);
  padding: 32px 0;
  color: var(--color-white);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 24px;
}

.logo-section {
  flex-shrink: 0;
}

.logo {
  height: 80px;
  width: auto;
}

.title-section {
  flex: 1;
  text-align: center;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.main-title {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 8px;
  letter-spacing: -0.5px;
}

.subtitle {
  font-size: 16px;
  opacity: 0.95;
  font-weight: 400;
}

.main {
  padding: 48px 0;
}

.search-section {
  display: flex;
  justify-content: center;
  margin-bottom: 48px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: start;
}

.results-section {
  min-height: 400px;
}

.welcome-state,
.loading-state,
.no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 24px;
  text-align: center;
}

.welcome-gif {
  width: 200px;
  height: 200px;
  margin-bottom: 24px;
  opacity: 0.9;
  border-radius: 12px;
  filter: drop-shadow(0 4px 8px rgba(0, 128, 140, 0.1));
  object-fit: cover;
}

.welcome-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: 12px;
}

.welcome-text {
  font-size: 16px;
  color: var(--color-text-secondary);
  opacity: 0.8;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid var(--color-light);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-state p,
.no-results p {
  font-size: 16px;
  color: var(--color-text-secondary);
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.quote-section {
  position: fixed;
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
  width: 300px;
  max-height: 80vh;
  z-index: 1000;
  background: var(--color-white);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  border: 2px solid var(--color-primary);
  display: flex;
  flex-direction: column;
}

@media (max-width: 1200px) {
  .books-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .quote-section {
    width: 280px;
    right: 10px;
  }
}

@media (max-width: 900px) {
  .books-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .quote-section {
    position: relative;
    top: auto;
    right: auto;
    transform: none;
    width: 100%;
    max-height: none;
    margin-top: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border: 1px solid var(--color-primary);
  }
}

@media (max-width: 600px) {
  .books-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .header {
    padding: 24px 0;
  }
  
  .header-content {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }
  
  .logo {
    height: 60px;
  }
  
  .title-section {
    text-align: center;
  }
  
  .main-title {
    font-size: 32px;
  }

  .subtitle {
    font-size: 15px;
  }

  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
  }

  .search-section {
    margin-bottom: 32px;
  }

  .content-grid {
    gap: 24px;
  }
}
</style>
