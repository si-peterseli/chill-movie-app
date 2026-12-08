import * as movieService from '../services/movie.service.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getMovies = asyncHandler(async (req, res) => {
  const movies = await movieService.getAllMovies(req.query);

  res.status(200).json({
    success: true,
    data: movies,
  });
});

export const getMovieDetail = asyncHandler(async (req, res) => {
  const movie = await movieService.getMovieById(req.params.id);
  if (!movie) throw new ApiError(404, 'Movie tidak ditemukan');

  res.status(200).json({
    success: true,
    data: movie,
  });
});

export const addMovie = asyncHandler(async (req, res) => {
  const newMovie = await movieService.createMovie(req.body);

  res.status(201).json({
    success: true,
    message: 'Movie berhasil ditambahkan',
    data: newMovie,
  });
});

export const updateMovie = asyncHandler(async (req, res) => {
  const updatedMovie = await movieService.updateMovieById(req.params.id, req.body);
  if (!updatedMovie) throw new ApiError(404, 'Movie tidak ditemukan');

  res.status(200).json({
    success: true,
    message: 'Movie berhasil diperbarui',
    data: updatedMovie,
  });
});

export const deleteMovie = asyncHandler(async (req, res) => {
  const isDeleted = await movieService.deleteMovieById(req.params.id);
  if (!isDeleted) throw new ApiError(404, 'Movie tidak ditemukan');

  res.status(200).json({
    success: true,
    message: 'Movie berhasil dihapus',
  });
});