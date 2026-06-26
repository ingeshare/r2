import { obtenerRangoCumplimiento } from '../../utils/helpers';

export const IndicadorGauge = ({ porcentaje }) => {
  const rango = obtenerRangoCumplimiento(porcentaje);
  
  // Calcular ángulo (0-180 grados)
  const angulo = (porcentaje / 100) * 180;

  return (
    <div className="flex flex-col items-center justify-center py-8">
      {/* SVG Gauge */}
      <svg viewBox="0 0 200 120" style={{ width: '100%', maxWidth: '300px', marginBottom: '1rem' }}>
        {/* Fondo */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          stroke="#e5e7eb"
          strokeWidth="20"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Progress */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          stroke={rango.color}
          strokeWidth="20"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${(angulo / 180) * 251.2} 251.2`}
        />

        {/* Needle */}
        <g transform={`rotate(${angulo} 100 100)`}>
          <line x1="100" y1="100" x2="100" y2="25" stroke="#374151" strokeWidth="2" />
          <circle cx="100" cy="100" r="4" fill="#374151" />
        </g>

        {/* Texto */}
        <text x="100" y="75" textAnchor="middle" fontSize="48" fontWeight="bold" fill={rango.color}>
          {porcentaje}%
        </text>
        <text x="100" y="95" textAnchor="middle" fontSize="14" fill="#6b7280">
          {rango.label}
        </text>
      </svg>

      {/* Escala */}
      <div className="w-full max-w-md">
        <div className="flex justify-between text-xs text-gray-600 mb-2">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
        <div className="flex gap-1">
          <div className="flex-1 h-2 bg-red-500 rounded-l"></div>
          <div className="flex-1 h-2 bg-orange-500"></div>
          <div className="flex-1 h-2 bg-yellow-400"></div>
          <div className="flex-1 h-2 bg-green-500 rounded-r"></div>
        </div>
      </div>

      {/* Rango */}
      <div className="mt-6 text-center">
        <p className="text-lg font-bold" style={{ color: rango.color }}>
          {rango.label}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          {porcentaje <= 25 && 'Implementar inmediatamente'}
          {porcentaje > 25 && porcentaje <= 50 && 'Acciones urgentes requeridas'}
          {porcentaje > 50 && porcentaje <= 75 && 'Mejoras pendientes'}
          {porcentaje > 75 && 'Bien encaminado'}
        </p>
      </div>
    </div>
  );
};