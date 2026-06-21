import { PlayerMedicalResponse } from "@/app/types/playerTypes";
import { axiosInstance } from "../axiosInstances/axiosInstance";


export const getPlayerMedical=async():Promise<PlayerMedicalResponse>=>{
  const res=await axiosInstance.get('/Player/PlayerMedicalScreen')
  return res.data.data
}


