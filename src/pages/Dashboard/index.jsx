import React from 'react';
import { Card } from '../../components/Card';

export const DashboardPage = () => (
    <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filtros */}
        <div className="lg:col-span-1">
            <Card>
                <h3 className="font-bold text-lg mb-4">Filtros</h3>
                <div className="space-y-4 text-sm">
                    <div>
                        <label htmlFor="keywords" className="font-semibold text-gray-700">Keywords</label>
                        <input id="keywords" type="text" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="font-semibold block mb-2 text-gray-700">Checkbox</label>
                        {['Label', 'Label', 'Label', 'Label', 'Label'].map((label, index) => (
                            <div key={index} className="flex items-center mb-1">
                                <input id={`cb-${index}`} type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                                <label htmlFor={`cb-${index}`} className="ml-2 text-gray-600">{label}</label>
                            </div>
                        ))}
                    </div>
                    <div>
                        <label htmlFor="range" className="font-semibold text-gray-700">Range Slider</label>
                        <input id="range" type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2" />
                    </div>
                </div>
            </Card>
        </div>

        {/* Conteúdo Principal */}
        <div className="lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between mb-4 gap-2">
                <div className="flex rounded-md shadow-sm">
                    <button className="bg-white text-gray-800 font-semibold py-2 px-4 border border-gray-300 rounded-l-md text-sm hover:bg-gray-50 focus:z-10 focus:ring-2 focus:ring-blue-500">New</button>
                    <button className="bg-white text-gray-800 font-semibold py-2 px-4 border-t border-b border-gray-300 text-sm hover:bg-gray-50 focus:z-10 focus:ring-2 focus:ring-blue-500 -ml-px">Reascending</button>
                    <button className="bg-white text-gray-800 font-semibold py-2 px-4 border border-gray-300 rounded-r-md text-sm hover:bg-gray-50 focus:z-10 focus:ring-2 focus:ring-blue-500 -ml-px">Swap</button>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Card key={index} className="text-center">
                        <div className="w-full h-40 bg-gray-200 rounded-md mb-4 mx-auto"></div>
                        <h4 className="font-bold">TAL</h4>
                        <p className="text-sm text-gray-500">$0</p>
                    </Card>
                ))}
            </div>
        </div>
    </div>
);