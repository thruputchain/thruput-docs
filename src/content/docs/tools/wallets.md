---
title: Wallets
description: Install the Thruput Wallet or Thruput Varial in Chrome for Thruput development.
---

Two browser wallets support Thruput. Install either one from its GitHub release with **Load unpacked**.

## Thruput Wallet

The [Thruput Wallet](https://github.com/thruputchain/thruput-wallet) is the dedicated Thruput wallet extension. Create a wallet, then use it with any Thruput app. To show addresses as `Z` StrKeys, turn on **Stellar mode** in **Settings**. Download it from the [latest release](https://github.com/thruputchain/thruput-wallet/releases/latest).

## Thruput Varial

[Thruput Varial](https://github.com/thruputchain/thruput-varial) is a fork of the Varial wallet extension. It does not support Stellar Mainnet. Use it for development only. To use Thruput, click **Thruput** in the header of the home screen. Thruput mode uses the same keys as your Stellar accounts and shows their Thruput accounts as `Z` addresses. Download it from the [latest release](https://github.com/thruputchain/thruput-varial/releases/latest).

## Install with Load unpacked

1. Download the Chrome ZIP from the wallet's latest release and extract it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted folder that directly contains `manifest.json`.
4. Open the puzzle-piece menu beside the address bar and pin the wallet.

![Chrome's Extensions page with Developer mode enabled and the Load unpacked button](/images/wallet/wallet-install.png)

To update, replace the folder's contents with a newer release and click **Reload** on the wallet's card. Always load the same folder: Chrome treats another folder as a new extension, with an empty wallet. Keep your recovery phrase. To get test tokens, see [Faucet](/tools/faucet/). If an app does not detect the wallet, enable the extension and refresh the app tab.

For application integration, see the [TypeScript integration](/typescript/wallet-integration/) or [React wallet hooks](/react/wallets/).
