import axios, { AxiosError } from "axios";
import { CryptoAsset } from "../types/crypto";

const BASE_URL = import.meta.env.VITE_API_URL;

// Create axios instance with default config
const cryptoApi = axios.create({
	baseURL: BASE_URL,
	timeout: 10000,
	headers: {
		"Content-Type": "application/json",
	},
});

export const fetchCryptoAssets = async (perPage: number = 50): Promise<CryptoAsset[]> => {
	try {
		const response = await cryptoApi.get<CryptoAsset[]>("/coins/markets", {
			params: {
				vs_currency: "usd",
				order: "market_cap_desc",
				per_page: perPage,
				page: 1,
				sparkline: false,
			},
		});
		return response.data;
	} catch (error) {
		const axiosError = error as AxiosError;

		// Handle different error types
		if (axiosError.response) {
			// Server responded with error status
			throw new Error(`Server Error: ${axiosError.response.status}`);
		} else if (axiosError.request) {
			// Request made but no response received
			throw new Error("Network Error: Please check your internet connection");
		} else {
			// Something else happened
			throw new Error("An unexpected error occurred");
		}
	}
};

export default cryptoApi;
