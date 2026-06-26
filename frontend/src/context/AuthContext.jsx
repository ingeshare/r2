import { createContext, useState, useEffect } from 'react';
import { guardarToken, obtenerToken, eliminarToken } from '../utils/helpers';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const verificarSesion = async () => {
      const token = obtenerToken();
      if (token) {
        setUsuario({
          id: '1',
          nombre: 'Usuario Demo',
          email: 'demo@cavaltec.com'
        });
      }
      setCargando(false);
    };

    verificarSesion();
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      const usuario = {
        id: '1',
        nombre: 'Usuario Demo',
        email: email
      };
      setUsuario(usuario);
      guardarToken('token-demo-123');
      return usuario;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const logout = () => {
    setUsuario(null);
    eliminarToken();
    setError(null);
  };

  const registrar = async (email, password, nombre) => {
    try {
      setError(null);
      const usuario = {
        id: '1',
        nombre: nombre,
        email: email
      };
      setUsuario(usuario);
      guardarToken('token-demo-123');
      return usuario;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    usuario,
    cargando,
    error,
    login,
    logout,
    registrar,
    autenticado: !!usuario
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};