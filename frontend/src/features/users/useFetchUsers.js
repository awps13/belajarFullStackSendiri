import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const fetchUsers = () => {
   return useQuery({
    queryKey: ["users"],
    queryFn: async() => {
        const response = await axiosInstance("/users")
        return response.data
    }
   })
}