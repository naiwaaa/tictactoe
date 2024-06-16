import type { ElectronApiHandler } from "../preload";

declare global {
  interface Window {
    electronApi: ElectronApiHandler;
  }
}

export {};
