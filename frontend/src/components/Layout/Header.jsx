import { useAuth } from '../../hooks/useAuth';
import { LogOut, User } from 'lucide-react';
import { Button } from '../Common/Button';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-blue-600">CAVALTEC</h1>
          <span className="text-xs text-gray-500 font-medium">Diagnóstico Ley 1581</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <User size={20} className="text-gray-600" />
            <span className="text-sm font-medium text-gray-700">
              {usuario?.nombre || 'Usuario'}
            </span>
          </div>
          <Button
            variant="secondary"
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm"
          >
            <LogOut size={16} />
            Salir
          </Button>
        </div>
      </div>
    </header>
  );
};