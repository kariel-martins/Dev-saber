import { Link, useSearchParams } from "react-router-dom"; // Assumindo que usa react-router
import { NavBar } from "../components/NavBar";
import { validationMutate } from "@/hooks/auth/mutations/auth.mutation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/authContext";

export function SuccessPage() {
  const [query] = useSearchParams()
  const { login, user } = useAuth()
  const token = query.get("token") ?? ""
  const { mutateAsync: validetion } =  validationMutate()

   useEffect(() => {
    if (token) {
      validetion({token}).then((user)=> login(user))
    }
  }, [token, validetion])
  
  return (
    <div className="bg-gray-50 min-h-screen pb-20 md:pb-0">
      {/* NavBar ativa agora que o usuário está validado */}
      <NavBar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mx-auto text-center">
          
          {/* Ícone de Sucesso com Animação de Surgimento */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 text-green-600 rounded-full mb-8 animate-bounce">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-12 w-12"
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Conta Confirmada! 🎉
          </h1>
          
          <p className="text-lg text-gray-600 mb-10">
            Obrigado por validar o seu e-mail. Agora você tem acesso total para criar enquetes, 
            votar e participar da nossa comunidade.
          </p>

          {/* Grid de Ações Principais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            <Link 
              to={`/create-poll/${user?.user_id}`} 
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-indigo-100 hover:border-indigo-500 hover:shadow-md transition-all group"
            >
              <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">📊</span>
              <span className="font-bold text-gray-800">Criar Enquete</span>
              <span className="text-xs text-gray-500 text-center mt-1">Lence uma pergunta para o mundo</span>
            </Link>

            <Link 
              to="/" 
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-indigo-100 hover:border-indigo-500 hover:shadow-md transition-all group"
            >
              <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">🔍</span>
              <span className="font-bold text-gray-800">Explorar Feed</span>
              <span className="text-xs text-gray-500 text-center mt-1">Veja o que as pessoas estão votando</span>
            </Link>
          </div>

          {/* Botão de Atalho Secundário */}
          <Link 
            to="/profile" 
            className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
          >
            Completar meu perfil →
          </Link>

        </div>
      </main>

      {/* Footer Mobile Ativo */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-10">
        <div className="flex justify-around items-center h-16">
           <Link to="/" className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
            <span className="text-xl">🏠</span>
            <span className="text-xs">Home</span>
           </Link>
           <Link to="/profile" className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
            <span className="text-xl">👤</span>
            <span className="text-xs">Perfil</span>
           </Link>
        </div>
      </footer>
    </div>
  );
}