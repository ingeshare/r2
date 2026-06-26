import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layout/MainLayout';
import { IndicadorGauge } from '../components/Resultados/IndicadorGauge';
import { BrechasTable } from '../components/Resultados/BrechasTable';
import { Button, Loading, ErrorAlert } from '../components/Common';
import { resultadosService } from '../services/resultadosService';
import { formatearFecha } from '../utils/helpers';
import { DownloadCloud, BarChart3, CheckCircle, AlertCircle } from 'lucide-react';

export const Resultados = () => {
  const { diagnosticoId } = useParams();
  const navigate = useNavigate();
  
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [descargando, setDescargando] = useState(false);

  useEffect(() => {
    const cargarResultados = async () => {
      try {
        setCargando(true);
        const data = await resultadosService.obtener(diagnosticoId);
        setResultado(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarResultados();
  }, [diagnosticoId]);

  const handleDescargarPDF = async () => {
    try {
      setDescargando(true);
      const blob = await resultadosService.descargarPDF(diagnosticoId);
      
      // Crear descarga
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `diagnostico_${diagnosticoId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setError('Error al descargar PDF');
    } finally {
      setDescargando(false);
    }
  };

  if (cargando) return <Loading />;
  if (!resultado) return <div className="text-center p-8">No hay resultados</div>;

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 size={32} className="text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Resultados del Diagnóstico</h1>
              <p className="text-gray-600">Análisis de cumplimiento de Ley 1581</p>
            </div>
          </div>
          <Button
            variant="primary"
            onClick={handleDescargarPDF}
            disabled={descargando}
            className="flex items-center gap-2"
          >
            <DownloadCloud size={20} />
            {descargando ? 'Descargando...' : 'Descargar PDF'}
          </Button>
        </div>

        <ErrorAlert 
          mensaje={error} 
          onClose={() => setError('')}
        />

        {/* Gauge */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <IndicadorGauge porcentaje={resultado.porcentaje_cumplimiento} />
        </div>

        {/* Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle size={24} className="text-green-600" />
              <span className="text-gray-700 font-medium">Respuestas Completas</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {resultado.respuestas ? resultado.respuestas.length : 0}/11
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle size={24} className="text-orange-600" />
              <span className="text-gray-700 font-medium">Brechas Identificadas</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {resultado.brechas ? resultado.brechas.length : 0}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <BarChart3 size={24} className="text-blue-600" />
              <span className="text-gray-700 font-medium">Fecha Diagnóstico</span>
            </div>
            <p className="text-sm font-bold text-gray-600">
              {formatearFecha(resultado.fecha_creacion)}
            </p>
          </div>
        </div>

        {/* Brechas */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Brechas Identificadas</h2>
          <BrechasTable brechas={resultado.brechas} />
        </div>

        {/* Recomendaciones */}
        {resultado.recomendaciones && resultado.recomendaciones.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Plan de Mejora</h2>
            <div className="space-y-4">
              {resultado.recomendaciones.map((rec, idx) => (
                <div key={idx} className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                  <h4 className="font-bold text-gray-900 mb-2">{rec.titulo}</h4>
                  <p className="text-sm text-gray-700 mb-3">{rec.descripcion}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Tiempo:</span>
                      <p className="text-gray-600">{rec.tiempo_implementacion}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Prioridad:</span>
                      <p className="text-gray-600">{rec.prioridad}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Botones Finales */}
        <div className="flex gap-4">
          <Button
            variant="secondary"
            onClick={() => navigate('/dashboard')}
            className="flex-1"
          >
            Volver al Dashboard
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate('/historico')}
            className="flex-1"
          >
            Ver Histórico
          </Button>
        </div>
      </div>
    </MainLayout>
  );
};