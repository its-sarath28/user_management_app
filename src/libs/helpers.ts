import axios from "axios";

export const getIPAddress = async (): Promise<string> => {
  const res = await axios.get("https://api.ipify.org?format=json");
  return res.data.ip;
};

export const getCountryByIP = async (ip: string): Promise<string> => {
  const res = await axios.get(`http://ip-api.com/json/${ip}`);
  return res.data.country;
};
