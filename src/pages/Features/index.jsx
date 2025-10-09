import { Navbar } from "../../components/Navbar"
import { Card } from '../../components/Card';


export const FeaturesPage = () => {
    return (
        <main className="w-full">
           <Navbar />
            <h1> config</h1>

<div className="lg:col-span-2">
                <Card className="h-full">
                    <h2 className="text-2xl font-bold mb-1">CONFIGURAÇÃO</h2>
                    <p className="text-gray-500 mb-6"></p>
                    <div className="space-y-6">
                        {[1, 2, 3].map(item => (
                            <div key={item} className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                                <div className="w-full sm:w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-lg mb-1"></h3>
                                    <p className="text-gray-600 text-sm mb-3">
                                        5m
                                    </p>
                                    <button className="bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-1 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400">
                                        ⭐
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>


        </main>

    )
}
