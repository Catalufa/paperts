function handlePlayerLeave(event) {
  event.setQuitMessage(null);

  const name = event.player.getName();
  const message = `§7${name} §fleft`;
  const players = org.bukkit.Bukkit.getOnlinePlayers();
  players.forEach((player) => {
    if (player.getUniqueId().toString() !== event.player.getUniqueId().toString()) {
      player.sendMessage(message);
    }
  });
}

module.exports = { handlePlayerLeave };
