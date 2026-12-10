import Content from '../models/content.model.js';
import Episode from '../models/episode.model.js';
import ApiError from '../utils/ApiError.js';
import { pick, EPISODE_FIELDS } from './movie.service.js';

const findSeries = async (contentId) => {
  const content = await Content.findByPk(contentId);
  if (!content) throw new ApiError(404, 'Konten tidak ditemukan');
  if (content.type !== 'series') {
    throw new ApiError(400, 'Episode hanya tersedia untuk series');
  }
  return content;
};

// Pastikan episode memang milik series pada URL
const findEpisode = async (contentId, episodeId) => {
  await findSeries(contentId);
  const episode = await Episode.findOne({ where: { id: episodeId, contentId } });
  if (!episode) throw new ApiError(404, 'Episode tidak ditemukan');
  return episode;
};

export const getEpisodes = async (contentId) => {
  await findSeries(contentId);
  return Episode.findAll({ where: { contentId }, order: [['episodeNumber', 'ASC']] });
};

export const getEpisodeById = findEpisode;

export const addEpisode = async (contentId, body) => {
  const series = await findSeries(contentId);
  return Episode.create({ ...pick(body, EPISODE_FIELDS), contentId: series.id });
};

export const updateEpisode = async (contentId, episodeId, body) => {
  const episode = await findEpisode(contentId, episodeId);
  return episode.update(pick(body, EPISODE_FIELDS));
};

export const deleteEpisode = async (contentId, episodeId) => {
  const episode = await findEpisode(contentId, episodeId);
  await episode.destroy();
};