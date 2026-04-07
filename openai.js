class OpenAIAPI {
    static async generateResponse(userMessage) {
        const apiKey = process.env.OPENAI_API_KEY;

        if (!apiKey) {
            throw new Error("Missing OPENAI_API_KEY in .env");
        }

        const endpoint = 'https://api.openai.com/v1/chat/completions';

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: "You are a helpful chatbot. Respond in plain text, no Markdown." },
                    { role: "user", content: userMessage }
                ],
                max_tokens: 1500
            }),
        });

        const responseData = await response.json();

        if (!response.ok) {
            console.error("OpenAI API error:", responseData);
            throw new Error("OpenAI API request failed");
        }

        console.log('Response from OpenAI API:', responseData);

        if (
            responseData.choices &&
            responseData.choices.length > 0 &&
            responseData.choices[0].message
        ) {
            return responseData.choices[0].message.content.trim();
        } else {
            return "Sorry, I couldn't understand that.";
        }
    }
}

module.exports = { OpenAIAPI };