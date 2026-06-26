import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layout/MainLayout';
import { PreguntaCard } from '../components/Diagnostico/PreguntaCard';
import { Button, ErrorAlert, SuccessAlert, Loading } from '../components/Common';
import { PREGUNTAS_DIAGNOSTICO } from '../utils/constants';
import { diagnosticoService } from '../services/diagnosticoService';
import { FileText } from 'lucide-react';

export const Diagnostico = () => {
  const { empresaId } = useParams();
  const navigate = useNavigate();
  
  const [diagnosticoId, setDiagnosticoId] = useState(null);
  const [indiceActual, setIndiceActual] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Inicializar diagnóstico
  useEffect(() => {
    const iniciar = async () => {
      try {
        setCargando(true);
        const data = await diagnosticoService.crear(empresaId);
        setDiagnosticoId(data.id);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    iniciar();
  }, [empresaId]);

  const preguntaActual = PREGUNTAS_DIAGNOSTICO[indiceActual];
  const preguntasValidas = PREGUNTAS_DIAGNOSTICO.filter(p => !p.contextual);

  const handleRespuestaChange = (valor) => {
    setRespuestas(prev => ({
      ...prev,
      [preguntaActual.id]: {
        respuesta: valor,
        observaciones: prev[preguntaActual.id]?.observaciones || ''
      }
    }));
  };

  const handleObservacionesChange = (texto) => {
    setRespuestas(prev => ({
      ...prev,
      [preguntaActual.id]: {
        ...prev[preguntaActual.id],
        observaciones: texto
      }
    }));
  };

  const handleAnterior = () => {
    if (indiceActual > 0) {
      setIndiceActual(indiceActual - 1);
    }
  };

  const handleSiguiente = () => {
    if (indiceActual < PREGUNTAS_DIAGNOSTICO.length - 1) {
      setIndiceActual(indiceActual + 1);
    }
  };

  const handleFinalizar = async () => {
    try {
      setCargando(true);
      setError('');

      // Guardar todas las respuestas pendientes
      for (const [preguntaId, data] of Object.entries(respuestas)) {
        await diagnosticoService.guardarRespuesta(
          diagnosticoId,
          parseInt(preguntaId),
          data.respuesta,
          data.observaciones
        );
      }

      // Finalizar diagnóstico
      await diagnosticoService.finalizar(diagnosticoId);
      
      setSuccess('¡Diagnóstico completado!');
      
      setTimeout(() => {
        navigate(`/resultados/${diagnosticoId}`);
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  if (!diagnosticoId) return <Loading />;

  const progreso = Math.round(((indiceActual + 1) / PREGUNTAS_DIAGNOSTICO.length) * 100);

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <FileText size={32} className="text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Diagnóstico de Cumplimiento</h1>
            <p className="text-gray-600">Ley 1581 - Protección de Datos Personales</p>
          </div>
        </div>

        {/* Alerts */}
        <ErrorAlert 
          mensaje={error} 
          onClose={() => setError('')}
        />
        <SuccessAlert 
          mensaje={success}
        />

        {/* Progreso */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Pregunta {indiceActual + 1} de {PREGUNTAS_DIAGNOSTICO.length}
            </span>
            <span className="text-sm font-bold text-blue-600">{progreso}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progreso}%` }}
            ></div>
          </div>
        </div>

        {/* Pregunta */}
        <PreguntaCard
          pregunta={preguntaActual}
          respuesta={respuestas[preguntaActual.id]?.respuesta}
          observaciones={respuestas[preguntaActual.id]?.observaciones}
          onRespuestaChange={handleRespuestaChange}
          onObservacionesChange={handleObservacionesChange}
        />

        {/* Botones Navegación */}
        <div className="flex gap-4 mt-8 justify-between">
          <Button
            variant="secondary"
            onClick={handleAnterior}
            disabled={indiceActual === 0 || cargando}
          >
            ← Anterior
          </Button>

          <Button
            variant="secondary"
            onClick={() => navigate('/dashboard')}
            disabled={cargando}
          >
            Salir
          </Button>

          {indiceActual < PREGUNTAS_DIAGNOSTICO.length - 1 ? (
            <Button
              variant="primary"
              onClick={handleSiguiente}
              disabled={cargando}
            >
              Siguiente →
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleFinalizar}
              disabled={cargando}
              className="bg-green-600 hover:bg-green-700"
            >
              {cargando ? 'Finalizando...' : 'Finalizar Diagnóstico'}
            </Button>
          )}
        </div>
      </div>
    </MainLayout>
  );
};