import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { serviceCreatePoll, serviceGetAllMyPolls, serviceGetAllPoll, serviceGetAllPollParticipated, serviceGetPollById, serviceRegiterResponce } from "../services/poll.service"
import type { CreatePollData } from "../dtos/poll.schemas"
import type { AnswerUserPoll, Polls } from "../dtos/type.dto"

export function useCreatePoll() {
     const queryClient = useQueryClient()
    return useMutation<{message: string}, Error, CreatePollData>({
        mutationFn: serviceCreatePoll,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['get-createPoll']})
        }
    })
}

export function useRegiterResponce() {
    const queryClient = useQueryClient()
    return useMutation<AnswerUserPoll, Error, {user_id: string, poll_id: string, voted_option: string}>({
        mutationFn: serviceRegiterResponce,
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ["get-response-user"]})
        }
    })
}

export function useGetAllPoll(user_id?: string) {
    return useQuery<Polls[], Error>({
        queryKey: ['get-All-Polls'],
        queryFn: () => serviceGetAllPoll(user_id),
    })
}

export function useGetAllMyPoll(user_id: string) {
    return useQuery<Polls[], Error>({
        queryKey: ['get-All-My-Polls'],
        queryFn: () => serviceGetAllMyPolls(user_id),
    })
}

export function useGetAllPollParticipated(user_id: string) {
    return useQuery<AnswerUserPoll[], Error>({
        queryKey: ['get-All-Polls-Participated'],
        queryFn: () => serviceGetAllPollParticipated(user_id),
    })
}

export function useGetPollById(poll_id:string) {
    return useQuery<Polls, Error>({
        queryKey: ['get-Poll'],
        queryFn: () => serviceGetPollById({poll_id}),
    })
}