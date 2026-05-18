function copyDirectory(src, dest) {
  try {
    const srcFile = new java.io.File(src);
    const destFile = new java.io.File(dest);
    
    if (!srcFile.exists()) {
      throw new Error(`Source directory does not exist: ${src}`);
    }
    
    // Use Apache Commons IO FileUtils
    org.apache.commons.io.FileUtils.copyDirectory(srcFile, destFile);
  } catch (err) {
    throw new Error(`Failed to copy directory: ${err.message}`);
  }
}

function deleteDirectory(path) {
  try {
    const file = new java.io.File(path);
    if (!file.exists()) {
      throw new Error(`Directory does not exist: ${path}`);
    }
    org.apache.commons.io.FileUtils.deleteDirectory(file);
  } catch (err) {
    throw new Error(`Failed to delete directory: ${err.message}`);
  }
}

function worldCommand(sender, args) {
  const sub = (args && args.length > 0) ? String(args[0]) : "";
  const worlds = org.bukkit.Bukkit.getWorlds();

  if (sub.toLowerCase() === "list") {
    const names = [];
    worlds.forEach((world) => {
      names.push(world.getName());
    });

    sender.sendMessage(`§7Worlds: §f${names.join("§7, §f")}`);
    return;
  }

  if (sub.toLowerCase() === "create") {
    if (args.length < 3) {
      sender.sendMessage("§cUsage: /world create <template|overworld|blank> <name>");
      return;
    }

    const template = String(args[1]).toLowerCase();
    const worldName = String(args[2]);

    // Check if world already exists
    if (org.bukkit.Bukkit.getWorld(worldName)) {
      sender.sendMessage(`§cWorld already exists: §f${worldName}`);
      return;
    }

    try {
      if (template === "overworld") {
        // Create a standard overworld-type world
        const creator = new org.bukkit.WorldCreator(worldName);
        creator.type(org.bukkit.WorldType.NORMAL);
        creator.environment(org.bukkit.World.Environment.NORMAL);
        creator.createWorld();
        sender.sendMessage(`§aCreated overworld: §f${worldName}§a.`);
      } else if (template === "blank") {
        // Copy from template directory
        const pluginDir = __dirname; // PaperTS sets this to plugin dir
        const templateDir = pluginDir + "/worlds/blank";
        const destDir = org.bukkit.Bukkit.getWorldContainer() + "/" + worldName;

        copyDirectory(templateDir, destDir);
        
        // Load the world
        const creator = new org.bukkit.WorldCreator(worldName);
        creator.createWorld();
        sender.sendMessage(`§aCreated blank world: §f${worldName}§a.`);
      } else {
        sender.sendMessage(`§cUnknown template: §f${template}§c. Use 'overworld' or 'blank'.`);
      }
    } catch (err) {
      sender.sendMessage(`§cError creating world: §f${err.message}`);
    }
    return;
  }

  if (sub.toLowerCase() === "remove") {
    if (args.length < 2) {
      sender.sendMessage("§cUsage: /world remove <name>");
      return;
    }

    const worldName = String(args[1]);
    const targetWorld = org.bukkit.Bukkit.getWorld(worldName);

    if (!targetWorld) {
      sender.sendMessage(`§cWorld not found: §f${worldName}`);
      return;
    }

    try {
      let defaultWorld = null;
      const worlds = org.bukkit.Bukkit.getWorlds();
      for (let i = 0; i < worlds.length; i++) {
        defaultWorld = worlds[i];
        if (defaultWorld.getName() !== worldName) {
          break;
        }
      }

      if (!defaultWorld || defaultWorld.getName() === worldName) {
        sender.sendMessage(`§cCannot delete the only world on the server`);
        return;
      }

      // Kick all players in this world
      const players = targetWorld.getPlayers();
      players.forEach((player) => {
        player.teleport(defaultWorld.getSpawnLocation());
        player.sendMessage(`§6The world §f${worldName}§6 is being deleted. You have been moved to §f${defaultWorld.getName()}§6.`);
      });

      // Get the world folder before unloading
      const worldFolder = targetWorld.getWorldFolder();
      const worldPath = worldFolder.getAbsolutePath();
      
      // Unload the world
      org.bukkit.Bukkit.unloadWorld(targetWorld, false);
      
      // Delete the world folder
      deleteDirectory(worldPath);
      
      sender.sendMessage(`§aDeleted world: §f${worldName}§a.`);
    } catch (err) {
      sender.sendMessage(`§cError removing world: §f${err.message}`);
    }
    return;
  }

  if (!sub) {
    sender.sendMessage("§cUsage: /world list | /world <world> | /world create <template> <name> | /world remove <name>");
    return;
  }

  // Teleport to existing world
  const targetWorld = org.bukkit.Bukkit.getWorld(sub);
  if (!targetWorld) {
    sender.sendMessage(`§cWorld not found: §f${sub}`);
    return;
  }

  if (typeof sender.teleport !== "function") {
    sender.sendMessage("§cOnly players can use this command.");
    return;
  }

  sender.teleport(targetWorld.getSpawnLocation());
  sender.sendMessage(`§aTeleported to §f${targetWorld.getName()}§a.`);
}

module.exports = { worldCommand };
