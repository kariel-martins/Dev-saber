import { axiosInstance } from "@/lib/axios";

export async function serviceCreateComments({user_id, poll_id, data}:{user_id: string, poll_id: string, data: {text: string, surname: string}}) {
    const result = await axiosInstance.post(`/comments/user/${user_id}/polls/${poll_id}`, data)

    return result.data
}

export async function serviceGetAllComments( poll_id: string ) {
    const result = await axiosInstance.get(`/comments/polls/${poll_id}`)

    return result.data
}