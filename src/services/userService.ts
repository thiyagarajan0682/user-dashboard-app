import axios from "axios";
import type { User } from "../types/user";


export const getUsers = async (): Promise<User[]> => {
  const response = await axios.get<User[]>(
    "https://jsonplaceholder.typicode.com/users"
  );
  const users = response.data;

  return users;
};