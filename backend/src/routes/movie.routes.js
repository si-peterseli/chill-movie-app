import express from 'express';
import * as movieController from '../controllers/movie.controller.js';

const router = express.Router();

router
  .route('/')
  .get(movieController.getMovies)
  .post(movieController.addMovie);

router
  .route('/:id')
  .get(movieController.getMovieDetail)
  .patch(movieController.updateMovie)
  .delete(movieController.deleteMovie);

export default router;