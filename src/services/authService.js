import API from "./api";

export const login = async (data) => {
  const res = await API.post("/auth/login", data);
  localStorage.setItem("user", JSON.stringify(res.data));
  return res.data;
};

export const register = async (data) => {
  return API.post("/auth/register", data);
};