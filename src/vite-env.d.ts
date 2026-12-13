/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DONATION_PHONE?: string;
  readonly VITE_BACKEND_URL?: string;
  readonly REACT_APP_BACKEND_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare const __APP_VERSION__: string;
