import React, { useEffect, useState } from 'react';
import "./MovieApp.css";
import { FaSearch } from "react-icons/fa";
import axios from "axios";

const MovieApp = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [sortby, setSortby] = useState('popularity.desc');
  const [genres, setGenres] = useState([]);
  const [selectGenre, setSelectGenre] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const API_KEY = '98778cb484508d030bf2e3f33161e66b';

  // Fetch genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await axios.get(
          'https://api.themoviedb.org/3/genre/movie/list',
          { params: { api_key: API_KEY } }
        );
        setGenres(response.data.genres);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };
    fetchGenres();
  }, []);

  // Reset page when filters/search change
  useEffect(() => {
    setPage(1);
  }, [searchQuery, sortby, selectGenre]);

  // Fetch movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        let response;
        if (searchQuery) {
          response = await axios.get('https://api.themoviedb.org/3/search/movie', {
            params: {
              api_key: API_KEY,
              query: searchQuery,
              page: page
            }
          });
        } else {
          response = await axios.get('https://api.themoviedb.org/3/discover/movie', {
            params: {
              api_key: API_KEY,
              sort_by: sortby,
              page: page,
              with_genres: selectGenre || undefined
            }
          });
        }
        setMovies(response.data.results || []);
        setTotalPages(response.data.total_pages);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, [searchQuery, sortby, selectGenre, page]);

  // Handlers
  const handleSearchMovies = async () => {
    setPage(1);
  };

  const handleSortChange = (e) => setSortby(e.target.value);
  const handleGenreChange = (e) => setSelectGenre(e.target.value);

  const handlePrevPage = () => setPage(prev => Math.max(prev - 1, 1));
  const handleNextPage = () => setPage(prev => Math.min(prev + 1, totalPages));

  return (
    <div className='container'>
      <h1>Movie Search House</h1>

      {/* Search bar */}
      <div className='search-bar'>
        <input
          type="text"
          placeholder='Search Movies...'
          className='input-search'
          onChange={(e) => setSearchQuery(e.target.value)}
          value={searchQuery}
        />
        <button className='btn-search' onClick={handleSearchMovies}>
          <FaSearch />
        </button>
      </div>

      {/* Filters */}
      <div className='filters'>
        <label htmlFor="sort-by">Sort By:</label>
        <select id="sort-by" value={sortby} onChange={handleSortChange}>
          <option value="popularity.desc">Popularity Descending</option>
          <option value="popularity.asc">Popularity Ascending</option>
          <option value="vote_average.desc">Rating Descending</option>
          <option value="vote_average.asc">Rating Ascending</option>
          <option value="release_date.asc">Release Date Ascending</option>
          <option value="release_date.desc">Release Date Descending</option>
        </select>

        <label htmlFor="genre">Genre:</label>
        <select id="genre" value={selectGenre} onChange={handleGenreChange}>
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>{genre.name}</option>
          ))}
        </select>
      </div>

      {/* Movie List */}
      <div className='movie-list'>
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div key={movie.id} className='movie-card'>
              <img
                src={movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : "https://via.placeholder.com/200x300?text=No+Image"}
                alt={movie.title}
              />
              <h3>{movie.title}</h3>
              <p>Release Date: {movie.release_date || 'N/A'}</p>
              <p>Rating: {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
            </div>
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>

      {/* Pagination */}
      {movies.length > 0 && (
        <div className='pagination'>
          <button className='previous' onClick={handlePrevPage} disabled={page === 1}>Previous</button>
          <span>Page {page} of {totalPages}</span>
          <button className='next' onClick={handleNextPage} disabled={page === totalPages}>Next</button>
        </div>
      )}
    </div>
  );
};

export default MovieApp;

