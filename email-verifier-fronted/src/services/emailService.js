import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const verifyEmail = async (email) => {
    try {
        const response = await axios.post(
            `${BASE_URL}/api/email/verify`,
            { email }
        );
        return response.data;
    } catch (error) {
        throw new Error(
            error.response?.data?.message || "Server se connect nahi ho paya!"
        );
    }
};