# Install and Manage Mods

Open **Workshop → Manage Mods** in Salt Player for desktop to view and manage installed mods.

## Import a Local Mod

1. Download a mod package from the [GitHub plugin list](https://github.com/topics/salt-player-plugins) or from the author
2. Open **Manage Mods** and select **Import Mod** at the top of the page
3. Select a `.spmod`, `.jar`, or `.zip` file, check its name, and confirm the import
4. Open the mod's action menu, select **Enable**, and review and confirm its permissions

## Subscribe on Steam

1. Sign in to the Steam account that owns Salt Player and launch the Steam edition
2. Select **Browse Steam Workshop** under **Workshop**, or open the [Salt Player Workshop page](https://steamcommunity.com/app/3009140/workshop/)
3. Select **Subscribe** on the mod's Steam page
4. Return to **Manage Mods** to check the download status, then enable the mod manually once the download finishes

New subscriptions start disabled. The player saves the mod's enabled state and permission choices.

Steam handles downloads and updates. Previously synced mods can be enabled, disabled, and configured when Steam is disconnected. Connecting to Steam is required to fetch new subscriptions, update mods, or unsubscribe.

## Permissions and Configuration

The first time you enable a mod, the player lists the permissions it requests and what it uses them for. Grant the permissions you want to allow. A mod may disable features or fail to start if you decline certain permissions.

Common permissions include registering shortcuts and reading the music library. Mods run within the player process, so enable only mods you trust.

To change permissions, disable the mod, then enable it again and update your choices. If an update requests new permissions, you will be asked to review them.

If a mod provides a settings interface, open its action menu and select **Configure**. See the author's documentation for descriptions of its settings.

## Update and Remove Mods

| Action | Imported mods | Steam subscriptions |
| --- | --- | --- |
| Update | Download the new package, import it with the same plugin ID, and confirm the update. | Steam downloads updates. Restart the player when prompted. |
| Disable temporarily | Select **Disable** in the action menu. | Select **Disable** in the action menu. |
| Remove | Select **Delete** in the action menu. | Connect to Steam and select **Unsubscribe**. |

When removing or unsubscribing from a loaded mod, you can choose whether to delete its user data. Leave that option unchecked to keep your settings.

If an imported mod and a Steam subscription use the same plugin ID, the player reports the conflict and disables both. Decide which source to keep, then delete the local copy or unsubscribe from the Steam item.

## Troubleshooting

### Steam Workshop Is Missing

Browsing and publishing controls are available in the Steam edition. Other desktop editions support local imports.

### I Subscribed but the Mod Has No Effect

In **Manage Mods**, make sure the download finished, the mod is enabled, and it has the permissions it needs. Restart the player if prompted to apply an update. If you see an error, follow the message to check your Steam connection and the mod's compatibility.

### Importing or Enabling a Mod Fails

Check that you downloaded a valid plugin package and that you meet the author's requirements for the player version, operating system, and dependencies. Save the error message and share it with the mod's author.

To build your own mod, see the [Developer Quickstart](getting-started).
