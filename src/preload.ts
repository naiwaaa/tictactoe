import { contextBridge, IpcRenderer, ipcRenderer } from "electron";

const electronApiHandler = {
  onRefreshGame: (callback: () => void): IpcRenderer =>
    ipcRenderer.on("refresh-game", () => {
      callback();
    }),

  onOpenLeaderboard: (callback: () => void): IpcRenderer =>
    ipcRenderer.on("open-leaderboard", () => {
      callback();
    }),

  onReplaySavedGames: (callback: () => void): IpcRenderer =>
    ipcRenderer.on("replay", () => {
      callback();
    }),
};

contextBridge.exposeInMainWorld("electronApi", electronApiHandler);

export type ElectronApiHandler = typeof electronApiHandler;
