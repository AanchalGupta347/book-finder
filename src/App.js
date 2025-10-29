import React, { useState } from 'react';
import { Search, Loader, AlertCircle, BookOpen } from 'lucide-react';
import BookCard from './components/BookCard';
import './App.css';

export default function App() {
  // ============ STATE MANAGEMENT ============
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('title');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // ============ SEARCH FUNCTION ============
  const searchBooks = async () => {
    // Validation
    if (!searchQuery.trim()) {
      setError('Please enter a search term');
      return;
    }

    // Reset states
    setLoading(true);
    setError('');
    setBooks([]);
    setHasSearched(true);

    try {
      // Build API URL
      let url = '';
      
      if (searchType === 'title') {
        url = `https://openlibrary.org/search.json?title=${encodeURIComponent(searchQuery)}&limit=20`;
      } else if (searchType === 'author') {
        url = `https://openlibrary.org/search.json?author=${encodeURIComponent(searchQuery)}&limit=20`;
      } else if (searchType === 'isbn') {
        url = `https://openlibrary.org/search.json?isbn=${encodeURIComponent(searchQuery)}&limit=20`;
      }

      // Fetch data from OpenLibrary API
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }

      const data = await response.json();

      // Handle results
      if (data.docs && data.docs.length > 0) {
        setBooks(data.docs);
        setError('');
      } else {
        setBooks([]);
        setError(`No books found for "${searchQuery}". Try a different search!`);
      }
    } catch (err) {
      setError('Failed to fetch books. Please check your connection and try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // ============ HELPER FUNCTIONS ============
  const handleClearSearch = () => {
    setSearchQuery('');
    setBooks([]);
    setError('');
    setHasSearched(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchBooks();
    }
  };

  // ============ RENDER ============
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      
      {/* HEADER */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <BookOpen className="w-8 h-8 text-indigo-600" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Book Finder
          </h1>
        </div>
        <p className="text-center text-gray-600 text-lg">
          Search millions of books by title, author, or ISBN
        </p>
      </div>

      {/* SEARCH FORM */}
      <div className="max-w-4xl mx-auto mb-8 search-container">
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
          
          {/* SEARCH TYPE SELECTOR */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Search by:
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { value: 'title', label: 'Title' },
                { value: 'author', label: 'Author' },
                { value: 'isbn', label: 'ISBN' }
              ].map(option => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    searchType === option.value
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    value={option.value}
                    checked={searchType === option.value}
                    onChange={(e) => setSearchType(e.target.value)}
                    className="w-4 h-4 text-indigo-600"
                  />
                  <span className="font-medium text-gray-700">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* SEARCH INPUT */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={`Search by ${searchType}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* SEARCH BUTTON */}
            <button
              onClick={searchBooks}
              disabled={loading}
              className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {loading ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
              Search
            </button>

            {/* CLEAR BUTTON */}
            {hasSearched && (
              <button
                onClick={handleClearSearch}
                className="px-4 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors whitespace-nowrap"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* RESULTS SECTION */}
      <div className="max-w-6xl mx-auto">
        
        {/* LOADING STATE */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <Loader className="w-10 h-10 text-indigo-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Searching for books...</p>
            </div>
          </div>
        ) 
        
        /* BOOKS FOUND STATE */
        : books.length > 0 ? (
          <div className="results-container">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Found {books.length} book{books.length !== 1 ? 's' : ''}
            </h2>

            {/* BOOKS GRID */}
            <div className="book-grid">
              {books.map((book, index) => (
                <BookCard key={`${book.key}-${index}`} book={book} />
              ))}
            </div>
          </div>
        ) 
        
        /* EMPTY STATE */
        : hasSearched && (
          <div className="text-center py-20 bg-white rounded-lg shadow-md">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Start searching to find books</p>
          </div>
        )}
      </div>
    </div>
  );
}