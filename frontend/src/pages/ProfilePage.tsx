import { NavBar } from '@/components/NavBar';
import React, { useState, type  ChangeEvent, type FormEvent } from 'react';

interface UserStats {
    pollsCreated: number;
    totalVotesCast: number;
}

interface UserData {
    name: string;
    email: string;
    username: string;
    bio: string;
    joinDate: string;
    stats: UserStats;
}

interface EditableUserData {
    name: string;
    bio: string;
}

const mockUser: UserData = {
    name: 'Júlio Diniz',
    email: 'julio.diniz@exemplo.com',
    username: 'JulioPollster',
    bio: 'Entusiasta de tecnologia e criador de enquetes sobre culinária.',
    joinDate: 'Janeiro de 2024',
    stats: {
        pollsCreated: 15,
        totalVotesCast: 350,
    }
};

export const ProfilePage: React.FC = () => {
    const [userData, setUserData] = useState<EditableUserData>({
        name: mockUser.name,
        bio: mockUser.bio,
    });
    const [isEditing, setIsEditing] = useState<boolean>(false);

    const handleEditChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setUserData(prevData => ({ ...prevData, [name]: value }));
    };

    const handleSaveProfile = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Perfil salvo:", userData);
        alert("Perfil atualizado com sucesso!");
        setIsEditing(false);
    };
    
    const handleLogout = () => {
        alert("Sessão encerrada. Redirecionando para o login...");
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-8">
            <NavBar/>
            <main className="max-w-4xl mx-auto px-4 pt-6 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8">👤 Meu Perfil</h1>

                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                    
                    <div className="flex flex-col items-center border-b pb-6 mb-6">
                        <div className="w-24 h-24 rounded-full bg-indigo-500 flex items-center justify-center text-white text-3xl font-bold mb-4">
                            {mockUser.name.charAt(0)}
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">{userData.name}</h2>
                        <p className="text-sm text-gray-500">@{mockUser.username}</p>
                    </div>

                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Informações da Conta</h3>
                    
                    <form onSubmit={handleSaveProfile} className="space-y-6">
                        
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={userData.name}
                                onChange={handleEditChange}
                                disabled={!isEditing}
                                className={`w-full border ${isEditing ? 'border-gray-300' : 'border-gray-100 bg-gray-50'} rounded-lg p-3`}
                            />
                        </div>

                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">Bio / Sobre Mim</label>
                            <textarea
                                name="bio"
                                id="bio"
                                rows={3}
                                value={userData.bio}
                                onChange={handleEditChange}
                                disabled={!isEditing}
                                className={`w-full border ${isEditing ? 'border-gray-300' : 'border-gray-100 bg-gray-50'} rounded-lg p-3`}
                            ></textarea>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <p className="w-full text-gray-500 bg-gray-50 border border-gray-100 rounded-lg p-3">{mockUser.email}</p>
                        </div>
                        
                        <div className="flex justify-end space-x-3 pt-4">
                            {isEditing ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsEditing(false);
                                            // Opcional: Reverter para o último estado salvo ou mockUser.bio/name
                                            setUserData({ name: mockUser.name, bio: mockUser.bio });
                                        }}
                                        className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md shadow-sm text-gray-700 hover:bg-gray-50"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                                    >
                                        Salvar Alterações
                                    </button>
                                </>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className="px-4 py-2 text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                                >
                                    Editar Perfil
                                </button>
                            )}
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Suas Estatísticas</h3>
                        <div className="flex justify-around bg-indigo-50 p-4 rounded-lg">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-indigo-700">{mockUser.stats.pollsCreated}</p>
                                <p className="text-sm text-indigo-600">Enquetes Criadas</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-indigo-700">{mockUser.stats.totalVotesCast}</p>
                                <p className="text-sm text-indigo-600">Total de Votos</p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm text-gray-600 mt-3">Membro desde **{mockUser.joinDate}**</p>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-center">
                            <button
                                onClick={handleLogout}
                                className="w-full md:w-auto px-6 py-2 text-sm font-medium text-red-600 border border-red-600 rounded-md hover:bg-red-50 transition duration-150"
                            >
                                🚪 Sair da Conta (Logout)
                            </button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};