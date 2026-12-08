---
title: Thruput Wallet
description: Install the Thruput Wallet in Chrome or Firefox, connect it to Futurenet or a local node, and get test tokens.
---

The [Thruput Wallet](https://github.com/thruputchain/thruput-wallet) is a browser wallet for Chrome 120 or later and Firefox 128 or later. It holds your keys, connects to Thruput apps, and shows each transaction before you approve it.

:::caution[Beta]
The wallet supports Futurenet and local nodes. Futurenet tokens have no value. Do not use a recovery phrase that holds real funds.
:::

## Download and extract

1. Open the [latest release](https://github.com/thruputchain/thruput-wallet/releases/latest).
2. Download the Chrome ZIP or the Firefox ZIP.
3. Extract it to a stable location. The browser loads the extension from the folder that directly contains `manifest.json`.

## Load it in Chrome

1. Open `chrome://extensions` in the address bar.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Select the extracted folder that directly contains `manifest.json`, not the ZIP or its parent folder.
5. Open the puzzle-piece menu beside Chrome's address bar. Find **Thruput Wallet** and click its pin button to keep it in the toolbar.

![Chrome's Extensions page with Developer mode enabled and the Load unpacked button](/images/wallet/wallet-install.png)

## Load it in Firefox

1. Open `about:debugging#/runtime/this-firefox` in the address bar.
2. Click **Load Temporary Add-on**.
3. Select `manifest.json` in the extracted folder.

Firefox removes a temporary add-on when it closes. Load it again after each restart.

## Set up the wallet

Open the wallet from the toolbar. Create a wallet, or restore one from its recovery phrase.

The wallet starts on Futurenet. Select **Get test tokens** to fund the account, or use the [Futurenet faucet](/tools/faucet/). To use a [local node](/cli/local-node/), select **Local node** in the network menu at the top of the wallet. Add other networks in **Settings** > **Networks**.

The wallet shows addresses in base58. Turn on **Stellar mode** in **Settings** to show them as `Z` StrKeys. You can enter either form in both modes.

## Update the wallet

Download and extract a newer release into the same folder. Then reload the extension: click **Reload** on its card in `chrome://extensions`, or on its entry in `about:debugging` in Firefox. Refresh any connected app tabs.

## Thruput Varial

[Thruput Varial](https://github.com/thruputchain/thruput-varial) is a fork of Stellar's Varial wallet with a Thruput mode. It is a proof of concept for Chrome. To try it, download the Chrome ZIP from its [releases](https://github.com/thruputchain/thruput-varial/releases) and load it as in [Load it in Chrome](#load-it-in-chrome). For Thruput development, use the Thruput Wallet.

## If something does not work

| Symptom | Check |
| --- | --- |
| Chrome cannot find the manifest | Select the extracted folder that directly contains `manifest.json`. |
| The wallet is gone after Firefox restarts | Firefox removes temporary add-ons when it closes. Load it again. |
| The app does not detect a wallet | Enable the extension, allow it on the site, and refresh the app tab. |

For application integration, see the [TypeScript integration](/typescript/wallet-integration/) or [React wallet hooks](/react/wallets/).
