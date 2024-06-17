import { contextBridge, IpcRenderer, ipcRenderer } from "electron";

import { Leaderboard, SavedGame } from "./types";

const electronApiHandler = {
  onCreateNewGame: (callback: () => void): IpcRenderer =>
    ipcRenderer.on("new-game", () => {
      callback();
    }),

  onRestartGame: (callback: () => void): IpcRenderer =>
    ipcRenderer.on("restart-game", () => {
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

const dbApiHander = {
  fetchLeaderboard: (): Promise<Leaderboard> =>
    ipcRenderer.invoke("fetch-leaderboard") as Promise<Leaderboard>,
  fetchSavedGames: (): Promise<SavedGame[]> =>
    ipcRenderer.invoke("fetch-saved-games") as Promise<SavedGame[]>,
  updateLeaderboard: (player: string, type: "win" | "draw" | "loss"): void => {
    ipcRenderer.send("update-leaderboard", player, type);
  },
  saveGame: (game: Omit<SavedGame, "id">): void => {
    ipcRenderer.send("save-game", game);
  },
};

contextBridge.exposeInMainWorld("electronApi", electronApiHandler);
contextBridge.exposeInMainWorld("dbApi", dbApiHander);

export type ElectronApiHandler = typeof electronApiHandler;
export type DatabaseApiHandler = typeof dbApiHander;
