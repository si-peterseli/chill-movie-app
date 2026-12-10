import sequelize from '../config/database.js';
import Content from '../models/content.model.js';
import Episode from '../models/episode.model.js'; // import ini juga mendaftarkan relasi
import ApiError from '../utils/ApiError.js';

const CONTENT_FIELDS = [
  'type', 'title', 'description', 'release_year', 'age_rating', 'rating',
  'casts', 'filmmakers', 'poster_url', 'backdrop_url', 'trailer_url',
  'video_url', 'is_premium',
];

export const EPISODE_FIELDS = [
  'episodeNumber', 'title', 'description', 'thumbnailUrl', 'videoUrl', 'durationSeconds',
];

// Hanya ambil field yang diizinkan (mencegah id, contentId, view_count diubah client)
export const pick = (data = {}, fields) =>
  Object.fromEntries(
    fields.filter((f) => data[f] !== undefined).map((f) => [f, data[f]])
  );

export const getAllMovies = async (filters = {}) => {
  const where = {};
  if (filters.type) where.type = filters.type;
  if (filters.is_premium !== undefined) {
    where.is_premium = filters.is_premium === 'true';
  }

  return Content.findAll({ where, order: [['createdAt', 'DESC']] });
};

export const getMovieById = async (id) => {
  const content = await Content.findByPk(id, {
    include: [{ model: Episode, as: 'episodes' }],
    order: [[{ model: Episode, as: 'episodes' }, 'episodeNumber', 'ASC']],
  });
  if (!content) throw new ApiError(404, 'Konten tidak ditemukan');
  return content;
};

export const createMovie = async (body = {}) => {
  const data = pick(body, CONTENT_FIELDS);
  const { episodes = [] } = body;

  if (!Array.isArray(episodes)) {
    throw new ApiError(400, 'episodes harus berupa array');
  }
  if (data.type === 'film') {
    if (!data.video_url) throw new ApiError(400, 'Film wajib memiliki video_url');
    if (episodes.length) throw new ApiError(400, 'Film tidak boleh memiliki episode');
  }
  if (data.type === 'series') data.video_url = null;

  const numbers = episodes.map((e) => Number(e?.episodeNumber));
  if (new Set(numbers).size !== numbers.length) {
    throw new ApiError(409, 'Nomor episode tidak boleh duplikat');
  }

  // Transaksi: jika satu episode gagal, series juga batal dibuat
  const id = await sequelize.transaction(async (transaction) => {
    const content = await Content.create(data, { transaction });
    for (const episode of episodes) {
      await Episode.create(
        { ...pick(episode, EPISODE_FIELDS), contentId: content.id },
        { transaction }
      );
    }
    return content.id;
  });

  return getMovieById(id);
};

export const updateMovieById = async (id, body = {}) => {
  const content = await getMovieById(id);
  const data = pick(body, CONTENT_FIELDS);
  const type = data.type ?? content.type;

  if (type === 'film') {
    if (content.episodes.length) {
      throw new ApiError(409, 'Hapus semua episode sebelum mengubah series menjadi film');
    }
    const videoUrl = data.video_url !== undefined ? data.video_url : content.video_url;
    if (!videoUrl) throw new ApiError(400, 'Film wajib memiliki video_url');
  }
  if (type === 'series') data.video_url = null;

  await content.update(data);
  return content;
};

export const deleteMovieById = async (id) => {
  const deleted = await Content.destroy({ where: { id } });
  if (!deleted) throw new ApiError(404, 'Konten tidak ditemukan');
};