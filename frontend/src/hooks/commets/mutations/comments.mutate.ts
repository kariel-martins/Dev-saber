import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { serviceCreateComments, serviceGetAllComments } from "../services/comment.service"
import type { commentData } from "../dtos/comment.type"

export function useCreateComments() {
    const queryClient = useQueryClient()
    return useMutation< any, Error, {user_id: string, poll_id: string, data: {text: string, surname: string}}>({
        mutationFn: serviceCreateComments,
        onSuccess: (_data, variables)=> {
            queryClient.invalidateQueries({ queryKey: ['get-create-comments', variables.poll_id]})
        }
    })
}

export function useGetAllComments(poll_id: string) {
    return useQuery<commentData[], Error>({
        queryFn: ()=> serviceGetAllComments(poll_id),
        queryKey: ['get-All-comments']
    })
}