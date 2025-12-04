const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    githubId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      comment: 'GitHub user ID'
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      comment: 'GitHub username'
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isEmail: true
      }
    },
    role: {
      type: DataTypes.ENUM('user', 'admin'),
      defaultValue: 'user',
      allowNull: false,
      comment: 'User role for access control'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
      comment: 'Whether the user account is active'
    },
    lastLogin: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Last login timestamp'
    }
  }, {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['githubId']
      }
    ]
  });

  return User;
};
