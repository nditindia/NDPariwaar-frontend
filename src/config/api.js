// ============================================================
//  API CONFIGURATION
//  Change BASE_URL to point to your .NET Core backend
// ============================================================

//export const BASE_URL = "https://jl5c6m8s-44321.inc1.devtunnels.ms/api"; // <-- CHANGE THIS
 
export const BASE_URL = "https://api.ndpariwaar.com/api";//producation
  // export const BASE_URL = "http://156.67.104.185:8070/api"; // uAT
// // <-- CHANGE THIS
// Auth
export const AUTH_ENDPOINTS = {
  login: `${BASE_URL}/auth/login`,
  signup: `${BASE_URL}/auth/register`,
  logout: `${BASE_URL}/auth/logout`,
  me: `${BASE_URL}/auth/me`,
  forgotPassword :`${BASE_URL}/auth/forgot-password`,
  resetPassword :`${BASE_URL}/auth/reset-password`
};

// Members / Directory
export const MEMBER_ENDPOINTS = {

  uploadPic: `${BASE_URL}/profile/uploadimage`, // POST multipart 
  updateProfile: `${BASE_URL}/profile/updateprofile`,
  userprofile:`${BASE_URL}/profile/userprofile`
};

// Directory
export const DIRECTORY_ENDPOINTS = {
    allUsersProfiles: `${BASE_URL}/dashboard/allUserProfiles`, 
    //userInfo:`${BASE_URL}/dashboard/presonalinfo`
    userInfo:`${BASE_URL}/dashboard/personalinfo`
} 
// Mahasabha
export const MAHASABHA_ENDPOINTS = {
  list: `${BASE_URL}/mahasabha`,           // GET  returns all types
  detail: (type) => `${BASE_URL}/mahasabha/${type}`, // GET  type: mahasabha | yuva | mahila
};

export const NavBar_ENDPOINTS = {
  currentUser: `${BASE_URL}/dashboard/currentuserinfo`, // GET
};

// Events
export const EVENT_ENDPOINTS = {
  upcoming: `${BASE_URL}/events/upcoming`,   // GET
};

// Business
export const BUSINESS_ENDPOINTS = {
  list: `${BASE_URL}/businesses`,            // GET
};
