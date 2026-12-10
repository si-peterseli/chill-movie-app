import express from 'express';
import * as movieController from '../controllers/movie.controller.js';
import * as episodeController from '../controllers/episode.controller.js';

const router = express.Router();

router.route('/')
  .get(movieController.getMovies)
  .post(movieController.addMovie);

router.route('/:id')
  .get(movieController.getMovieDetail)
  .patch(movieController.updateMovie)
  .delete(movieController.deleteMovie);

router.route('/:id/episodes')
  .get(episodeController.getEpisodes)
  .post(episodeController.addEpisode);

router.route('/:id/episodes/:episodeId')
  .get(episodeController.getEpisodeById)
  .patch(episodeController.updateEpisode)
  .delete(episodeController.deleteEpisode);

export default router;