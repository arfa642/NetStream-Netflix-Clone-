import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzY2I1OTNhMjMwNDVjNDcyYWNkYjYxMWY1NDNmNzVkZiIsIm5iZiI6MTc1NjMwMjY0MS40NDksInN1YiI6IjY4YWYwZDMxNjZmZTIwZTk5ZGIzNzE5MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Un8CS11EdNZlU3-I1DB_3fE-LeY7vd7pKwIPkz8la7k'
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}&language=en-US&page=1`,
        options
      );
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="relative">
      <form onSubmit={handleSearch} className="flex">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies or TV shows"
          className="p-2 rounded-l-md border border-gray-600 bg-black text-white focus:outline-none w-60"
        />
        <button
          type="submit"
          className="bg-red-500 p-2 rounded-r-md text-white font-semibold hover:bg-red-600"
        >
          Search
        </button>
      </form>

      {/* Results dropdown */}
      {results.length > 0 && (
        <div className="absolute top-12 left-0 bg-[#141414] border border-gray-700 w-80 max-h-72 overflow-y-auto rounded-md z-50">
          {results.map((item) => (
            <Link
              key={item.id}
              to={`/player/${item.id}`}
              className="block p-2 hover:bg-gray-800 text-white truncate"
            >
              {item.title || item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
