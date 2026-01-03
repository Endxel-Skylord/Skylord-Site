export const API_KEY = process.env.API_KEY || "CHANGE_ME";


export function validateApiKey(key: string | null) {
return key === API_KEY;
}