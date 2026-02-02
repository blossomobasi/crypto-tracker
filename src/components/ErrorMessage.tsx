import { PiWarningCircleBold } from "react-icons/pi";

interface ErrorMessageProps {
	message: string;
	onRetry?: () => void;
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
	return (
		<div className="flex flex-col items-center justify-center min-h-[200px] p-4">
			<div className="text-center max-w-md">
				<div className="text-red-500 mb-3 flex items-center justify-center">
					<PiWarningCircleBold size={30} />
				</div>
				<h3 className="text-lg font-medium text-gray-900 mb-1">Something went wrong</h3>
				<p className="text-gray-600 mb-4">{message}</p>
				{onRetry && (
					<button
						onClick={onRetry}
						className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded transition-colors"
					>
						Try Again
					</button>
				)}
			</div>
		</div>
	);
};

export default ErrorMessage;
