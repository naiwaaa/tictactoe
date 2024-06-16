import { Menu, MenuItem, MenuItemConstructorOptions } from "electron";
import {
  cancelCurrentGame,
  createNewGame,
  openLeaderboard,
  replaySavedGames,
  restartCurrentGame,
} from "./actions/game";
import { showAboutDialog } from "./actions/help";

export const menu = new Menu();

const menuItems: MenuItemConstructorOptions[] = [
  {
    label: "&Game",
    submenu: [
      {
        label: "&New game",
        accelerator: "Ctrl+N",
        click: (_, window): void => {
          createNewGame(window);
        },
      },
      {
        type: "separator",
      },
      {
        label: "&Cancel current game",
        accelerator: "Ctrl+C",
        click: (_, window): void => {
          cancelCurrentGame(window);
        },
      },
      {
        label: "&Restart current game",
        accelerator: "Ctrl+R",
        click: (_, window): void => {
          restartCurrentGame(window);
        },
      },
      {
        type: "separator",
      },
      {
        label: "&Leaderboard",
        accelerator: "Ctrl+L",
        click: (_, window): void => {
          openLeaderboard(window);
        },
      },
      {
        label: "Replay saved &games",
        accelerator: "Ctrl+G",
        click: (_, window): void => {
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
