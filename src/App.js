import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

import Header from "./components/Header";
import BookSearch from "./components/BookSearch";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);

  const searchBooks = (query, searchType = "title") => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    setTimeout(() => {
      const normalizedQuery = query.trim().toLowerCase();

      // Easter Egg Book Data
      const easterEggBooks = [
        {
          key: "/works/OL8008880W",
          title: "Hilarious book-titles & authors",
          author_name: ["Peter Steele"],
          first_publish_year: 1992,
          cover_i: null,
        },
        {
          key: "/works/OL7645738W",
          title: "A gossip on book-titles",
          author_name: ["G. Douglas"],
          first_publish_year: 1922,
          cover_i: null,
        },
        {
          key: "/works/OL33140796W",
          title: "Pali book-titles and their brief designations",
          author_name: ["Charles Rockwell Lanman"],
          first_publish_year: 1909,
          cover_i: null,
        },
      ];

      // Match logic
      const matchingBooks = easterEggBooks.filter((book) => {
        const titleMatch = book.title.toLowerCase().includes(normalizedQuery);
        const authorMatch = book.author_name.some((author) =>
          author.toLowerCase().includes(normalizedQuery)
        );
        const yearMatch =
          book.first_publish_year &&
          book.first_publish_year.toString() === normalizedQuery;

        return titleMatch || authorMatch || yearMatch;
      });

      if (matchingBooks.length > 0) {
        setBooks(matchingBooks);
        setSelectedBook(null);
        setSearchHistory((prev) =>
          [{ query, type: searchType, timestamp: new Date() }, ...prev].slice(0, 10)
        );
        setError(null);
      } else {
        setBooks([]);
        setError("No books found. Try a different search term.");
      }

      setLoading(false);
    }, 1000); // Simulate loading delay
  };

  const clearResults = () => {
    setBooks([]);
    setError(null);
    setSelectedBook(null);
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BookSearch
          onSearch={searchBooks}
          onClear={clearResults}
          onClearHistory={handleClearHistory}
          searchHistory={searchHistory}
          loading={loading}
        />

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              key="error-msg"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Spinner */}
        <AnimatePresence>
          {loading && (
            <motion.div
              className="flex justify-center items-center py-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key="loading"
            >
              <div className="loading-spinner" />
              <span className="ml-3 text-gray-600">Searching for books...</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Book Results or Details */}
        <AnimatePresence>
          {!loading && books.length > 0 && (
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              key="results"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  Found {books.length} book{books.length !== 1 ? "s" : ""}
                </h2>
                <button
                  onClick={clearResults}
                  className="w-full sm:w-auto px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Clear Results
                </button>
              </div>

              {selectedBook ? (
                <BookDetails
                  book={selectedBook}
                  onBack={() => setSelectedBook(null)}
                />
              ) : (
                <BookList books={books} onBookSelect={setSelectedBook} />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Intro Message */}
        <AnimatePresence>
          {!loading && !error && books.length === 0 && searchHistory.length > 0 && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              key="ready-message"
            >
              <div className="text-gray-500 text-lg">
                <p>Ready to discover your next favorite book?</p>
                <p className="mt-2">Search by title, author, or year to get started!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
