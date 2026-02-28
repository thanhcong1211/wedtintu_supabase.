import axios from "axios";

export const userService = {

 getUsers: async ()=>{

   const res = await axios.get("/api/users");

   return res.data;

 },

 createUser: async(data:any)=>{

   const res = await axios.post(
     "/api/users",
     data
   );

   return res.data;

 }

};