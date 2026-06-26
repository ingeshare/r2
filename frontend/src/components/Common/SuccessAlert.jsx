import { CheckCircle } from 'lucide-react';

export const SuccessAlert = ({ mensaje, onClose }) => {
  if (!mensaje) return null;

  return (
    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-3">
      <CheckCircle size={20} />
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