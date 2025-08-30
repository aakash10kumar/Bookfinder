import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, type: 'spring' } },
  hover: { scale: 1.03 },
};

const BookList = ({ books, onBookSelect }) => {
  const getCoverUrl = (coverId) => {
    if (!coverId) return null;
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  };

  const formatAuthors = (authors) => {
    if (!authors || authors.length === 0) return 'Unknown Author';
    return authors.map((author) => author.name || author).join(', ');
  };

  const formatSubjects = (subjects) => {
    if (!subjects || subjects.length === 0) return [];
    return subjects.slice(0, 3);
  };

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-2 sm:px-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {books.map((book, index) => (
        <motion.div
          key={`${book.key || index}`}
          className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-200"
          variants={cardVariants}
          whileHover="hover"
          onClick={() => onBookSelect(book)}
        >
          {/* Cover */}
          <div className="h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
            {getCoverUrl(book.cover_i) ? (
              <img
                src={getCoverUrl(book.cover_i)}
                alt={`Cover of ${book.title}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div className="hidden w-full h-full items-center justify-center bg-gray-200">
              <div className="text-center text-gray-500">
                <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs">No Cover</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-4 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-semibold text-gray-800 text-lg mb-1 line-clamp-2">{book.title}</h3>
              <p className="text-gray-600 text-sm mb-2">by {formatAuthors(book.author_name)}</p>

              {book.first_publish_year && (
                <p className="text-gray-500 text-xs mb-2">
                  Published {book.first_publish_year}
                </p>
              )}

              {book.subject && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {formatSubjects(book.subject).map((subject, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-xs text-gray-500 mt-auto">
              {book.number_of_pages_median && <span>{book.number_of_pages_median} pages</span>}
              {book.ratings_average && (
                <span className="flex items-center">
                  <span className="text-yellow-500 mr-1">★</span>
                  {book.ratings_average.toFixed(1)}
                </span>
              )}
            </div>

            <button className="mt-4 w-full py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
              View Details
            </button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default BookList;
