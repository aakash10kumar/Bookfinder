import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", duration: 0.8, bounce: 0.2 },
  },
};

const formVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delay: 0.3, duration: 0.5 },
  },
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

const buttonVariants = {
  hover: { scale: 1.05, boxShadow: "0px 4px 15px rgba(59,130,246,0.4)" },
  tap: { scale: 0.95 },
};

const LoadingDots = () => (
  <span className="loading-dots ml-2 font-bold text-white">
    <span className="dot">.</span>
    <span className="dot">.</span>
    <span className="dot">.</span>
    <style>{`
      .loading-dots .dot {
        animation-name: blink;
        animation-duration: 1.4s;
        animation-iteration-count: infinite;
        animation-fill-mode: both;
        opacity: 0;
      }
      .loading-dots .dot:nth-child(1) { animation-delay: 0s; }
      .loading-dots .dot:nth-child(2) { animation-delay: 0.2s; }
      .loading-dots .dot:nth-child(3) { animation-delay: 0.4s; }
      @keyframes blink {
        0%, 80%, 100% { opacity: 0; }
        40% { opacity: 1; }
      }
    `}</style>
  </span>
); 

// (Your variants and LoadingDots code remain unchanged)

const BookSearch = ({
  onSearch,
  searchHistory = [],
  loading,
  onClearHistory,
}) => {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState("title");
  const [showHistory, setShowHistory] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim(), searchType);
  };

  const handleHistoryClick = (item) => {
    setQuery(item.query);
    setSearchType(item.type);
    onSearch(item.query, item.type);
    setShowHistory(false);
  };

  const searchTypes = [
    { value: "title", label: "Title", icon: "📖" },
    { value: "author", label: "Author", icon: "✍️" },
    { value: "year", label: "Year", icon: "📅" },
  ];

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-8 w-full max-w-4xl mx-auto"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-2">
          Find Your Perfect Book
        </h2>
        <p className="text-gray-600 max-w-lg mx-auto text-sm sm:text-base">
          Search by title, author, or year to discover amazing books.
        </p>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        className="space-y-6"
        variants={formVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col md:flex-row gap-5 items-end">
          <div className="w-full md:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search by
            </label>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            >
              {searchTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.icon} {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 relative w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search term
            </label>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Enter ${searchType}...`}
              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition disabled:bg-gray-100"
              disabled={loading}
            />
            <svg
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <motion.button
            type="submit"
            disabled={loading || !query.trim()}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="w-full md:w-36 bg-blue-600 text-white font-semibold py-3 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <>
                Searching
                <LoadingDots />
              </>
            ) : (
              "Search"
            )}
          </motion.button>
        </div>
      </motion.form>

      {searchHistory.length > 0 && (
        <div className="mt-10 pt-6 border-t border-gray-200 max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4 sm:gap-0">
            <h3 className="text-lg font-semibold text-gray-700">
              Recent Searches
            </h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                aria-expanded={showHistory}
              >
                {showHistory ? "Hide" : "Show"}
              </button>
              <button
                onClick={() => {
                  setShowHistory(false);
                  if (typeof onClearHistory === "function") {
                    onClearHistory();
                  }
                }}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Clear History
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={listVariants}
                className="space-y-3"
              >
                {searchHistory.map((item, i) => (
                  <motion.button
                    key={i}
                    onClick={() => handleHistoryClick(item)}
                    variants={itemVariants}
                    className="w-full flex justify-between items-center p-3 rounded-lg bg-gray-50 hover:bg-blue-100 text-gray-700 font-medium transition"
                  >
                    <span className="truncate">{item.query}</span>
                    <span className="text-sm text-gray-400 ml-4 whitespace-nowrap">
                      {item.type} • {new Date(item.timestamp).toLocaleDateString()}
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
};

export default BookSearch;
