import { ADMIN_CREDENTIALS } from "@/constant/data";

export const login = (email: string, password: string) => {
  if (email.toLowerCase() === "admin") {
    const passwordMatch = password === ADMIN_CREDENTIALS.password;

    return passwordMatch ? true : false;
  }

  return false;
};
