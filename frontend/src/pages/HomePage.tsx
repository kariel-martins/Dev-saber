import { useAuth } from "@/contexts/authContext";
import { NavBar } from "../components/NavBar";
import { PollCard } from "../components/pollCard";
import { useGetAllPoll } from "@/hooks/polls/mutations/poll.mutate";

export function Home() {
    const { user, logout } = useAuth()
    const { data: polls, isLoading, error } = useGetAllPoll(user?.user_id)
    return (
        <div className="bg-gray-50 min-h-screen pb-20 md:pb-0">
           <NavBar/>

            {/* 2. CONTEÚDO PRINCIPAL (FEED DE ENQUETES) */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Feed de Enquetes Populares</h1>
                
                {/* Área de Filtros e Ordenação */}
                <div className="flex justify-between items-center mb-6 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="flex space-x-4">
                        <button className="text-sm font-medium text-white bg-indigo-600 px-4 py-2 rounded-lg shadow">
                            Mais Recentes
                        </button>
                        <button className="text-sm font-medium text-gray-600 hover:text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50">
                            Mais Populares
                        </button>
                        <button className="text-sm font-medium text-gray-600 hover:text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50">
                            Encerrando em Breve
                        </button>
                    </div>
                    
                    <div className="relative">
                        <select className="block appearance-none w-full bg-white border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                            <option>Todas as Categorias</option>
                            <option>Tecnologia</option>
                            <option>Esportes</option>
                            <option>Culinária</option>
                        </select>
                    </div>
                </div>

                {/* LISTA/GRID DE ENQUETES (Feed) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Mapeando os dados mock para renderizar os cards */}
                    {isLoading? (<div>Carregando...</div>): error || !polls ? (<div>Error ao carregar enquetes</div>): polls.length === 0 ? (<div>Não há enquetes no momento</div>) : polls.map(poll => (
                        <PollCard key={poll.id} poll={poll} />
                    ))}
                </div>
                
                <div className="py-12 text-center text-gray-400 text-sm">
                    Fim do feed de enquetes. Carregar mais...
                </div>
                
            </main>

            {/* 3. BARRA DE NAVEGAÇÃO MOBILE (FOOTER) */}
            <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-10">
                <div className="flex justify-around items-center h-16">
                    <a href="/home" className="flex flex-col items-center text-indigo-600">
                        <span className="text-xl">🏠</span>
                        <span className="text-xs">Home</span>
                    </a>
                    <a href="/my-polls" className="flex flex-col items-center text-gray-500 hover:text-gray-700">
                        <span className="text-xl">📝</span>
                        <span className="text-xs">Minhas</span>
                    </a>
                    <a href={`/create-poll/${user?.user_id}`} className="flex flex-col items-center justify-center -mt-6 w-14 h-14 bg-indigo-600 rounded-full shadow-xl text-white">
                        <span className="text-2xl font-light">+</span>
                    </a>
                    <a href="/profile" className="flex flex-col items-center text-gray-500 hover:text-gray-700">
                        <span className="text-xl">👤</span>
                        <span className="text-xs">Perfil</span>
                    </a>
                    <button onClick={logout} className="flex flex-col items-center text-gray-500 hover:text-gray-700 cursor-pointer">
                        <span className="text-xl">🚪</span>
                        <span className="text-xs">Sair</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};