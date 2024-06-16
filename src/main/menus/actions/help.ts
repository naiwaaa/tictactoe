import { app, dialog } from "electron";

const appName = app.name;
const appVersion = app.getVersion();

export const showAboutDialog = (): void => {
  const message = `Hello, World!`;

  void dialog.showMessageBox({
    title: `About ${appName} ${appVersion}`,
    type: "info",
    message,
    detail: "",
  });
};
