export type TestEnv = {
  baseUrl: string;
  apiBaseUrl?: string;

  // Auth (storageState)
  loginPath?: string;
  email?: string;
  password?: string;

  // Post-login validation (one of these is enough)
  postLoginUrlRegex?: string;
  postLoginVisibleSelector?: string;
};

export function getEnv(): TestEnv {
  return {
    baseUrl: process.env.BASE_URL ?? 'http://localhost:3000',
    apiBaseUrl: process.env.API_BASE_URL,

    loginPath: process.env.LOGIN_PATH,
    email: process.env.E2E_EMAIL,
    password: process.env.E2E_PASSWORD,

    postLoginUrlRegex: process.env.POST_LOGIN_URL_REGEX,
    postLoginVisibleSelector: process.env.POST_LOGIN_VISIBLE_SELECTOR
  };
}
