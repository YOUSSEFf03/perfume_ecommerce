/** httpOnly cookie holding the admin JWT. Never read from client-side JS by design. */
export const ADMIN_TOKEN_COOKIE = "qc_admin_token";

/** Matches the backend's default JWT_EXPIRES_IN (see backend/src/config/env.validation.ts). */
export const ADMIN_TOKEN_MAX_AGE_SECONDS = 60 * 60 * 12;

export const ADMIN_LOGIN_PATH = "/admin/login";
export const ADMIN_HOME_PATH = "/admin";
