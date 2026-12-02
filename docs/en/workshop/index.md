# Workshop <Badge type="tip" text="Windows" /> <Badge type="tip" text="Linux" />

Workshop lets you extend Salt Player with mods, also called plugins. Install mods shared by the community or develop your own in Kotlin or Java.

Workshop is available on Windows and Linux. The plugin API is experimental. Before installing a mod, check the author's requirements for the operating system, player version, and permissions.

## What Mods Can Do

Mods can use the SPW Workshop API to read playback state and lyrics, control playback, query the music library, register shortcuts, or change player behavior and UI through hooks. Available features depend on the mod, the player version, and the permissions you grant.

The player has a single place to import, enable, disable, and configure mods. The Steam edition also supports subscribing to, downloading, and publishing mods through Steam Workshop.

## Find Mods

| Source | Where to look | How to install |
| --- | --- | --- |
| Steam Workshop | [Browse Salt Player Workshop](https://steamcommunity.com/app/3009140/workshop/) | Subscribe through Steam, then enable the mod in the player when the download finishes. |
| GitHub community | [Find Salt Player plugins](https://github.com/topics/salt-player-plugins) | Follow the author's instructions to download the package, then import it into the player. |

See [Install and Manage Mods](usage) for detailed steps.

## Documentation

- [Install and Manage Mods](usage) covers local imports, Steam subscriptions, permissions, settings, and updates
- [Developer Quickstart](getting-started) covers Gradle setup, the plugin class, playback extensions, and metadata
- [Plugin Configuration](configs) covers settings UI, reading and writing settings, and change listeners
- [Plugin Permissions](permissions) covers permission declarations, checks, and handling denials
- [Direct Hook API](hook) covers method hooks, UI replacement, and appended content
- [Plugin Performance](performance) covers startup, background tasks, and high-frequency callbacks
- [Publish Mods](publishing) covers GitHub releases and publishing and updating mods on Steam Workshop

## Developer Resources

SPW Workshop API uses PF4J to provide extension points and public player interfaces for JVM plugins.

- [Developer guide and examples](getting-started)
- [API source code](https://github.com/Moriafly/spw-workshop-api)
- [Complete example project](https://github.com/Moriafly/spw-workshop-api/tree/main/example)
- [API releases](https://github.com/Moriafly/spw-workshop-api/releases)
- [API issue tracker](https://github.com/Moriafly/spw-workshop-api/issues)

For help with a third-party mod, contact its author with the player version, the mod version, and the error details.
