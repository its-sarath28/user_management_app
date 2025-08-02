import AsyncStorage from "@react-native-async-storage/async-storage";

import { User } from "@/types";

const USERS_KEY = "REGISTERED_USERS";
const CURRENT_USER_KEY = "CURRENT_LOGGED_IN_USER";

export const signUpUser = async (
  newUser: Omit<User, "registeredOn">
): Promise<{ success: boolean; message: string }> => {
  const usersJson = await AsyncStorage.getItem(USERS_KEY);
  const users: User[] = usersJson ? JSON.parse(usersJson) : [];

  const isDuplicate = users.some(
    (u) => u.username.toLowerCase() === newUser.username.toLowerCase()
  );

  if (isDuplicate) {
    return { success: false, message: "Username already exists" };
  }

  users.push({ ...newUser, registeredOn: new Date() });

  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

  return { success: true, message: "Registration successful" };
};

export const signInUser = async ({
  password,
  username,
}: {
  username: string;
  password: string;
}): Promise<{ success: boolean; data: User | null }> => {
  const usersJson = await AsyncStorage.getItem(USERS_KEY);
  const users: User[] = usersJson ? JSON.parse(usersJson) : [];

  const user = users.find(
    (u) =>
      u.username.toLowerCase() === username.toLowerCase() &&
      u.password === password
  );

  if (user) {
    const returnableUser = { ...user, isAdmin: user.username === "admin" };

    await AsyncStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(returnableUser)
    );

    return { success: true, data: returnableUser };
  }

  return { success: false, data: null };
};

export const getCurrentUser = async (): Promise<User | null> => {
  const currentUser = await AsyncStorage.getItem(CURRENT_USER_KEY);
  return currentUser ? JSON.parse(currentUser) : null;
};

export const logoutUser = async (): Promise<void> => {
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
};

export const getAllUsers = async (isAdmin: boolean): Promise<User[]> => {
  const usersJson = await AsyncStorage.getItem(USERS_KEY);

  const parsedUsers: User[] = usersJson ? JSON.parse(usersJson) : [];

  if (isAdmin) {
    const returnableUsers = parsedUsers?.filter(
      (u) => u.username.toLocaleLowerCase() !== "admin"
    );

    return returnableUsers.reverse();
  }

  return parsedUsers.reverse();
};

export const createAdminUser = async (): Promise<void> => {
  const users = await getAllUsers(false);

  const hasAdmin = users.some(
    (u) => u.username === "admin" && u.password === "admin"
  );

  if (!hasAdmin) {
    await signUpUser({
      fullName: "Admin",
      username: "admin",
      password: "admin",
      isAdmin: true,
    });
  }
};
