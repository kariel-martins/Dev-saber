import { useAuth } from "@/contexts/authContext";
import { Autorization } from "@/contexts/Authorization";
import { Link, NavLink } from "react-router-dom";

export function NavBar() {
  const { user } = useAuth();
  const { auth, loading } = Autorization();

  if (loading) return null;

  return (
    <div>
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Título */}
            <div className="shrink-0">
              <a href="/" className="text-2xl font-bold text-indigo-600">
                🗳️ PollApp
              </a>
            </div>

            {/* Links de Navegação (Desktop) */}
            <nav className="hidden md:flex space-x-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 px-3 py-2"
                    : "text-gray-500 hover:text-gray-700 px-3 py-2"
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/my-polls"
                className={({ isActive }) =>
                  isActive
                    ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 px-3 py-2"
                    : "text-gray-500 hover:text-gray-700 px-3 py-2"
                }
              >
                Minhas Enquetes
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive
                    ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 px-3 py-2"
                    : "text-gray-500 hover:text-gray-700 px-3 py-2"
                }
              >
                Perfil
              </NavLink>
            </nav>

            {/* Botão de Criar Enquete Rápido + Avatar */}

            <div className="flex items-center space-x-4">
              <a
                href={`/create-poll/${user?.user_id}`}
                className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                + Nova Enquete
              </a>
              {auth?.ok ? (
                <>
                  <span className="text-sm text-gray-700">
                    Olá, {user?.name ?? "Usuário"}
                  </span>
                </>
              ) : (
                <Link to="/signIn">
                  <div className="h-10 bg-blue-500 px-3 rounded-sm flex items-center justify-center text-white font-bold cursor-pointer">
                    Entrar
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
