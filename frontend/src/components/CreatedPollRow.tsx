import type { Polls } from "@/hooks/polls/dtos/type.dto";

export const CreatedPollRow = ({ poll }: { poll: Polls }) => (
        <tr className="border-b hover:bg-gray-50">
            <td className="px-6 py-4 font-medium text-gray-900 truncate max-w-xs">{poll.title}</td>
            <td className="px-6 py-4 text-sm text-gray-500">{new Date(poll.created_at).toLocaleDateString()}</td>
            <td className={`px-6 py-4 text-sm font-semibold ${poll.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                {poll.status}
            </td>
            <td className="px-6 py-4 text-sm text-gray-700">{poll.votes}</td>
            <td className="px-6 py-4 text-sm text-right space-x-2">
                {poll.status === 'Ativa' && (
                    <a href={`/poll/edit/${poll.id}`} className="text-indigo-600 hover:text-indigo-800">
                        Editar
                    </a>
                )}
                <a href={`/poll/${poll.id}/results`} className="text-gray-600 hover:text-gray-800">
                    Resultados
                </a>
            </td>
        </tr>
    );