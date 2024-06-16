import { IpcRenderer } from "electron";

export interface IElectronAPI {
  onCreateNewGame: (callback: () => void) => IpcRenderer;
  onCancelCurrentGame: (callback: () => void) => Promise<void>;
  onRestartCurrentGame: (callback: () => void) => Promise<void>;
  onOpenLeaderboard: (callback: () => void) => Promise<void>;
  onReplaySavedGames: (callback: () => void) => Promise<void>;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}
