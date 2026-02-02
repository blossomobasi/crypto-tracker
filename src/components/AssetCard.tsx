import { CryptoAsset } from "../types/crypto";
import { formatCurrency, formatPercentage, formatLargeNumber } from "../utils/formatters";

interface AssetCardProps {
	asset: CryptoAsset;
}

const AssetCard = ({ asset }: AssetCardProps) => {
	const priceChange = formatPercentage(asset.price_change_percentage_24h);

	return (
		<div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
			<div className="flex items-start justify-between mb-4">
				<div className="flex items-center gap-3">
					<img src={asset.image} alt={asset.name} className="w-12 h-12 rounded-full" loading="lazy" />
					<div>
						<h3 className="text-lg font-bold text-gray-900">{asset.name}</h3>
						<p className="text-sm text-gray-500 uppercase font-medium">{asset.symbol}</p>
					</div>
				</div>
				<span className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
					#{asset.market_cap_rank}
				</span>
			</div>

			<div className="space-y-3">
				<div>
					<p className="text-sm text-gray-500 mb-1">Current Price</p>
					<p className="text-2xl font-bold text-gray-900">{formatCurrency(asset.current_price)}</p>
				</div>

				<div className="flex items-center gap-2">
					<p className="text-sm text-gray-500">24h Change:</p>
					<p className={`text-sm font-semibold ${priceChange.colorClass}`}>{priceChange.text}</p>
				</div>

				<div className="pt-3 border-t border-gray-200 grid grid-cols-2 gap-4">
					<div>
						<p className="text-xs text-gray-500 mb-1">Market Cap</p>
						<p className="text-sm font-semibold text-gray-900">{formatLargeNumber(asset.market_cap)}</p>
					</div>
					<div>
						<p className="text-xs text-gray-500 mb-1">24h Volume</p>
						<p className="text-sm font-semibold text-gray-900">{formatLargeNumber(asset.total_volume)}</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AssetCard;
