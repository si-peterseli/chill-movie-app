import * as episodeService from '../services/episode.service.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getEpisodes = asyncHandler(async (req, res) => {
  const data = await episodeService.getEpisodes(req.params.id);
  res.status(200).json({ success: true, data });
});

export const getEpisodeById = asyncHandler(async (req, res) => {
  const data = await episodeService.getEpisodeById(req.params.id, req.params.episodeId);
  res.status(200).json({ success: true, data });
});

export const addEpisode = asyncHandler(async (req, res) => {
  const data = await episodeService.addEpisode(req.params.id, req.body);

  res.status(201).json({
    success: true,
    message: 'Episode berhasil ditambahkan',
    data
  });
});

export const updateEpisode = asyncHandler(async (req, res) => {
  const { id, episodeId } = req.params;
  const data = await episodeService.updateEpisode(id, episodeId, req.body);

  res.status(200).json({
    success: true,
    message: 'Episode berhasil diperbarui',
    data
  });
});

export const deleteEpisode = asyncHandler(async (req, res) => {
  await episodeService.deleteEpisode(req.params.id, req.params.episodeId);

  res.status(204).json({
    success: true,
    message: 'Episode berhasil dihapus'
  });
});