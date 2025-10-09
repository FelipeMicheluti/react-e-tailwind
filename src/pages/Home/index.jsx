import { Navbar } from '../../components/Navbar';
import { Card } from '../../components/Card';
import { CalendarIcon } from '../../components/Icons'

export const HomePage = () => {
    const calendarDays = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
    const calendarDates = Array.from({ length: 31 }, (_, i) => i + 1);

    return ( 
  
 <main className="w-full">
         <Navbar/>
            <h1>home</h1>
      
        <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Coluna da Esquerda */}
            <div className="lg:col-span-1 space-y-6">
               
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2 text-gray-800 ">
                            <CalendarIcon />
                            <h2 className="font-bold text-lg">Setembro 08</h2>
                        </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-sm">
                        {calendarDays.map(day => <div key={day} className="font-semibold text-gray-500">{day}</div>)}
                        {Array(2).fill(null).map((_, i) => <div key={`empty-${i}`}></div>)}
                        {calendarDates.slice(0, 31).map(date => (
                            <div key={date} className={`p-2 rounded-full cursor-pointer ${date === 8 ? 'bg-red-500 text-white' : 'hover:bg-gray-100'}`}>
                                {date}
                            </div>
                        ))}
                    </div>
                </Card>
                <Card>
                    <h3 className="font-bold text-lg mb-4">Chegada</h3>
                    <ul className="space-y-4">
                        {['Maria Luiza', 'Vale verde', 'Ieda/Indaia', 'rodoviaria'].map(name => (
                            <li key={name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center">
                                    <div className="w-8 h-8 bg-gray-300 rounded-full mr-3 flex-shrink-0"></div>
                                    <span className="font-medium text-gray-700 truncate">{name}</span>
                                </div>
                                <span className="text-gray-500">9m</span>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
   
            <div className="lg:col-span-2">
                <Card className="h-full">
                    <h2 className="text-2xl font-bold mb-1">Rua. Nove de Julho</h2>
                    <p className="text-gray-500 mb-6"></p>
                    <div className="space-y-6">
                        {[1, 2, 3].map(item => (
                            <div key={item} className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                                <div className="w-full sm:w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-lg mb-1">Cecap - ♿</h3>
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
        </div>
        </main>
    )
}
