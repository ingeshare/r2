import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layout/MainLayout';
import { Input, Button, ErrorAlert, SuccessAlert } from '../components/Common';
import { empresaService } from '../services/empresaService';
import { SECTORES, TAMAÑOS } from '../utils/constants';
import { Building2 } from 'lucide-react';

export const CrearEmpresa = () => {
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    nombre_empresa: '',
    nit: '',
    sector: 'Finanzas',
    tamaño: 'Mediana',
    email_contacto: '',
    telefono: '',
    direccion: '',
    ciudad: ''
  });

  const validar = () => {
    const nuevosErrores = {};

    if (!form.nombre_empresa.trim()) 
      nuevosErrores.nombre_empresa = 'Nombre requerido';
    if (!form.nit.trim()) 
      nuevosErrores.nit = 'NIT requerido';
    if (!/^\d{6,12}$/.test(form.nit)) 
      nuevosErrores.nit = 'NIT debe tener 6-12 dígitos';
    if (!form.email_contacto.includes('@')) 
      nuevosErrores.email_contacto = 'Email inválido';
    if (!form.telefono.trim()) 
      nuevosErrores.telefono = 'Teléfono requerido';

    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validar()) return;

    try {
      setCargando(true);
      setError('');
      
      await empresaService.crear(form);
      setSuccess('¡Empresa creada exitosamente!');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Building2 size={32} className="text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Crear Nueva Empresa</h1>
            <p className="text-gray-600">Registra tu empresa para comenzar con los diagnósticos</p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <ErrorAlert 
            mensaje={error} 
            onClose={() => setError('')}
          />
          <SuccessAlert 
            mensaje={success}
          />

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nombre Empresa"
                placeholder="CAVALTEC S.A."
                value={form.nombre_empresa}
                onChange={handleChange}
                name="nombre_empresa"
                error={errors.nombre_empresa}
                required
              />
              <Input
                label="NIT"
                placeholder="900123456"
                value={form.nit}
                onChange={handleChange}
                name="nit"
                error={errors.nit}
                required
              />
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sector <span className="text-red-500">*</span>
                </label>
                <select
                  name="sector"
                  value={form.sector}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {SECTORES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tamaño <span className="text-red-500">*</span>
                </label>
                <select
                  name="tamaño"
                  value={form.tamaño}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {TAMAÑOS.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email Contacto"
                type="email"
                placeholder="contacto@empresa.com"
                value={form.email_contacto}
                onChange={handleChange}
                name="email_contacto"
                error={errors.email_contacto}
                required
              />
              <Input
                label="Teléfono"
                placeholder="+573001234567"
                value={form.telefono}
                onChange={handleChange}
                name="telefono"
                error={errors.telefono}
                required
              />
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Dirección"
                placeholder="Calle 50 #10-20"
                value={form.direccion}
                onChange={handleChange}
                name="direccion"
              />
              <Input
                label="Ciudad"
                placeholder="Bogotá"
                value={form.ciudad}
                onChange={handleChange}
                name="ciudad"
              />
            </div>

            {/* Botones */}
            <div className="flex gap-4 pt-4">
              <Button
                variant="secondary"
                onClick={() => navigate('/dashboard')}
                disabled={cargando}
              >
                Cancelar
              </Button>
              <Button
                variant="primary"
                disabled={cargando}
                className="flex-1"
              >
                {cargando ? 'Creando empresa...' : 'Crear Empresa'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
};