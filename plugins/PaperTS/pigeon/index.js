const { handlePlayerJoin } = require("./join");
const { handlePlayerLeave } = require("./leave");
const { getIp } = require("./getIp");
const { worldCommand } = require("./world");

console.log("My plugin has been loaded!");

PaperTS.registerEvent(
  org.bukkit.event.player.PlayerJoinEvent,
  handlePlayerJoin,
);
PaperTS.registerEvent(
  org.bukkit.event.player.PlayerQuitEvent,
  handlePlayerLeave,
);
PaperTS.registerCommand(
  "getIp",
  "Fetches the player's IP address",
  "/getIp",
  "",
  [],
  getIp,
);
PaperTS.registerCommand(
  "world",
  "Lists worlds or teleports to one",
  "/world list | /world <world>",
  "",
  [],
  worldCommand,
);