import { ipcRenderer } from "electron";

const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  onCreateNewGame: (callback: () => void) =>
    ipcRenderer.on("new-game", () => {
      callback();
    }),

  onCancelCurrentGame: (callback: () => void) =>
    ipcRenderer.on("cancel-game", () => {
      callback();
    }),

  onRestartCurrentGame: (callback: () => void) =>
    ipcRenderer.on("restart-game", () => {
      callback();
    }),

  onOpenLeaderboard: (callback: () => void) =>
    ipcRenderer.on("open-leaderboard", () => {
      callback();
    }),

  onReplaySavedGames: (callback: () => void) =>
    ipcRenderer.on("replay", () => {
      callback();
    }),
});
