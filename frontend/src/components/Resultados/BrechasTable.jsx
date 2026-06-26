import { AlertCircle } from 'lucide-react';

export const BrechasTable = ({ brechas }) => {
  const colorPrioridad = {
    CRÍTICA: '#DC2626',
    ALTA: '#F59E0B',
    MEDIA: '#FBBF24',
    BAJA: '#10B981'
  };

  if (!brechas || brechas.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <p className="text-green-700 font-medium">✅ No hay brechas identificadas</p>
        <p className="text-sm text-green-600">Excelente cumplimiento</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {brechas.map((brecha, idx) => (
        <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-start gap-4">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: colorPrioridad[brecha.prioridad] + '20' }}
            >
              <AlertCircle 
                size={20}
                style={{ color: colorPrioridad[brecha.prioridad] }}
              />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-gray-900">{brecha.titulo}</h4>
                <span 
                  className="text-xs font-bold px-2 py-1 rounded"
                  style={{
                    backgroundColor: colorPrioridad[brecha.prioridad] + '20',
                    color: colorPrioridad[brecha.prioridad]
                  }}
                >
                  {brecha.prioridad}
                </span>
              </div>
              <p className="text-sm text-gray-600">{brecha.descripcion}</p>
              <p className="text-xs text-gray-500 mt-2">
                <strong>Impacto:</strong> {brecha.impacto}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};