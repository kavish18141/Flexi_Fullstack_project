import React from 'react';
import { LogOut, Award, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Award className="w-7 h-7 text-indigo-600" />
          <h1 className="text-2xl font-bold text-indigo-600">Quiz Dashboard</h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
            <User className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700 font-medium">{user?.username || 'Student'}</span>
          </div>
          <Button primary={false} onClick={logout} className="flex items-center px-4 py-2">
            <LogOut className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
