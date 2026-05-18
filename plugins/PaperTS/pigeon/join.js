function handlePlayerJoin(event) {
  event.setJoinMessage(null);

  const name = event.player.getName();
  event.player.sendMessage(`§6§lWelcome§r §e${name}§r! §fHope you enjoy the server :)`);

  const message = `§7${name} §fjoined`;
  const players = org.bukkit.Bukkit.getOnlinePlayers();
  players.forEach((player) => {
    if (player.getUniqueId().toString() !== event.player.getUniqueId().toString()) {
      player.sendMessage(message);
    }
  });
}

module.exports = { handlePlayerJoin };
