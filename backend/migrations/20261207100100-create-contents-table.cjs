'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('contents', {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      type: {
        type: Sequelize.ENUM('series', 'film'),
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      release_year: {
        type: Sequelize.SMALLINT.UNSIGNED,
        allowNull: false,
      },
      age_rating: {
        type: Sequelize.STRING(5),
        allowNull: false,
      },
      duration_seconds: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: true,
      },
      rating: {
        type: Sequelize.DECIMAL(2, 1),
        allowNull: false,
        defaultValue: 0.0,
      },
      casts: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      filmmakers: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      poster_url: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      backdrop_url: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      trailer_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      video_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      is_premium: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      view_count: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
      },
    });

    await queryInterface.addIndex('contents', ['type', 'created_at'], {
      name: 'idx_contents_type_created_at',
    });

    await queryInterface.addIndex('contents', ['is_premium'], {
      name: 'idx_contents_is_premium',
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('contents');
  }
};
