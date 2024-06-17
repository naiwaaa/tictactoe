import { BrowserWindow, Menu, MenuItem, MenuItemConstructorOptions } from "electron";

import {
  createNewGame,
  openLeaderboard,
  replaySavedGames,
  restartCurrentGame,
} from "./actions/game";
import { showAboutDialog } from "./actions/help";

export const menu = new Menu();

export const menuItems: MenuItemConstructorOptions[] = [
  {
    label: "&Game",
    submenu: [
      {
        label: "&New game",
        accelerator: "Ctrl+N",
        click: (_: unknown, window: BrowserWindow | undefined): void => {
          createNewGame(window);
        },
      },
      {
        label: "&Restart current game",
        accelerator: "Ctrl+R",
        click: (_: unknown, window: BrowserWindow | undefined): void => {
          restartCurrentGame(window);
        },
      },
      {
        type: "separator",
      },
      {
        label: "&Leaderboard",
        accelerator: "Ctrl+L",
        click: (_: unknown, window: BrowserWindow | undefined): void => {
          openLeaderboard(window);
        },
      },
      {
        label: "Replay saved &games",
        accelerator: "Ctrl+G",
        click: (_: unknown, window: BrowserWindow | undefined): void => {
          replaySavedGames(window);
        },
      },
      {
        type: "separator",
      },
      {
        role: "quit",
        accelerator: "Ctrl+Q",
      },
    ],
  },

  {
    label: "&Help",
    role: "help",
    submenu: [
      {
        label: "&About",
        click: showAboutDialog,
      },
    ],
  },
];

for (const menuItem of menuItems) {
  menu.append(new MenuItem(menuItem));
}
