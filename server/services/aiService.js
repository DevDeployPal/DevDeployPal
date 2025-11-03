// filepath: DevDeployPal/server/services/aiService.js

const axios = require('axios');

const AI_SERVICE_URL = 'https://api.example.com/ai'; // Replace with actual AI service URL

const getFeedback = async (inputData) => {
    try {
        const response = await axios.post(`${AI_SERVICE_URL}/feedback`, { data: inputData });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching feedback from AI service');
    }
};

const analyzeData = async (inputData) => {
    try {
        const response = await axios.post(`${AI_SERVICE_URL}/analyze`, { data: inputData });
        return response.data;
    } catch (error) {
        throw new Error('Error analyzing data with AI service');
    }
};

module.exports = {
    getFeedback,
    analyzeData,
};