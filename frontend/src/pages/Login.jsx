import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Input, Button, ErrorAlert, SuccessAlert } from '../components/Common';
import { Mail, Lock } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  const validar = () => {
    const nuevosErrores = {};
    if (!email) nuevosErrores.email = 'Email es requerido';
    if (email && !email.includes('@')) nuevosErrores.email = 'Email inválido';
    if (!password) nuevosErrores.password = 'Contraseña es requerida';
    if (password && password.length < 6) nuevosErrores.password = 'Mínimo 6 caracteres';
    
    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validar()) return;

    try {
      setCargando(true);
      setError('');
      
      await login(email, password);
      setSuccess('¡Bienvenido! Redirigiendo...');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">CAVALTEC</h1>
          <p className="text-blue-100">Diagnóstico de Cumplimiento - Ley 1581</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Iniciar Sesión
          </h2>

          <ErrorAlert 
            mensaje={error} 
            onClose={() => setError('')}
          />
          <SuccessAlert 
            mensaje={success}
          />

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Correo Electrónico"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              required
            />

            <Input
              label="Contraseña"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              required
            />

            <Button
              variant="primary"
              className="w-full mt-6"
              disabled={cargando}
            >
              {cargando ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm font-medium text-gray-700 mb-2">🔓 Credenciales Demo:</p>
            <p className="text-xs text-gray-600">Email: demo@cavaltec.com</p>
            <p className="text-xs text-gray-600">Password: password123</p>
          </div>

          <p className="text-center text-gray-600 mt-6">
            ¿No tienes cuenta? 
            <a 
              href="/registro" 
              className="text-blue-600 font-medium hover:underline ml-1"
            >
              Crear cuenta
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};