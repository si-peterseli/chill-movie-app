import * as movieService from '../services/movie.service.js';

export const getMovies = async (req, res) => {
  try {
    const movies = await movieService.getAllMovies(req.query);
    res.status(200).json({
      status: 'success',
      data: movies
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const getMovieDetail = async (req, res) => {
  try {
    const movie = await movieService.getMovieById(req.params.id);
    if (!movie) {
      return res.status(404).json({ status: 'fail', message: 'Movie tidak ditemukan' });
    }
    res.status(200).json({
      status: 'success',
      data: movie,
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const addMovie = async (req, res) => {
  try {
    const newMovie = await movieService.createMovie(req.body);
    res.status(201).json({
      status: 'success',
      message: 'Movie berhasil ditambahkan',
      data: newMovie,
    });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const updatedMovie = await movieService.updateMovieById(req.params.id, req.body);
    if (!updatedMovie) {
      return res.status(404).json({ status: 'fail', message: 'Movie tidak ditemukan' });
    }
    res.status(200).json({
      status: 'success',
      message: 'Movie berhasil diperbarui',
      data: updatedMovie,
    });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const isDeleted = await movieService.deleteMovieById(req.params.id);
    if (!isDeleted) {
      return res.status(404).json({ status: 'fail', message: 'Movie tidak ditemukan' });
    }
    res.status(200).json({
      status: 'success',
      message: 'Movie berhasil dihapus',
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};