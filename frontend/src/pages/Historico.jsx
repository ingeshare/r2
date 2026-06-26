import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layout/MainLayout';
import { Loading, ErrorAlert } from '../components/Common';
import { diagnosticoService } from '../services/diagnosticoService';
import { formatearFecha, obtenerRangoCumplimiento } from '../utils/helpers';
import { History, Eye, Download } from 'lucide-react';
import { Button } from '../components/Common';

export const Historico = () => {
  const navigate = useNavigate();
  const [diagnosticos, setDiagnosticos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const cargarDiagnosticos = async () => {
      try {
        // TODO: Obtener empresa_id del contexto o parámetro
        // Por ahora usamos mock
        setDiagnosticos([
          {
            id: '1',
            fecha_creacion: new Date().toISOString(),
            porcentaje_cumplimiento: 80,
            estado: 'completado',
            brechas_count: 2
          },
          {
            id: '2',
            fecha_creacion: new Date(Date.now() - 86400000).toISOString(),
            porcentaje_cumplimiento: 65,
            estado: 'completado',
            brechas_count: 5
          }
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarDiagnosticos();
  }, []);

  if (cargando) return <Loading />;

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <History size={32} className="text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Histórico de Diagnósticos</h1>
            <p className="text-gray-600">Visualiza tus diagnósticos anteriores</p>
          </div>
        </div>

        <ErrorAlert 
          mensaje={error} 
          onClose={() => setError('')}
        />

        {/* Tabla */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Fecha</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Cumplimiento</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Estado</th>
                <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Brechas</th>
                <th className="px-6 py-3 text-right text-sm font-bold text-gray-900">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {diagnosticos.map((diag) => {
                const rango = obtenerRangoCumplimiento(diag.porcentaje_cumplimiento);
                return (
                  <tr key={diag.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {formatearFecha(diag.fecha_creacion)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: rango.color }}
                        ></div>
                        <span 
                          className="font-bold text-sm"
                          style={{ color: rango.color }}
                        >
                          {diag.porcentaje_cumplimiento}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        {diag.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {diag.brechas_count}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => navigate(`/resultados/${diag.id}`)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      >
                        <Eye size={16} />
                        Ver
                      </button>
                      <button
                        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition"
                      >
                        <Download size={16} />
                        PDF
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {diagnosticos.length === 0 && (
            <div className="p-12 text-center">
              <History size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600">No hay diagnósticos anteriores</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};