import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const BookDetails = ({ book, onBack }) => {
  const [bookDetails, setBookDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookDetails = async () => {
      if (!book.key) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(book.title)}`);
        const data = await response.json();
        setBookDetails(data);
      } catch (error) {
        console.error('Error fetching book details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookDetails();
  }, [book.key, book.title]);

  const getCoverUrl = (coverId, size = 'L') => {
    if (!coverId) return null;
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  };

  const formatAuthors = (authors) => {
    if (!authors || authors.length === 0) return 'Unknown Author';
    return authors.map(author => author.name || author).join(', ');
  };

  const formatSubjects = (subjects) => {
    if (!subjects || subjects.length === 0) return [];
    return subjects.slice(0, 5);
  };

  const formatDescription = (description) => {
    if (!description) return 'No description available.';
    if (typeof description === 'string') return description;
    if (description.value) return description.value;
    return 'No description available.';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="loading-spinner"></div>
        <span className="ml-3 text-gray-600">Loading book details...</span>
        <style>{`
          .loading-spinner {
            border: 4px solid rgba(0,0,0,0.1);
            border-left-color: #3b82f6;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden px-4 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <motion.button
          onClick={onBack}
          className="flex items-center text-white hover:text-blue-200 transition-colors mb-4"
          whileHover={{ scale: 1.05 }}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Results
        </motion.button>
        <motion.h1 className="text-2xl sm:text-3xl font-bold">{book.title}</motion.h1>
        <p className="text-blue-100 text-lg mt-2">by {formatAuthors(book.author_name)}</p>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Book Cover and Stats */}
          <motion.div className="lg:col-span-1 lg:sticky lg:top-6" variants={fadeInUp}>
            <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg">
              {getCoverUrl(book.cover_i) ? (
                <img
                  src={getCoverUrl(book.cover_i)}
                  alt={`Cover of ${book.title}`}
                  className="w-full h-auto"
                />
              ) : (
                <div className="w-full h-96 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="text-center text-gray-500">
                    <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-lg">No Cover Available</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3">
              {book.first_publish_year && (
                <motion.div
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  variants={fadeInUp}
                >
                  <span className="text-gray-600">Published</span>
                  <span className="font-semibold">{book.first_publish_year}</span>
                </motion.div>
              )}
              {book.number_of_pages_median && (
                <motion.div
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  variants={fadeInUp}
                >
                  <span className="text-gray-600">Pages</span>
                  <span className="font-semibold">{book.number_of_pages_median}</span>
                </motion.div>
              )}
              {book.ratings_average && (
                <motion.div
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  variants={fadeInUp}
                >
                  <span className="text-gray-600">Rating</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="font-semibold">{book.ratings_average.toFixed(1)}</span>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Book Info */}
          <motion.div className="lg:col-span-2 space-y-6" variants={fadeInUp}>
            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {formatDescription(bookDetails?.description || book.description)}
              </p>
            </div>

            {/* Subjects */}
            {book.subject && book.subject.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Subjects</h3>
                <div className="flex flex-wrap gap-2">
                  {formatSubjects(book.subject).map((subject, idx) => (
                    <motion.span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      whileHover={{ scale: 1.05 }}
                    >
                      {subject}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Additional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {book.publisher && (
                  <div>
                    <span className="text-gray-600">Publisher:</span>
                    <p className="font-medium">{book.publisher.join(', ')}</p>
                  </div>
                )}
                {book.language && (
                  <div>
                    <span className="text-gray-600">Language:</span>
                    <p className="font-medium">{book.language.join(', ')}</p>
                  </div>
                )}
                {book.isbn && (
                  <div>
                    <span className="text-gray-600">ISBN:</span>
                    <p className="font-medium">{book.isbn[0]}</p>
                  </div>
                )}
                {book.ebook_count_i && (
                  <div>
                    <span className="text-gray-600">E-books Available:</span>
                    <p className="font-medium">{book.ebook_count_i}</p>
                  </div>
                )}
              </div>
            </div>

            {/* External Links */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Find This Book</h3>
              <div className="flex flex-wrap gap-3">
                <motion.a
                  href={`https://openlibrary.org${book.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  View on Open Library
                </motion.a>
                {book.isbn && (
                  <motion.a
                    href={`https://www.worldcat.org/search?q=isbn:${book.isbn[0]}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    Find in Libraries
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookDetails;
