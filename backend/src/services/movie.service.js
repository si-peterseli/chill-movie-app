import Content from '../models/content.model.js';

export const getAllMovies = async (filters = {}) => {
  const whereClause = {};

  if (filters.type) whereClause.type = filters.type;
  if (filters.is_premium !== undefined) {
    whereClause.is_premium = filters.is_premium === 'true';
  }

  return await Content.findAll({
    where: whereClause,
    order: [['created_at', 'DESC']]
  });
};

export const getMovieById = async (id) => {
  return await Content.findByPk(id);
};

export const createMovie = async (movieData) => {
  return await Content.create(movieData);
};

export const updateMovieById = async (id, updateData) => {
  const movie = await Content.findByPk(id);
  if (!movie) return null;

  return await movie.update(updateData);
};

export const deleteMovieById = async (id) => {
  const deletedRowsCount = await Content.destroy({
    where: { id }
  });

  return deletedRowsCount > 0;
};