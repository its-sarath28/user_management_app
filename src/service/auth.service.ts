import { ADMIN_CREDENTIALS } from "@/constant/data";

export const login = (username: string, password: string) => {
  if (username.toLowerCase() === "admin") {
    const passwordMatch = password === ADMIN_CREDENTIALS.password;

    return passwordMatch ? true : false;
  }

  return false;
};
