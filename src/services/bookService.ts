import type { Book } from '../types/book';

const OPEN_LIBRARY_SEARCH = 'https://openlibrary.org/search.json';
const COVER_BASE = 'https://covers.openlibrary.org/b';

function getCoverUrl(doc: any): string | undefined {
  if (doc.cover_i) {
    return `${COVER_BASE}/id/${doc.cover_i}-L.jpg`;
  }
  const isbn = doc.isbn?.[0];
  if (isbn) {
    return `${COVER_BASE}/isbn/${isbn}-L.jpg`;
  }
  return undefined;
}

function mapToBook(doc: any): Book {
  const id = doc.key?.replace('/works/', '') ?? doc.isbn?.[0] ?? String(Math.random());
  const year =
    doc.first_publish_year?.toString() ??
    doc.publish_year?.[0]?.toString();

  return {
    id,
    volumeInfo: {
      title: doc.title ?? 'Sin título',
      authors: doc.author_name,
      publisher: doc.publisher?.[0],
      publishedDate: year,
      categories: doc.subject?.slice(0, 3),
      imageLinks: getCoverUrl(doc) ? { thumbnail: getCoverUrl(doc) } : undefined,
    },
  };
}

export async function searchBooks(query: string): Promise<Book[]> {
  if (!query.trim()) return [];

  try {
    const params = new URLSearchParams({
      q: query,
      limit: '20',
      fields: 'key,title,author_name,cover_i,isbn,first_publish_year,publish_year,subject,publisher',
    });

    const response = await fetch(`${OPEN_LIBRARY_SEARCH}?${params}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    return (data.docs ?? []).map(mapToBook);
  } catch (error) {
    console.error('Error buscando libros:', error);
    return [];
  }
}
