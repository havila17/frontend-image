import axiosClient from "./axiosClient";

export const generateStory = async (payload: {
  prompt: string;
  age: string;
  avatar: string;
}) => {
  const { data } = await axiosClient.post("/story/generate", payload);
  return data;
};

export const fetchHistory = async () => {
  const { data } = await axiosClient.get("/story/history");
  return data;
};
