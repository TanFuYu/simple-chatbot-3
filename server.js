require('dotenv').config();
const express = require('express');
const path = require('path');
const { OpenAIAPI } = require('./openai');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/getChatbotResponse', async (req, res) => {
    try {
        const userMessage = req.body.userMessage;

        const chatbotResponse = await OpenAIAPI.generateResponse(userMessage);

        res.json({ chatbotResponse });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong" });
    }
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
