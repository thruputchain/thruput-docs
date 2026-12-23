---
title: Generate TypeScript bindings
description: Generate typed application bindings from a built contract's canonical specification.
---

Generate bindings from the same contract build you deploy. Bindings provide method descriptors, argument types, result decoders, and declared event and error types.

For Futurenet, use the versions in [Install the CLI](/cli/install/) and [Package setup](/typescript/setup/).

If you upgrade an existing project to CLI `0.50.0-rc.3`, update its Rust SDK dependencies to `0.68.0-rc.5` in `Cargo.toml` before rebuilding. In the application directory, install the packages that match this release candidate:

```bash
npm install --save-exact @thruputchain/client@0.33.0 @thruputchain/protocol@0.23.0 @thruputchain/contract-spec@0.23.0
```

## Generate during a build

```bash
thruput build --bindings ts
```

The build prints the generated binding path alongside the contract artifacts. Use `-p PACKAGE` when selecting a workspace member.

## Write bindings into an application

Build first, then select the binary spec sidecar:

```bash
thruput build
mkdir -p web/src/contracts
thruput codegen ts target/thruput/my_counter.spec.xdr \
  --output web/src/contracts/my-counter.ts
```

Replace `my_counter` with your artifact's name and the output directory with your application's location. You can also pass the `.rv32a` file if it contains a supported spec. The readable `.spec.json` file is not a code generation input.

To generate bindings from a deployed contract instead, pass its address or alias:

```bash
thruput codegen ts --address my-counter --profile local \
  --output web/src/contracts/my-counter.ts
```

The CLI verifies the artifact and reads its embedded spec. If the spec is missing or unsupported, the output file stays unchanged.

## Keep code and deployment aligned

Regenerate bindings when the contract interface changes. After an SDK upgrade, rebuild the contract and regenerate the `.spec.xdr` file and bindings together. The binary spec has no version header.

Do not edit generated files. Put application wrappers next to them so regeneration does not overwrite application logic.

Continue with [Use contract bindings](/typescript/bindings/) for descriptors and typed calls, or [Read events](/typescript/events/) for filters and decoding.
