import 'dotenv/config';
import { DataTypes, Model } from 'sequelize';
import bcrypt from 'bcrypt';
import sequelize from '../config/database.js';

class User extends Model {
  async comparePassword(plainPassword) {
    return bcrypt.compare(plainPassword, this.passwordHash);
  }

  toJSON() {
    const values = { ...this.get() };
    delete values.passwordHash;
    return values;
  }

  static async hashPassword(plainPassword) {
    return bcrypt.hash(plainPassword, Number(process.env.SALT_ROUNDS));
  }
}

User.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      set(value) {
        this.setDataValue('username', typeof value === 'string' ? value.trim() : value);
      },
      validate: {
        notEmpty: { msg: 'Username tidak boleh kosong' },
        len: { args: [3, 50], msg: 'Username harus 3-50 karakter' },
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      set(value) {
        this.setDataValue('email', typeof value === 'string' ? value.trim().toLowerCase() : value);
      },
      validate: {
        isEmail: { msg: 'Format email tidak valid' },
      },
    },
    passwordHash: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'password_hash',
    },
    avatarUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
      defaultValue: null,
      field: 'avatar_url',
      validate: {
        len: { args: [0, 500], msg: 'URL avatar maksimal 500 karakter' },
      },
    },
    role: {
      type: DataTypes.ENUM('user', 'admin'),
      allowNull: false,
      defaultValue: 'user',
    },
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    indexes: [{ unique: true, fields: ['email'], name: 'users_email_unique' }],
  }
);

export default User;