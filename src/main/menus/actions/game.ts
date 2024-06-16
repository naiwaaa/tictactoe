import { BrowserWindow, dialog } from "electron";

export const createNewGame = (window: BrowserWindow | undefined): void => {
  if (window?.webContents) {
    void dialog
      .showMessageBox(window, {
        title: "New game",
        type: "info",
        message: "Do you want to start a new game?",
        buttons: ["OK", "Cancel"],
        defaultId: 0,
        cancelId: 1,
      })
      .then((response) => {
        if (response.response === 0) {
          window.webContents.send("refresh-game");
        }
      });
  }
};

export const restartCurrentGame = (window: BrowserWindow | undefined): void => {
  if (window?.webContents) {
    void dialog
      .showMessageBox(window, {
        title: "Restart game",
        type: "info",
        message: "Do you want to restart your game?",
        buttons: ["OK", "Cancel"],
        defaultId: 0,
        cancelId: 1,
      })
      .then((response) => {
        if (response.response === 0) {
          window.webContents.send("refresh-game");
        }
      });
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
