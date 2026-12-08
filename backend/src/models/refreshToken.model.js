import crypto from 'node:crypto';
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class RefreshToken extends Model {
  get isExpired() {
    return this.expiresAt.getTime() <= Date.now();
  }

  get isRevoked() {
    return this.revokedAt !== null;
  }

  get isActive() {
    return !this.isRevoked && !this.isExpired;
  }

  static generateToken() {
    return crypto.randomBytes(64).toString('hex');
  }

  static hashToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  static async revokeFamily(familyId, options = {}) {
    return RefreshToken.update(
      { revokedAt: new Date() },
      { where: { familyId, revokedAt: null }, ...options }
    );
  }

  static async revokeAllByUser(userId, options = {}) {
    return RefreshToken.update(
      { revokedAt: new Date() },
      { where: { userId, revokedAt: null }, ...options }
    );
  }
}

RefreshToken.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      field: 'user_id',
      references: { model: 'users', key: 'id' },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    tokenHash: {
      type: DataTypes.CHAR(64),
      allowNull: false,
      unique: true,
      field: 'token_hash',
    },
    familyId: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      field: 'family_id',
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'expires_at',
    },
    revokedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null,
      field: 'revoked_at',
    },
    replacedByTokenId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
      defaultValue: null,
      field: 'replaced_by_token_id',
    },
    userAgent: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'user_agent',
    },
    ipAddress: {
      type: DataTypes.STRING(45), // cukup untuk IPv6
      allowNull: true,
      field: 'ip_address',
    },
  },
  {
    sequelize,
    modelName: 'RefreshToken',
    tableName: 'refresh_tokens',
    indexes: [
      { name: 'refresh_tokens_user_id_idx', fields: ['user_id'] },
      { name: 'refresh_tokens_family_id_idx', fields: ['family_id'] },
      { name: 'refresh_tokens_expires_at_idx', fields: ['expires_at'] },
    ],
  }
);

export default RefreshToken;