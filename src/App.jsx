import { useState, useEffect, useCallback } from "react";
import BookCard from "./components/BookCard";
import BookDetailView from "./components/BookDetailView";

const App = () => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

  const performSearch = useCallback(async () => {
    if (!searchTerm) {
      setResults([]);
      setError(null);

      return;
    }

    setLoading(true);
    setError(null);
    setResults([]);
    setSelectedBook(null);

    if (!API_KEY) {
      setError(
        "API Key is missing. Please insert your Google Books API key in the API_KEY variable to enable searching."
      );
      setLoading(false);
      return;
    }

    const apiUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
      searchTerm
    )}&maxResults=12&key=${API_KEY}`;

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.totalItems === 0) {
          setResults([]);
          setError(`No books found for "${searchTerm}".`);
        } else {
          setResults(data.items || []);
        }

        setLoading(false);
        return;
      } catch (err) {
        console.error(`Attempt ${attempt + 1} failed:`, err);

        if (attempt === 2) {
          const finalErrorMessage = err.message.includes("403")
            ? "API access denied (403 error). Please ensure your Google Books API key is valid, enabled, and has no strict IP restrictions."
            : `Failed to fetch data: ${err.message}. Please check your network connection.`;
          setError(finalErrorMessage);
          setLoading(false);
        }

        await new Promise((resolve) =>
          setTimeout(resolve, Math.pow(2, attempt) * 1000)
        );
      }
    }
  }, [searchTerm, API_KEY]);

  useEffect(() => {
    performSearch();
  }, [performSearch]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSearchClick = () => {
    if (query.trim()) {
      setSearchTerm(query.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearchClick();
    }
  };

  const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      <p className="ml-3 text-lg text-gray-600">Loading books...</p>
    </div>
  );

  const ErrorMessage = ({ message }) => (
    <div
      className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-xl my-8 mx-auto shadow-md max-w-lg"
      role="alert"
    >
      <p className="font-bold mb-1">Search Error</p>
      <p className="text-sm">{message}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-['Inter']">
      <div className="max-w-6xl mx-auto">
        <header className="text-center py-8 mb-8 bg-white rounded-3xl shadow-xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-blue-800">
            📚Book Finder
          </h1>
          <p className="text-gray-500 mt-3 text-lg">
            Reading sharpens your mind{" "}
          </p>
        </header>

        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12 p-6 bg-white rounded-xl shadow-lg border border-blue-100">
          <input
            type="text"
            className="flex-grow p-4 border-2 border-gray-300 rounded-xl text-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 shadow-inner"
            placeholder="Search for a book (e.g., 'React hooks', 'history of art')"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyPress}
          />
          <button
            onClick={handleSearchClick}
            className="w-full sm:w-auto px-8 py-4 text-white font-bold bg-blue-600 hover:bg-blue-700 rounded-xl transition duration-200 ease-in-out shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading || query.trim() === ""}
          >
            {loading ? "Searching..." : "Search Books"}
          </button>
        </div>

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

        {selectedBook ? (
          <BookDetailView
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {results.length > 0
              ? results.map(
                  (item) =>
                    item.id && (
                      <BookCard
                        key={item.id}
                        item={item}
                        onClick={(item) => setSelectedBook(item)}
                      />
                    )
                )
              : !loading &&
                !error && (
                  <div className="col-span-full text-center p-12 bg-white rounded-xl shadow-inner text-gray-500 border border-gray-200">
                    <p className="text-xl font-medium">
                      {searchTerm
                        ? `No results found for "${searchTerm}". Try a different query!`
                        : "Start typing above and hit 'Search Books' to find your next read!"}
                    </p>
                  </div>
                )}
          </div>
        )}

        <footer className="text-center mt-16 pt-8 border-t border-gray-300">
          <p className="text-sm text-gray-500">
            Application built with React using `useState` for state, `useEffect`
            for side effects, and `fetch` for API communication.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
