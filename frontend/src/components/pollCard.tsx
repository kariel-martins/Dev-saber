import { useAuth } from "@/contexts/authContext";
import type { Polls } from "@/hooks/polls/dtos/type.dto";
import { useRegiterResponce } from "@/hooks/polls/mutations/poll.mutate";
import { useNavigate } from "react-router-dom";

type optionData = {
  id: number;
  poll_id: string;
  text: string;
  voted_option: number;
};
export function PollCard({ poll }: { poll: Polls }) {
  const { user } = useAuth();
  const { mutateAsync: responceUser } = useRegiterResponce()
  const navigator = useNavigate()

  const cardClasses =
    poll.status === "closed"
      ? "bg-white rounded-xl shadow-lg opacity-70 border border-red-300"
      : "bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100";

  const pollLink =
    poll.status === "closed" ? `/poll/${poll.id}/results` : `/poll/${poll.id}`;

  async function handleVote(option: string) {
    const result = await responceUser({user_id:user?.user_id ?? "", poll_id: poll.id, voted_option: option})
    navigator(`/poll/${poll.id}`)
    console.log(result)
  }

  return (
    <div className={cardClasses}>
      {poll.image && (
        <a href={pollLink}>
          <img
            className="w-full h-48 object-cover"
            src={poll.image}
            alt={`Imagem da Enquete sobre ${poll.category}`}
          />
        </a>
      )}
      <div className="p-6">
        <span
          className={`text-xs font-semibold uppercase tracking-wider mb-2 block`}
        >
          {poll.category} {poll.status === "closed" && " - ENCERRADA"}
        </span>

        <a
          href={pollLink}
          className="text-xl font-bold text-gray-900 hover:text-indigo-700 transition duration-150 block mb-3"
        >
          {poll.title}
        </a>

        {poll.status === "active" && (
          <div className="space-y-3">
            {poll.options.map((option: optionData, index: any) => (
              <button
                key={index}
                onClick={() => handleVote(option.text)}
                className={`w-full text-left font-medium py-2 px-4 rounded-lg transition duration-150 border 
                  

                  `}
              >
                {option.text}
              </button>
            ))}
          </div>
        )}

        {poll.status === "closed" && (
          <p className="text-gray-500 mb-4">
            Esta enquete foi encerrada. O vencedor foi **{poll.winner}**.
          </p>
        )}

        <div className="mt-4 flex justify-between items-center text-sm text-gray-500">
          <span>**{poll.votes.toLocaleString("pt-BR")}** votos</span>
          <a
            href={pollLink}
            className={`font-semibold text-red-500 hover:opacity-80`}
          >
            {poll.status === "closed" ? "Ver Resultados 🏆" : "Ver detalhes →"}
          </a>
        </div>
      </div>
    </div>
  );
}
//${answeredUser?.map(
//   (item) =>
//     `${
//       item.poll_answered.voted_option === poll.response
//         ? "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-300"
//         : "bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-200"
//     }`
// )}
