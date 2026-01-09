import type { AnswerUserPoll } from "@/hooks/polls/dtos/type.dto";

export const VotedPollRow = ( {poll}: {poll: AnswerUserPoll}) => (
        <tr className="border-b hover:bg-gray-50">
            <td className="px-6 py-4 font-medium text-gray-900 truncate max-w-xs">{poll.title}</td>
            <td className="px-6 py-4 text-sm text-gray-500">{new Date(poll.created_at).toLocaleDateString()}</td>
            <td className={`px-6 py-4 text-sm font-semibold ${poll.status === 'active' ? 'text-blue-600' : 'text-gray-600'}`}>
                {poll.status}
            </td>
            <td className="px-6 py-4 text-sm text-indigo-700 font-medium">
                {poll.poll_answered.voted_option}
            </td>
            <td className="px-6 py-4 text-sm text-right">
                <a href={`/poll/${poll.id}/results`} className="text-gray-600 hover:text-gray-800">
                    Ver Resultados
                </a>
            </td>
        </tr>
    );