import { CreatedPollRow } from '@/components/CreatedPollRow';
import { NavBar } from '@/components/NavBar';
import { VotedPollRow } from '@/components/VotedPollRow';
import { useAuth } from '@/contexts/authContext';
import { useGetAllMyPoll, useGetAllPollParticipated } from '@/hooks/polls/mutations/poll.mutate';
import { useState } from 'react';

// Dados de exemplo para simular enquetes criadas e votadas
const createdPolls = [
    { id: 101, title: "Qual framework JS usar em 2026?", status: "Ativa", votes: 450, date: "15/11/2025" },
    { id: 102, title: "Melhor destino de férias?", status: "Encerrada", votes: 1200, date: "01/10/2025" },
    { id: 103, title: "Cor do ano?", status: "Ativa", votes: 80, date: "05/12/2025" },
];

export function MyPollsPage() {
    // Estado para controlar a aba ativa: 'created' ou 'voted'
    const { user } = useAuth()
    const [activeTab, setActiveTab] = useState('created');
    const { data: participatedPolls, isLoading: participatedPollsLoading, error: paticipatedPollsError} = useGetAllPollParticipated(user?.user_id ?? "")
   
    const { data: myPolls, error: myPollsError } = useGetAllMyPoll(user?.user_id ?? "")

    console.log(myPolls)

    const isCreatedActive = activeTab;
    const isVotedActive = activeTab;

    // Classes Tailwind para as abas
    const tabClasses = (isActive: string) => 
        `px-4 py-2 text-sm font-medium border-b-2 transition duration-150 ease-in-out ${
            isActive === 'created'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        }`;
   
    return (
        <div className="bg-gray-50 min-h-screen">
            <NavBar/>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-6">📝 Minhas Atividades em Enquetes</h1>

                <div className="bg-white rounded-lg shadow-md mb-6">
                    <div className="flex border-b border-gray-200">
                        <button 
                            onClick={() => setActiveTab('created')} 
                            className={tabClasses(isCreatedActive)}
                        >
                            Enquetes que Criei ({createdPolls.length})
                        </button>
                        <button 
                            onClick={() => setActiveTab('voted')} 
                            className={tabClasses(isVotedActive)}
                        >
                            Enquetes que Votei ({participatedPolls?.length})
                        </button>
                    </div>

                    <div className="p-4 bg-white rounded-b-lg">
                        {isCreatedActive && (
                            <div className="overflow-x-auto">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Minhas Enquetes Publicadas</h2>
                                {!myPolls || myPollsError ? (<div>Error ao buscar enquetes</div>) : myPolls?.length > 0 ? (
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Criação</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Votos</th>
                                                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Ações</span></th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {myPolls.map(poll => (
                                                <CreatedPollRow key={poll.id} poll={poll} />
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="text-center py-10 text-gray-500">
                                        <p className="mb-4">Você ainda não criou nenhuma enquete.</p>
                                        <a href="/create-poll" className="text-indigo-600 hover:text-indigo-700 font-medium">
                                            Clique aqui para criar a primeira!
                                        </a>
                                    </div>
                                )}
                            </div>
                        )}

                        {isVotedActive && (
                            <div className="overflow-x-auto">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Enquetes que Você Participou</h2>
                                {!participatedPolls || paticipatedPollsError ? (<div>Error ao buscar enquetes</div>) : participatedPollsLoading ? (<div>Carregando resultados...</div>) : participatedPolls.length > 0 ? (
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Voto</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meu Voto</th>
                                                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Ações</span></th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {participatedPolls.map(poll => (
                                                <VotedPollRow key={poll.id} poll={poll} />
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="text-center py-10 text-gray-500">
                                        <p>Você ainda não participou de nenhuma enquete.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

            </main>
        </div>
    );
};