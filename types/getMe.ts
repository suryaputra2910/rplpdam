export interface GetMe {
  success: boolean;
  message: string;
  data: Data;
}

export interface Data {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}
