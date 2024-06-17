import type { ElectronApiHandler } from "./preload";
import { DatabaseApiHandler } from "./preload";

declare global {
  interface Window {
    electronApi: ElectronApiHandler;
    dbApi: DatabaseApiHandler;
  }
}

export {};
