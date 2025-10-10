import React, { useState } from 'react';
import { Card } from '../../components/Card';


const scheduleData = [
    { line: '202', from: 'Centro', to: 'Vila Xavier', next: '15:10', frequency: '20min' },
    { line: '310', from: 'Rodoviária', to: 'Jd. Botânico', next: '15:15', frequency: '30min' },
    { line: '105', from: 'Terminal', to: 'Yolanda Ópice', next: '15:25', frequency: '25min' },
    { line: '440', from: 'Centro', to: 'Parque São Paulo', next: '15:30', frequency: '15min' },
    { line: '201', from: 'Terminal', to: 'Jd. América', next: '15:40', frequency: '20min' },
];

export const BusSchedulePage = () => {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState(scheduleData); 
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const searchTerm = search.trim().toLowerCase();
    setSearched(true);
    
    if (!searchTerm) {
        setResults(scheduleData);
        return;
    }
    
    const filteredData = scheduleData.filter(
        item => item.line.includes(searchTerm) || 
                item.to.toLowerCase().includes(searchTerm) ||
                item.from.toLowerCase().includes(searchTerm)
    );
    setResults(filteredData);
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-4xl mx-auto">
        <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Consultar Horários de Ônibus</h2>
            <p className="text-gray-600 mb-6">Busque pela linha, origem ou destino.</p>
            
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 mb-6">
                <input 
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Ex: 202 ou Vila Xavier"
                    className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                    type="submit"
                    className="bg-blue-600 text-white font-bold py-2 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Buscar
                </button>
            </form>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-600 uppercase">Linha</th>
                            <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-600 uppercase">Origem</th>
                            <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-600 uppercase">Destino</th>
                            <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-600 uppercase">Próximo</th>
                            <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-600 uppercase">Frequência</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.length > 0 ? (
                            results.map((item, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="py-3 px-4 border-b font-bold text-gray-800">{item.line}</td>
                                    <td className="py-3 px-4 border-b text-gray-700">{item.from}</td>
                                    <td className="py-3 px-4 border-b text-gray-700">{item.to}</td>
                                    <td className="py-3 px-4 border-b text-blue-600 font-semibold">{item.next}</td>
                                    <td className="py-3 px-4 border-b text-gray-700">{item.frequency}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center py-6 text-gray-500">
                                    Nenhum resultado encontrado para sua busca.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
    </div>
  );
};