import type { Data } from "@/types/getMe"
import axios from "axios"
import { cookies } from "next/headers"

type ResponseData = {
    status: boolean
    message: string
    data?: Data
}

const GetMeApi = async (): Promise<ResponseData> => {
    try {   
        const cookieStore = await cookies()
        const token = cookieStore.get("token")?.value

        const response = await axios.get(
            `${process.env.NEXT_PUBLIC_BASE_API_URL}/admins/me`,
            {
                headers: {  
                    "Content-Type": "application/json",
                    "app-key": "123",
                    authorization: `Bearer ${token}`,
                },
            }   
        )
        const data = response.data

        return {        
            status: true,
            message: "User data fetched successfully",
            data: data.data,    
        }
    } catch (error) {
        return {
            status: false,
            message: "Failed to fetch user data",
        }
    }
}

export default GetMeApi