// ============================================================
//  API CONFIGURATION
//  Change BASE_URL to point to your .NET Core backend
// ============================================================

export const BASE_URL = "https://your-api-domain.com/api"; // <-- CHANGE THIS

// Auth
export const AUTH_ENDPOINTS = {
  login:   `${BASE_URL}/auth/login`,
  signup:  `${BASE_URL}/auth/register`,
  logout:  `${BASE_URL}/auth/logout`,
  me:      `${BASE_URL}/auth/me`,
};

// Members / Directory
export const MEMBER_ENDPOINTS = {
  list:      `${BASE_URL}/members`,         // GET  ?name=&city=&profession=&page=&pageSize=
  detail:    (id) => `${BASE_URL}/members/${id}`,  // GET
  update:    (id) => `${BASE_URL}/members/${id}`,  // PUT
  uploadPic: (id) => `${BASE_URL}/members/${id}/photo`, // POST multipart
};

// Mahasabha
export const MAHASABHA_ENDPOINTS = {
  list:   `${BASE_URL}/mahasabha`,           // GET  returns all types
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
