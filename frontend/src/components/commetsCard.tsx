import { useAuth } from "@/contexts/authContext";
import {
  useCreateComments,
  useGetAllComments,
} from "@/hooks/commets/mutations/comments.mutate";
import { Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

export function CommentsPoll({ pollId }: { pollId: string }) {
  const { user } = useAuth();
  const { mutateAsync: createComment } = useCreateComments();

  const [like, setLike] = useState(false);
  const [answer, setAnswer] = useState(false);
  const [answerData, setAnswerData] = useState({
    text: "",
  });

  const {
    data: comments,
    isLoading: loadingComment,
    error: errorComment,
  } = useGetAllComments(pollId);

  function getDaysFromCreation(createdAt: Date | string): string {
    const createdDate = new Date(createdAt);
    const now = new Date();

    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const startOfCreated = new Date(
      createdDate.getFullYear(),
      createdDate.getMonth(),
      createdDate.getDate()
    );

    const diffTime = startOfToday.getTime() - startOfCreated.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "hoje";
    if (diffDays === 1) return "1 dia atrás";

    return `${diffDays} dias atrás`;
  }

  // const handlerAddLikes = () => {};

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAnswerData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user?.user_id) return alert("Você deve esta logado para comentar");
    await createComment({
      user_id: user?.user_id,
      poll_id: pollId,
      data: { ...answerData, surname: user.surname },
    });

    setAnswerData({ text: "" });
    setAnswer(false);
    return;
  };

  if (loadingComment)
    return (
      <div className="flex justify-center p-10 text-gray-500">
        Carregando comentários...
      </div>
    );
  if (errorComment || !comments)
    return (
      <div className="flex justify-center p-10 text-red-500">
        Comentários não encontrados.
      </div>
    );

  return (
    <div>
      {comments.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-5 shadow-sm">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold uppercase">
              {user?.surname?.charAt(0) ?? "?"}
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800 uppercase">
                {user?.surname ?? "Você"}
              </p>
              <p className="text-xs text-gray-500">
                Seja a primeira pessoa a comentar 💬
              </p>
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              name="text"
              value={answerData.text}
              onChange={handleChange}
              required
              placeholder="O que você achou dessa enquete?"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              type="submit"
              className="p-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition"
            >
              <Send size={16} />
            </button>
          </form>

          {/* Actions */}
          <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
            <button
              className="flex items-center gap-1 hover:text-indigo-600 transition"
              onClick={() => setLike((prev) => !prev)}
            >
              {like ? "👍 Gostei" : "🤍 Curtir"}
            </button>
          </div>
        </div>
      ) : (
        comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm hover:shadow-md transition"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold uppercase">
                  {comment.surname.charAt(0)}
                </div>

                <span className="text-sm font-semibold text-gray-800 uppercase">
                  {comment.surname}
                </span>
              </div>

              <span className="text-xs text-gray-400">
                {getDaysFromCreation(comment.created_at)}
              </span>
            </div>

            {/* Conteúdo */}
            <p className="text-gray-700 text-sm leading-relaxed mb-3">
              {comment.text}
            </p>

            {/* Ações */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <button
                className="flex items-center gap-1 hover:text-indigo-600 transition"
                onClick={() => setLike((prev) => !prev)}
              >
                {like ? "👍 Gostei" : "🤍 Curtir"}
              </button>

              <button
                className="hover:text-indigo-600 transition"
                onClick={() => setAnswer(true)}
              >
                Responder
              </button>
            </div>

            {/* Resposta */}
            {answer && (
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 mt-4"
              >
                <input
                  type="text"
                  name="text"
                  value={answerData.text}
                  onChange={handleChange}
                  placeholder="Escreva uma resposta..."
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="p-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition"
                >
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        ))
      )}
    </div>
  );
}
