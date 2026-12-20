---
title: Explorer
description: Use the Futurenet explorer to look up blocks, transactions, and addresses, inspect receipts and events, and read contract specs.
---

Use the [Futurenet explorer](https://explorer.thruput.network/) to look up blocks, transactions, and addresses, inspect receipts and events, and check address balances and recent activity.

## Look Up a Transaction or Address

1. Open the [Futurenet explorer](https://explorer.thruput.network/).
2. Paste a transaction hash, an address, or a block height into the search field. An address can be base58 or a `Z` StrKey.
3. Select **Search**.

The home page lists recent blocks and recent transactions. Select one to inspect it, or follow an address link to view that address.

The **Base58** and **StrKey** buttons in the header select how the explorer shows addresses. Transaction hashes, block hashes, and validator IDs always use base58.

### Transactions

The transaction page shows:

- Transaction status and, once committed, block height, execution result, and gas used.
- The calls in the transaction, with each method and its decoded arguments when the contract has an embedded spec.
- Receipt events, including decoded token transfers, mints, and burns where supported.
- Raw receipt data for debugging.

Events without a supported decoder appear as raw topics and data.

### Blocks

The block page shows the block header and the transactions in the block. The list is in hash order, not execution order.

### Addresses and Tokens

The address page shows the native-token balance. For non-token addresses, it also shows recent transactions and sent or received native-token transfers. Recognized token contracts show token metadata and token transfer history. Other contracts can show their emitted events. A deployed contract with an embedded spec also shows its [contract spec](/reference/contract-spec/): its methods, events, and types.

Address transaction history combines transactions whose root invocation targets the address with native-token transfer activity. It does not cover every nested invocation or every token transfer involving the address.

### Share a Result

Copy the page URL to share a transaction, address, or block:

```text
https://explorer.thruput.network/tx/<transaction-hash>
https://explorer.thruput.network/address/<address>
https://explorer.thruput.network/block/<height>
```

## Community Explorers

Community members run other explorers for Futurenet. The Thruput team does not operate or review them.

- [ThruputScan](https://thruputscan.com/) ([source](https://github.com/tolgayayci/thruput-explorer)): blocks, transactions, addresses, contract specs, and live network throughput. It uses the same paths as the Futurenet explorer, such as `https://thruputscan.com/tx/<transaction-hash>`.

## Inspect State Without an Explorer

Use the CLI for terminal workflows, local nodes, or when the explorer is unavailable:

```bash
thruput balance <wallet-or-address> --profile futurenet
thruput tx show <transaction-hash> --profile futurenet
thruput view <contract-or-alias> <method> --profile futurenet
thruput storage <contract-or-alias> 0x<32-byte-key> --profile futurenet
```

These commands use Futurenet. For a local node, use `--profile local` instead. The hosted explorer does not show your local node's transactions.

Use the [JSON-RPC API](/reference/json-rpc-api/) directly for receipts, status, address-rooted history, and event pagination.

## If a result is missing

Check the full hash or address and the network that produced it. Indexer-backed history can lag, so use `thruput tx show` for the original transaction before submitting another one. A pending or missing result does not prove failure.
