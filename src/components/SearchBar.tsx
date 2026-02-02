import { useState, ChangeEvent } from "react";
import { FiRefreshCcw } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
import { LiaTimesSolid } from "react-icons/lia";

interface SearchBarProps {
	onSearch: (searchTerm: string) => void;
	onRefresh: () => void;
	isRefreshing?: boolean;
}

const SearchBar = ({ onSearch, onRefresh, isRefreshing = false }: SearchBarProps) => {
	const [searchTerm, setSearchTerm] = useState<string>("");

	const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
		const value = e.target.value;
		setSearchTerm(value);
		onSearch(value);
	};

	const handleClear = (): void => {
		setSearchTerm("");
		onSearch("");
	};

	return (
		<div className="flex flex-col sm:flex-row gap-4 mb-6">
			<div className="relative flex-1">
				<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
					<IoSearch className="h-5 w-5 text-gray-400" />
				</div>
				<input
					type="text"
					placeholder="Search by name or symbol..."
					value={searchTerm}
					onChange={handleSearchChange}
					className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
				/>
				{searchTerm && (
					<button
						onClick={handleClear}
						className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
					>
						<LiaTimesSolid className="h-5 w-5 text-gray-400 hover:text-gray-600" />
					</button>
				)}
			</div>
			<button
				onClick={onRefresh}
				disabled={isRefreshing}
				className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors duration-200 whitespace-nowrap"
			>
				<FiRefreshCcw className="h-5 w-5" />
				Refresh
			</button>
		</div>
	);
};

export default SearchBar;
