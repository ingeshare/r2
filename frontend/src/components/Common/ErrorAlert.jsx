import { AlertCircle } from 'lucide-react';

export const ErrorAlert = ({ mensaje, onClose }) => {
  if (!mensaje) return null;

  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-3">
      <AlertCircle size={20} />
      <span>{mensaje}</span>
      {onClose && (
        <button 
          onClick={onClose}
          className="ml-auto font-bold"
        >
          ✕
        </button>
      )}
    </div>
  );
};