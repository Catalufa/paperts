# World Templates

This directory contains template worlds for the `/world create` command.

## Template Structure

### blank/
Used by `/world create blank <name>` to create a copy of an existing Minecraft world.

## How to Set Up a Template

1. **Locate your existing Minecraft world**: Find a world you want to use as a template (e.g., from another server or a local world).

2. **Copy the world folder**: Copy your entire world folder to this directory with the template name.
   - For example, to set up the `blank` template:
     - Navigate to your existing Minecraft world directory (typically contains `level.dat`, `players/`, `region/`, etc.)
     - Copy the **entire world folder** to `plugins/PaperTS/pigeon/worlds/blank/`
     - The result should look like:
       ```
       plugins/PaperTS/pigeon/worlds/blank/
           ├── level.dat
           ├── level.dat_old
           ├── players/
           ├── region/
           ├── data/
           ├── datapacks/
           └── ... (other world files)
       ```

3. **Use the template**: Run `/world create blank myworld` to create a new world named `myworld` as a copy of your template.

## Supported Templates

- **overworld**: Generated using Bukkit's standard world generator (no template needed)
- **blank**: Custom template copied from `plugins/PaperTS/pigeon/worlds/blank/`

## Command Usage

```
/world create overworld <name>    # Create a new standard world
/world create blank <name>         # Copy from blank template
/world remove <name>               # Permanently delete a world
/world list                        # List all worlds
/world <name>                      # Teleport to a world
```
