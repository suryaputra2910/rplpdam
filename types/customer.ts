import { ReactNode } from "react"

export interface Customer {
  customer_number: ReactNode
  id: number
  user_id: number
  customer: string
  name: string
  phone: string
  address: string
  service_id: number
  owner_token: string
  createdAt: string
  updatedAt: string
  user: User
  service: Service
}

export interface User {
  id: number
  username: string
  password: string
  role: string
  owner_token: string
}

export interface Service {
  id: number
  name: string
}
