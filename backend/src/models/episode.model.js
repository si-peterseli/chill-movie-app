import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Content from "./content.model.js";

const Episode = sequelize.define(
  'Episode',
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
    },
    contentId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    episodeNumber: {
      type: DataTypes.SMALLINT.UNSIGNED,
      allowNull: false,
      validate: { isInt: true, min: 1 },
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { notEmpty: true },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    thumbnailUrl: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    videoUrl: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    durationSeconds: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      validate: { isInt: true, min: 1 },
    },
  },
  {
    tableName: 'episodes',
    underscored: true,
    timestamps: false,
    indexes: [
      { unique: true, fields: ['content_id', 'episode_number'] },
    ],
  }
);

// Relasi: satu content (series) memiliki banyak episode
Content.hasMany(Episode, {
  foreignKey: { name: 'contentId', allowNull: false },
  as: 'episodes',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
});

Episode.belongsTo(Content, {
  foreignKey: { name: 'contentId', allowNull: false },
  as: 'content',
});

export default Episode;