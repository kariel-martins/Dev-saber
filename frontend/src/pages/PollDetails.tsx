import { useParams } from "react-router-dom";
import { NavBar } from "@/components/NavBar";
import { useGetPollById } from "@/hooks/polls/mutations/poll.mutate";
import { CommentsPoll } from "@/components/commetsCard";

export function PollDetails() {
  const { poll_id } = useParams();

  const { data: poll, isLoading, error } = useGetPollById(poll_id ?? "undefined");

  if (isLoading)
    return (
      <div className="flex justify-center p-10 text-gray-500">
        Carregando detalhes...
      </div>
    );
  if (error || !poll)
    return (
      <div className="flex justify-center p-10 text-red-500">
        Enquete não encontrada.
      </div>
    );

  const totalVotes = poll.votes || 0;

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <NavBar />

      <main className="max-w-3xl mx-auto px-4 py-8">
        <button
          onClick={() => window.history.back()}
          className="flex items-center text-sm text-indigo-600 mb-6 hover:underline"
        >
          ← Voltar para o Feed
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {poll.image && (
            <img
              src={poll.image}
              alt={poll.title}
              className="w-full h-64 object-cover"
            />
          )}

          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                {poll.category}
              </span>
              <span className="text-gray-400 text-sm">
                Criada por:{" "}
                <span className="font-medium text-gray-700">
                  {poll.name_author}
                </span>
              </span>
            </div>

            <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
              {poll.title}
            </h1>
            <p className="text-gray-600 mb-8">
              {poll.description ||
                "Sem descrição disponível para esta enquete."}
            </p>

            <div className="space-y-6">
              {poll.options.map((option) => {
                const percentage =
                  totalVotes > 0
                    ? Math.round((option.voted_option / totalVotes) * 100)
                    : 0;

                const isSelected = 200 === option.voted_option;

                return (
                  <div key={option.id} className="relative">
                    <div className="flex justify-between mb-2">
                      <span
                        className={`font-semibold ${
                          isSelected ? "text-indigo-600" : "text-gray-700"
                        }`}
                      >
                        {option.text} {isSelected && " (Seu voto)"}
                      </span>
                      <span className="text-gray-500 font-medium">
                        {percentage}%
                      </span>
                    </div>

                    {/* Barra de Progresso */}
                    <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden border border-gray-200">
                      <div
                        className={`h-full transition-all duration-1000 ease-out ${
                          isSelected ? "bg-indigo-600" : "bg-gray-400"
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-400 mt-1 block">
                      {option.voted_option} votos
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 pt-6 border-t border-gray-100 flex justify-between items-center text-gray-500">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-900">
                  {totalVotes.toLocaleString()}
                </span>
                <span className="text-xs uppercase tracking-widest">
                  Votos Totais
                </span>
              </div>

              <div className="text-right text-sm">
                {poll.status === "active" ? (
                  <p className="text-green-600 font-medium">
                    ● Ativa até {new Date(poll.expires_at).toLocaleDateString()}
                  </p>
                ) : (
                  <p className="text-red-500 font-medium">Enquete Encerrada</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white mt-4 px-8 rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <CommentsPoll pollId = {poll_id ?? "undefined"} />
        </div>
      </main>
    </div>
  );
}
