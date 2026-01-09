export function AwaitPage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20 md:pb-0">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mx-auto text-center">
          {/* Ícone Animado de E-mail */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full mb-6 animate-bounce">
            <span className="text-4xl">📧</span>
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            Quase lá! Verifique o seu e-mail
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Enviámos um link de confirmação para o seu e-mail. 
            Por favor, clique no link para validar a sua conta e começar a criar enquetes.
          </p>

          {/* Card Informativo estilo PollCard */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-100 mb-8">
            <h3 className="font-semibold text-gray-800 mb-2">Não recebeu o e-mail?</h3>
            <p className="text-sm text-gray-500 mb-4">
              Verifique a sua pasta de spam ou clique no botão abaixo para reenviar.
            </p>
            <button className="text-sm font-medium text-white bg-indigo-600 px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition-colors">
              Reenviar E-mail de Validação
            </button>
          </div>

          {/* Feedback Visual de Carregamento (Skeleton do Feed) */}
          <div className="opacity-40 pointer-events-none">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
              A carregar o seu feed...
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-32 bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="h-32 bg-gray-200 rounded-lg animate-pulse"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Mobile (Desativado/Opaco) */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-10 opacity-50">
        <div className="flex justify-around items-center h-16 pointer-events-none">
           <div className="flex flex-col items-center"><span className="text-xl">🏠</span><span className="text-xs">Home</span></div>
           <div className="flex flex-col items-center"><span className="text-xl">👤</span><span className="text-xs">Perfil</span></div>
        </div>
      </footer>
    </div>
  );
}