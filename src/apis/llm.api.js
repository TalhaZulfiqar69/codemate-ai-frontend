import axios from "axios";

const apiBaseURL = "http://localhost:4000/api";

export const startChat = async(prompt) => {
    try {
        const result = await axios.post(`${apiBaseURL}/llm/chat`, { prompt });
        return result;
    } catch (error) {
        return error;
    }
}