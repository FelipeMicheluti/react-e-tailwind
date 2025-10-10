import {React} from 'react';
import { Card } from '../../components/Card';

import { HomeIcon } from '../../components/Icons';
import { Link } from 'react-router-dom';

export const HomePage = () => {
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <Card>
                <h2 className="text-2xl font-bold mb-1 text-gray-800">Bem-vindo ao Painel de Controle</h2>
                <p className="text-gray-500 mb-6">Utilize o menu lateral para navegar entre as seções.</p>
                <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                        <div className="w-full sm:w-32 h-32 bg-gray-300 rounded-lg flex-shrink-0 flex items-center justify-center">
                           <HomeIcon />
                        </div>
                        <div className="flex-grow">
                            <h3 className="font-bold text-lg mb-1 text-gray-800">Navegação Rápida</h3>
                            <p className="text-gray-600 text-sm mb-3">
                                Acesse os horários de ônibus, visualize o dashboard ou ajuste suas preferências nas configurações.
                            </p>
                            <Link to="/horarios" className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                                Ver Horários
                            </Link>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    
    );
};