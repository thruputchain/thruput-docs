---
title: Build a token
description: Build and test a Token contract with balances, allowances, administrator-controlled supply, and standard events.
---

Build the `token` contract in the [examples repository](https://github.com/thruputchain/thruput-examples/tree/main/contracts/token). You will trace a transfer, exercise minting and allowances, and test both native and RV32 execution.

This is a contract guide. The [counter series](/tutorials/build-a-counter/) covers the full contract-to-application journey; [TypeScript](/typescript/) covers application interactions.

## Recognize a standard token

A standard token provides both `Token` and `TokenMetadata`. The Rust SDK's
`StandardTokenClient::new(&address).is_supported()` asks
`InterfaceDiscovery` for both in one call. Only `Some(true)` confirms
support. Read the balance in base units and format it with the contract's
`decimals()`. The token also provides `name()` and `symbol()`.

A fixed-supply token can qualify without mint or burn. Query `TokenMint`
and `TokenBurn` separately if your application needs them. The native
token supports mint and permit and omits burn. This example exposes its own
`ExampleInit` and `MetadataInit` entrypoints for deployment.

### Migrating existing contracts

The ERC20, ERC721 and ERC165 families are now Token, Nft and InterfaceDiscovery.
Rebuild contracts and regenerate clients together. Names affect call IDs,
event topics and typed errors. Plan a new deployment and account for balances
and allowances before moving clients to the new address. The
[SDK migration guide](https://github.com/thruputchain/thruput-sdk-rs/blob/main/TOKEN-MIGRATION.md)
compares the standard with ERC-20, SEP-41 and SPL Token.

## Prepare the project

Complete [CLI and Cargo setup](/cli/install/), then clone the examples repository if you do not already have it:

```bash
git clone https://github.com/thruputchain/thruput-examples.git
cd thruput-examples
```

Use the workspace's manifests, toolchain, and lockfile together. The token implements the shared interface crates rather than copying their definitions.

## Model the token state

Open `contracts/token/src/implementation.rs`:

```rust
pub struct TokenContract {
    config: Value<Config>,
    balances: Map<ContractAddress, Balance>,
    allowances: Map<ContractAddress, Map<ContractAddress, Allowance>>,
    total_supply: Balance,
}
```

The storage attribute derives paths for these handles:

| Field | Job |
| --- | --- |
| `config` | Administrator and token metadata |
| `balances` | Each account's nonnegative token amount |
| `allowances` | An owner/spender pair's remaining authorization |
| `total_supply` | Outstanding tokens |

Different map keys are independent. Balance changes use deltas instead of replacing a shared absolute value. See [Storage Types](/contracts/storage-types/) for the merge rules.

## Follow a transfer

The implementation takes the payer from the direct caller. The internal `_move` helper does the debit, the credit, and the event:

```rust
fn transfer(&mut self, receiver: &ContractAddress, amount: Amount) {
    check_amount(amount);
    let owner = get_caller();

    self._move(&owner, receiver, amount);
}

// Move `amount` from `owner` to `receiver` and emit [`TransferEvent`].
fn _move(&mut self, owner: &ContractAddress, receiver: &ContractAddress, amount: Amount) {
    self._decrease_balance(owner, amount);
    self._lazy_increase_balance(receiver, amount);

    TransferEvent::new(owner, receiver, amount).log();
}
```

`check_amount` rejects a negative amount with `NegativeAmount`. The checked debit throws `TooLarge` if the balance does not cover the amount. The contract has no separate insufficient-balance error. The credit records a relative increase. The event records the movement for applications; it is not the source of the contract's balance state.

`transfer_from` first spends the caller's allowance, then performs the same debit and credit. An allowance belongs to a specific owner/spender pair, not to every caller.

## Apply supply and allowance policy

Read the `mint`, `burn`, `clawback`, and `adjust_allowance` implementations:

- Minting and clawback require the configured administrator. Holders burn their own tokens with `burn`, or tokens they hold an allowance for with `burn_from`.
- Initialization records that administrator and rejects a later initialization.
- Allowances change by a signed `difference`. A positive value adds authority; a negative value removes it.
- `delete_allowance` deletes an allowance. `delete_balance` requires a zero balance before it deletes its row.
- Only the two delete paths are exclusive. Each requests sole write access to its entry for the block. Other balance and allowance writes are not exclusive.

The metadata feature adds name, symbol, and decimals. The permit feature adds signed-operation authorization. The [Permit example](https://github.com/thruputchain/thruput-examples/tree/main/contracts/permit) shows the full flow. Keep the basic transfer policy clear before extending either surface.

## Exercise the contract

```bash
cargo test -p token --locked
```

This reports `token_test_rv32` as ignored. It needs the built artifact; `thruput test` runs it in the next section.

`tests/test_native.rs` deploys the contract in the SDK environment and runs the shared scenarios under `tests/common`. Inspect those scenarios for administrator checks, minting, transfers, allowance spending, cleanup, and expected exceptions.

`tests/same_block.rs` tests behavior that a serial-only token test would miss:

| Scenario | Expected result |
| --- | --- |
| Compatible credits to one balance | Deltas merge |
| Debits covered by the balance | Both can commit |
| Combined debits exceed the balance | Reservation excludes an overdrawing transaction |
| Read during the same block | Reads the block snapshot |
| Approval and a separate spending transaction in one block | The new approval is not already spendable from the snapshot |
| Allowance spend and the owner's own debit in one block | Both commit while the balance covers them; one more debit is excluded |

Run a specific case while inspecting the corresponding code:

```bash
cargo test -p token --test same_block same_block_credits_merge --locked
```

**Checkpoint:** the native tests pass, including expected failure paths. A test that deliberately catches a contract exception can still be a passing test.

## Build and test the guest artifact

```bash
thruput build -p token
thruput test -p token
```

The build writes `target/thruput/token.rv32a` and spec sidecars. The artifact test exercises the compiled guest implementation. Keep it as well as the native tests.

You now have a deployable token artifact. Use [Deploy and call](/cli/deploy-and-call/) for network deployment and [Use contract bindings](/typescript/bindings/) for typed application calls. The repository's [token factory](https://github.com/thruputchain/thruput-examples/tree/main/contracts/token-factory) deploys a token with metadata, holder burns, and administrator clawback for the separate launchpad application.

## Work with an agent

```text
Follow Build a token:
https://www.thruput.network/docs/guides/build-a-token/
Use contracts/token in thruput-examples with its workspace lockfile.
Trace administrator checks, transfers, allowances, and events in source.
Run the native, same-block, and RV32 tests. Report actual results and
artifact paths. Do not replace the standard interface with invented APIs.
```
