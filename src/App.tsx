import { useState, useMemo } from "react";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { HiOutlineEmojiSad } from "react-icons/hi";

import { useCryptoAssets } from "./hooks/useCryptoAssets";

import AssetCard from "./components/AssetCard";
import SearchBar from "./components/SearchBar";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";

const App = () => {
	const { assets, loading, error, refresh } = useCryptoAssets();
	const [searchTerm, setSearchTerm] = useState<string>("");

	// Filter assets based on search term
	const filteredAssets = useMemo(() => {
		if (!searchTerm.trim()) return assets;

		const lowerSearchTerm = searchTerm.toLowerCase();
		return assets.filter(
			(asset) =>
				asset.name.toLowerCase().includes(lowerSearchTerm) || asset.symbol.toLowerCase().includes(lowerSearchTerm),
		);
	}, [assets, searchTerm]);

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
			{/* Header */}
			<header className="bg-white shadow-sm border-b border-gray-200">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
					<div className="flex items-center gap-3">
						<div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-xl">
							<AiOutlineDollarCircle className="text-white" size={30} />
						</div>

						<div>
							<h1 className="text-3xl font-bold text-gray-900">Crypto Tracker</h1>
							<p className="text-sm text-gray-600 mt-1">Real-time cryptocurrency market data</p>
						</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Search and Refresh Controls */}
				{!loading && !error && <SearchBar onSearch={setSearchTerm} onRefresh={refresh} isRefreshing={loading} />}

				{/* Loading State */}
				{loading && <LoadingSpinner />}

				{/* Error State */}
				{error && <ErrorMessage message={error} onRetry={refresh} />}

				{/* Assets */}
				{!loading && !error && (
					<>
						{filteredAssets.length > 0 ? (
							<>
								<div className="mb-4 text-sm text-gray-600">
									Showing {filteredAssets.length} of {assets.length} assets
									{searchTerm && ` matching "${searchTerm}"`}
								</div>
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
									{filteredAssets.map((asset) => (
										<AssetCard key={asset.id} asset={asset} />
									))}
								</div>
							</>
						) : (
							<div className="text-center py-12">
								<HiOutlineEmojiSad className="mx-auto h-12 w-12 text-gray-400" />

								<h3 className="mt-2 text-sm font-medium text-gray-900">No assets found</h3>
								<p className="mt-1 text-sm text-gray-500">Try adjusting your search term</p>
							</div>
						)}
					</>
				)}
			</main>
		</div>
	);
};

export default App;
