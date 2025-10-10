import React from 'react';
import { Card } from '../../components/Card';


export const SettingRow = ({ title, description, children }) => (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-4 border-b gap-2">
        <div>
            <h4 className="font-semibold text-gray-800">{title}</h4>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        <div className="flex-shrink-0">
            {children}
        </div>
    </div>
);

const ToggleSwitch = ({ enabled, setEnabled }) => (
    <button
        onClick={() => setEnabled(!enabled)}
        className={`${
            enabled ? 'bg-blue-600' : 'bg-gray-200'
        } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
    >
        <span
            className={`${
                enabled ? 'translate-x-6' : 'translate-x-1'
            } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
        />
    </button>
);

export const SettingsPage = () => {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = React.useState(false);

    return (
        <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto">
            <Card>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Configurações</h2>

                <div className="space-y-2">
                    <SettingRow 
                        title="Editar Perfil"
                        description="Atualize suas informações pessoais e foto."
                    >
                         <button className="bg-gray-200 text-gray-800 text-sm font-semibold px-4 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400">
                            Editar
                        </button>
                    </SettingRow>

                    <SettingRow 
                        title="Notificações"
                        description="Receber alertas sobre suas linhas favoritas."
                    >
                        <ToggleSwitch enabled={notificationsEnabled} setEnabled={setNotificationsEnabled} />
                    </SettingRow>

                     <SettingRow 
                        title="Modo Escuro"
                        description="Ative o tema escuro para a aplicação."
                    >
                        <ToggleSwitch enabled={darkModeEnabled} setEnabled={setDarkModeEnabled} />
                    </SettingRow>
                </div>

                 <div className="mt-8 pt-6 border-t">
                     <button className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Salvar Alterações
                    </button>
                </div>
            </Card>
        </div>
    );
};

