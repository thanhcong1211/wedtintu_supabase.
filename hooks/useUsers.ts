import { useQuery,useMutation,useQueryClient }
from "@tanstack/react-query";

import { userService }
from "@/services/userService";


export const useUsers = ()=>{

 const queryClient = useQueryClient();

 const usersQuery = useQuery({

   queryKey:["users"],

   queryFn:userService.getUsers

 });


 const createUser = useMutation({

   mutationFn:userService.createUser,

   onSuccess:()=>{

     queryClient.invalidateQueries({
       queryKey:["users"]
     })

   }

 })


 return {

   usersQuery,

   createUser

 }

}