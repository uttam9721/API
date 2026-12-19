
import axios from "axios";

const BaseUrl = "http://localhost:5000/api";

const api = axios.create({
  baseURL: BaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getProfile=async(userId)=>{
    try{
        // http://localhost:5000/api/profile/fetched/6b1eda57cec645d41caa014b
        const response=await api.get(`${BaseUrl}/profile/fetched/${userId}`);
        return response.data;

    }catch(error){
        console.error("Error fetching profile:", error);
    }
}

export default api;
