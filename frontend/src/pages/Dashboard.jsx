import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/Common/Button';
import { MainLayout } from '../components/Layout/MainLayout';
import { Plus, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  const empresas = [
    {
      id: '1',
      nombre: 'Empresa Demo A',
      nit: '900123456',
      sector: 'Finanzas',
      tamaño: 'Mediana',
      ultimoDiagnostico: '2024-01-15'
    },
    {
      id: '2',
      nombre: 'Empresa Demo B',
      nit: '900654321',
      sector: 'Salud',
      tamaño: 'Grande',
      ultimoDiagnostico: null
    }
  ];

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-lg">
          <h1 className="text-3xl font-bold mb-2">
            ¡Bienvenido, {usuario?.nombre}!
          </h1>
          <p className="text-blue-100">
            Realiza diagnósticos de cumplimiento de la Ley 1581 de protección de datos
          </p>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Mis Empresas</h2>
          <Button
            variant="primary"
            onClick={() => navigate('/empresas/crear')}
            className="flex items-center gap-2"
          >
            <Plus size={20} />
            Nueva Empresa
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {empresas.map((empresa) => (
            <div key={empresa.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Briefcase className="text-blue-600" size={32} />
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">
                      {empresa.nombre}
                    </h3>
                    <p className="text-sm text-gray-500">NIT: {empresa.nit}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <p><span className="font-medium">Sector:</span> {empresa.sector}</p>
                <p><span className="font-medium">Tamaño:</span> {empresa.tamaño}</p>
                {empresa.ultimoDiagnostico && (
                  <p><span className="font-medium">Último diagnóstico:</span> {empresa.ultimoDiagnostico}</p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="primary"
                  className="flex-1 text-sm"
                  onClick={() => navigate(`/diagnostico/${empresa.id}`)}
                >
                  Nuevo Diagnóstico
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1 text-sm"
                  onClick={() => navigate(`/empresas/${empresa.id}`)}
                >
                  Ver Detalles
                </Button>
              </div>
            </div>
          ))}
        </div>

        {empresas.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Briefcase size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">No tienes empresas registradas</p>
            <Button
              variant="primary"
              onClick={() => navigate('/empresas/crear')}
            >
              Crear Primera Empresa
            </Button>
          </div>
        )}
      </div>
    </MainLayout>
  );
};