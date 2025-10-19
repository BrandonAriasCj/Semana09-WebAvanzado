'use client';

interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="text-center py-20">
      <div className="bg-white rounded-lg p-8 max-w-md mx-auto shadow-md border border-gray-200">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
          ⚠️
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">¡Oops! Algo salió mal</h3>
        <p className="text-gray-600 mb-6">{message}</p>
        <button
          onClick={handleRetry}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md text-white font-medium transition-colors"
        >
          Reintentar
        </button>
      </div>
    </div>
  );
}