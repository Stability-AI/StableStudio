/// <reference types="vite/client" />

declare module "*?raw";
declare module "*.css";
declare module "*.png";

interface ImportMetaEnv {
  readonly VITE_FAL_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
