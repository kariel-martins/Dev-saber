import { axiosInstance } from "@/lib/axios";
import type { CreatePollFormData } from "../dtos/poll.schemas";

export async function serviceCreatePoll({user_id, data}:{user_id: string, data: CreatePollFormData}) {
    const result = await axiosInstance.post(`/polls/create-polls/${user_id}`, data)
    return result.data
}

export async function serviceRegiterResponce({user_id, poll_id, voted_option}:{user_id: string, poll_id: string, voted_option: string}) {
    const result = await axiosInstance.post(`/polls/${poll_id}/user/${user_id}?voted_option=${voted_option}`)
    return result.data
}

export async function serviceGetAllPoll(user_id?: string) {
    const result = await axiosInstance.get(`/polls/user/${user_id}`)
    return result.data
}

export async function serviceGetAllPollParticipated(user_id: string) {
    const result = await axiosInstance.get(`/polls/user/${user_id}/participated`)
    return result.data
}

export async function serviceGetAllMyPolls(user_id: string) {
    const result = await axiosInstance.get(`/polls/user/${user_id}/my-polls`)
    return result.data
}
export async function serviceGetPollById({poll_id}: {poll_id: string}) {
    const result = await axiosInstance.get(`/polls/${poll_id}`)
    return result.data
}