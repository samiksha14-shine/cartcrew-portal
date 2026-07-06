import { loginApi } from "../api/authApi";

export const loginUser = async (username, password) => {
  const response = await loginApi(username, password);
  return response.data;
};