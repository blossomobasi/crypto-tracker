import { useState, useEffect, useCallback } from "react";
import { fetchCryptoAssets } from "../services/cryptoApi";
import { CryptoAsset, UseCryptoAssetsReturn } from "../types/crypto";

export const useCryptoAssets = (): UseCryptoAssetsReturn => {
	const [assets, setAssets] = useState<CryptoAsset[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	const loadAssets = useCallback(async (): Promise<void> => {
		setLoading(true);
		setError(null);

		try {
			const data = await fetchCryptoAssets();
			setAssets(data);
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
			setError(errorMessage);
			console.error("Error fetching crypto assets:", err);
		} finally {
			setLoading(false);
		}
	}, []);

	// Load assets on component mount
	useEffect(() => {
		loadAssets();
	}, [loadAssets]);

	const refresh = useCallback((): void => {
		loadAssets();
	}, [loadAssets]);

	return {
		assets,
		loading,
		error,
		refresh,
	};
};
