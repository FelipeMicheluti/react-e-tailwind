import {React} from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronLeftIcon, SearchIcon, BellIcon } from '../Icons';

export const Header = () => {
    const location = useLocation();
    
    const getPageTitle = () => {
        switch(location.pathname) {
            case '/': return 'Painel Principal';
            case '/dashboard': return 'Dashboard de Dados';
            case '/horarios': return 'Horários de Ônibus';
            case '/settings': return 'Configurações';
            default: return 'Página';
        }
    };

    return (
        <header className="bg-blue-300 p-4 flex items-center justify-between border-b border-gray-200 sticky top-0 z-10">
            <div className="flex items-center">
                <button className="text-gray-500 hover:text-gray-800 mr-4">
                    <ChevronLeftIcon />
                </button>
                <h1 className="text-xl font-bold text-gray-800 hidden sm:block">{getPageTitle()}</h1>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
                <div className="relative w-40 sm:w-64">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <SearchIcon width={20} height={20}/>
                    </span>
                    <input 
                        type="text" 
                        placeholder="Pesquisar..." 
                        className="bg-gray-100 w-full pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    />
                </div>
                <button className="text-gray-500 hover:text-gray-800 relative p-2 rounded-full hover:bg-gray-100">
                    <BellIcon />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full"></span>
                </button>
                <div className="w-10 h-10 bg-gray-300 rounded-full cursor-pointer flex-shrink-0">
                    {/* Imagem do usuário aqui */}
                </div>
            </div>
        </header>
    );
};