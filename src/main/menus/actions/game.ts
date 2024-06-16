import { BrowserWindow } from "electron";

export const createNewGame = (window: BrowserWindow | undefined): void => {
  if (window?.webContents) {
    window.webContents.send("new-game");
  }
};

export const cancelCurrentGame = (window: BrowserWindow | undefined): void => {
  if (window?.webContents) {
    window.webContents.send("cancel-game");
  }
};

export const restartCurrentGame = (window: BrowserWindow | undefined): void => {
  if (window?.webContents) {
    window.webContents.send("restart-game");
  }
};

export const openLeaderboard = (window: BrowserWindow | undefined): void => {
  if (window?.webContents) {
    window.webContents.send("open-leaderboard");
  }
};

export const replaySavedGames = (window: BrowserWindow | undefined): void => {
  if (window?.webContents) {
    window.webContents.send("replay");
  }
};
