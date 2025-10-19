const BookCard = ({ item, onClick }) => {
  const {
    title = "No Title Available",
    authors,
    publishedDate,
    imageLinks,
  } = item.volumeInfo;

  const authorsText = authors ? authors.join(", ") : "Unknown Author";
  const thumbnail =
    imageLinks?.thumbnail ||
    "https://placehold.co/128x190/eeeeee/333333?text=No+Cover";

  return (
    <button
      onClick={() => onClick(item)}
      className="text-left block w-full transform transition duration-300 hover:scale-[1.03] bg-white rounded-xl shadow-lg hover:shadow-xl overflow-hidden group border border-gray-100 h-full focus:outline-none focus:ring-4 focus:ring-blue-300"
    >
      <div className="p-4 flex flex-col h-full">
        <div className="flex-shrink-0 flex justify-center mb-4">
          <img
            src={thumbnail}
            alt={`Cover of ${title}`}
            className="w-28 h-40 object-cover rounded-md shadow-md transition duration-300 group-hover:shadow-xl"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://placehold.co/128x190/eeeeee/333333?text=No+Cover";
            }}
          />
        </div>

        <div className="flex-grow text-center">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 line-clamp-2 mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-600 italic line-clamp-1">
            {authorsText}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            {publishedDate
              ? `Pub. Year: ${new Date(publishedDate).getFullYear()}`
              : "Date Unknown"}
          </p>
        </div>
      </div>
    </button>
  );
};

export default BookCard;
