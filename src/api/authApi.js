import api from "./axios";

export const loginApi = (username, password) => {
  return api.post(
    `/api/account/login?userName=${username}&password=${password}`
  );
};