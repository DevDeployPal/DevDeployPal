const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Deployment = sequelize.define('Deployment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    repoName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    commitMessage: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('success', 'failure', 'processing'),
        allowNull: false,
    },
    aiFeedback: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    deployTime: {
        type: DataTypes.DATE,
        allowNull: false,
    },  
    moodRating: {
        type: DataTypes.STRING,
        allowNull: true,
    }
});
    return Deployment;
};