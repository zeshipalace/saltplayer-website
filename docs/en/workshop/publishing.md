# Publish Mods

After [building and installing](getting-started#build-and-install) your mod, verify that it works, its settings can be changed, and it can be enabled and disabled. You can then share it through GitHub or Steam Workshop.

## Share on GitHub

Publish the generated `.spmod` package on GitHub Releases. Describe what it does, which operating systems and player versions it supports, what permissions it uses, and how to install it.

Add the [salt-player-plugins](https://github.com/topics/salt-player-plugins) topic to your repository so users can find it through the player or this site. Link to the [local import instructions](usage#import-a-local-mod).

## Publish to Steam Workshop

The Steam edition includes a **Workshop Publisher** that is hidden by default.

### Enable the Publisher

1. Start Steam and sign in with the account that owns Salt Player
2. Right-click Salt Player in your Steam library and open **Properties → General**
3. Add `--workshop-publisher` under **Launch Options**
4. Start Salt Player from Steam

Once Steam initializes, **Workshop Publisher** appears on the **Workshop** page. Keep the launch option to retain access. To hide the publisher, remove the option, fully quit the player, and relaunch it.

### Publish and Update

1. Open **Workshop → Workshop Publisher** in the player
2. Select **Publish New Mod** and upload a `.spmod` package and a PNG, JPG, or GIF cover image smaller than 1 MB
3. Review the title and description, accept the Workshop terms, publish, and stay on the page until Steam confirms the upload
4. Open the uploaded item's Steam page, follow the prompts to accept the agreement, and set its visibility

New items are private by default. Once the package and description are ready, change visibility on the Steam item page.

To update a mod, select it under **Uploaded Mods**. Replace the package or cover as needed, edit the title or description, and add update notes. Fields you leave alone keep their values. Updating preserves the item's visibility.

The publisher accepts `.spmod` packages. If the upload status is unclear, check whether the item appears on Steam before retrying.

Once published, share the item's [Steam Workshop](https://steamcommunity.com/app/3009140/workshop/) link and point users to the [subscription instructions](usage#subscribe-on-steam).
