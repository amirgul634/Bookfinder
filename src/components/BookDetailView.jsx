const BookDetailView = ({ book, onClose }) => {
  const {
    title = "No Title Available",
    authors,
    publishedDate,
    imageLinks,
    infoLink,
    description = "No description available.",
    pageCount,
    categories,
  } = book.volumeInfo;

  const authorsText = authors ? authors.join(", ") : "Unknown Author";
  const thumbnail =
    imageLinks?.large ||
    imageLinks?.medium ||
    imageLinks?.thumbnail ||
    "https://placehold.co/128x190/eeeeee/333333?text=No+Cover";

  return (
    <div className="bg-white p-6 sm:p-10 rounded-xl shadow-2xl max-w-5xl mx-auto my-10 border-t-8 border-blue-600">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition text-4xl leading-none font-light p-2 rounded-full hover:bg-gray-100"
        aria-label="Close details"
      >
        &times;
      </button>
      <div className="flex flex-col md:flex-row gap-8 relative">
        <div className="flex-shrink-0 flex justify-center md:block">
          <img
            src={thumbnail}
            alt={`Cover of ${title}`}
            className="w-40 h-60 object-cover rounded-lg shadow-xl"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://placehold.co/128x190/eeeeee/333333?text=No+Cover";
            }}
          />
          <a
            href={infoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block text-center w-full px-4 py-2 bg-blue-100 text-blue-700 font-medium rounded-lg hover:bg-blue-200 transition text-sm"
          >
            View on Google Books &rarr;
          </a>
        </div>
        <div className="flex-grow">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            {title}
          </h2>
          <p className="text-xl text-gray-600 italic mb-4">By {authorsText}</p>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mb-6">
            <p>Published: {publishedDate || "Unknown"}</p>
            {pageCount && <p>Pages: {pageCount}</p>}
            {categories && categories.length > 0 && (
              <p>Category: {categories[0]}</p>
            )}
          </div>

          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Description
          </h3>
          <p className="text-gray-700 text-base leading-relaxed max-h-60 overflow-y-auto pr-2">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookDetailView;
