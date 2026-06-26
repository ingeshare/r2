import { useState } from 'react';
import { HelpCircle } from 'lucide-react';

export const PreguntaCard = ({ 
  pregunta, 
  respuesta, 
  observaciones,
  onRespuestaChange,
  onObservacionesChange 
}) => {
  const [mostrarAyuda, setMostrarAyuda] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Pregunta {pregunta.id}
          </h3>
          <p className="text-gray-700 text-base">{pregunta.texto}</p>
        </div>
        <button
          onClick={() => setMostrarAyuda(!mostrarAyuda)}
          className="ml-4 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
          title="Ver ayuda"
        >
          <HelpCircle size={24} />
        </button>
      </div>

      {/* Ayuda */}
      {mostrarAyuda && (
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
          <p className="text-sm text-gray-700">{pregunta.ayuda}</p>
        </div>
      )}

      {/* Opciones */}
      <div className="space-y-3">
        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
          <input
            type="radio"
            name={`pregunta_${pregunta.id}`}
            value="true"
            checked={respuesta === true}
            onChange={() => onRespuestaChange(true)}
            className="w-5 h-5 text-green-600 cursor-pointer"
          />
          <span className="font-medium text-gray-700">Sí</span>
        </label>

        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
          <input
            type="radio"
            name={`pregunta_${pregunta.id}`}
            value="false"
            checked={respuesta === false}
            onChange={() => onRespuestaChange(false)}
            className="w-5 h-5 text-red-600 cursor-pointer"
          />
          <span className="font-medium text-gray-700">No</span>
        </label>
      </div>

      {/* Observaciones */}
      {respuesta !== null && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Observaciones (opcional)
          </label>
          <textarea
            value={observaciones || ''}
            onChange={(e) => onObservacionesChange(e.target.value)}
            placeholder="Añade cualquier detalle o contexto..."
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Peso */}
      {pregunta.peso > 0 && (
        <div className="pt-2 border-t border-gray-200 text-sm text-gray-600">
          <span className="font-medium">Peso:</span> {pregunta.peso}%
        </div>
      )}
    </div>
  );
};