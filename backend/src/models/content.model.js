import { DataTypes } from "sequelize";
import sequelize from '../config/database.js';

const Content = sequelize.define('Content', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  type: {
    type: DataTypes.ENUM('series', 'film'),
    allowNull: false
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  release_year: {
    type: DataTypes.SMALLINT.UNSIGNED,
    allowNull: false
  },
  age_rating: {
    type: DataTypes.STRING(5),
    allowNull: false
  },
  rating: {
    type: DataTypes.DECIMAL(2, 1),
    allowNull: false,
    defaultValue: 0.0
  },
  casts: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  filmmakers: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  poster_url: {
    type: DataTypes.STRING(500),
    allowNull: false
  },
  backdrop_url: {
    type: DataTypes.STRING(500),
    allowNull: false
  },
  trailer_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  video_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  is_premium: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  view_count: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
    defaultValue: 0
  },
}, {
  tableName: 'contents',
  underscored: true,
  timestamps: true
});

export default Content;