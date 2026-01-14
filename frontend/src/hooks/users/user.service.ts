import { axiosInstance } from "@/lib/axios";
import type { UpdateUser } from "./dtos/user.type";

export async function serviceUpdateUser({user_id, data} : {user_id: string, data: UpdateUser} ) {
    const result = await axiosInstance.put(`/users/profile/${user_id}`, data)

    return result.data
}