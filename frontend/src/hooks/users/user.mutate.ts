import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UpdateUser } from "./dtos/user.type";
import { serviceUpdateUser } from "./user.service";


export function useUpdateUser() {
    const queryClient = useQueryClient()
    return useMutation<any, Error, {user_id: string, data: UpdateUser}>({
        mutationFn: serviceUpdateUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["update-user"] })
        }
    }) 
}