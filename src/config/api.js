// ============================================================
//  API CONFIGURATION
//  Change BASE_URL to point to your .NET Core backend
// ============================================================

export const BASE_URL = "http://20.198.123.165/api"; // <-- CHANGE THIS

// Auth
export const AUTH_ENDPOINTS = {
  login: `${BASE_URL}/auth/login`,
  signup: `${BASE_URL}/auth/register`,
  logout: `${BASE_URL}/auth/logout`,
  me: `${BASE_URL}/auth/me`,
};

// Members / Directory
export const MEMBER_ENDPOINTS = {

  uploadPic: `${BASE_URL}/profile/uploadimage`, // POST multipart 
  updateProfile: `${BASE_URL}/profile/updateprofile`,
  userprofile:`${BASE_URL}/profile/userprofile`
};

// Mahasabha
export const MAHASABHA_ENDPOINTS = {
  list: `${BASE_URL}/mahasabha`,           // GET  returns all types
  detail: (type) => `${BASE_URL}/mahasabha/${type}`, // GET  type: mahasabha | yuva | mahila
};

// Events
export const EVENT_ENDPOINTS = {
  upcoming: `${BASE_URL}/events/upcoming`,   // GET
};

// Business
export const BUSINESS_ENDPOINTS = {
  list: `${BASE_URL}/businesses`,            // GET
};
