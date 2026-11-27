import rawSecureLocalStorage from "react-secure-storage";

export { cn } from "cn";

export const SESSION_KEY = "SESSION_KEY";

export const secureStorage =
  (
    rawSecureLocalStorage as unknown as {
      default?: typeof rawSecureLocalStorage;
    }
  ).default ?? rawSecureLocalStorage;
