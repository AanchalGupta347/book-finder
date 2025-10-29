import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

const BookCard = ({ book }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="book-card bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full">
      
      {/* BOOK COVER */}
      <div className="h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
        {!imageError && book.cover_i ? (
          <img
            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
            alt={book.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400">
            <BookOpen className="w-12 h-12 mb-2" />
            <span className="text-sm">No Cover</span>
          </div>
        )}
      </div>

      {/* BOOK DETAILS */}
      <div className="p-4 flex-1 flex flex-col">
        
        {/* TITLE */}
        <h3 className="font-bold text-gray-800 text-base mb-2 line-clamp-2">
          {book.title}
        </h3>
        
        {/* AUTHOR */}
        {book.author_name && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-1">
            by {book.author_name.join(', ')}
          </p>
        )}

        {/* METADATA */}
        <div className="text-xs text-gray-500 space-y-1 flex-grow">
          {book.first_publish_year && (
            <p>
              <span className="font-semibold">Published:</span> {book.first_publish_year}
            </p>
          )}
          
          {book.isbn && book.isbn.length > 0 && (
            <p>
              <span className="font-semibold">ISBN:</span> {book.isbn[0]}
            </p>
          )}

          {book.edition_count && (
            <p>
              <span className="font-semibold">Editions:</span> {book.edition_count}
            </p>
          )}
        </div>

        {/* VIEW MORE LINK */}
        <a
          href={`https://openlibrary.org${book.key}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded hover:bg-indigo-700 transition-colors text-center"
        >
          View Details
        </a>
      </div>
    </div>
  );
};

export default BookCard;