# Security Policy

## Supported versions

Security fixes are made on the `develop` branch only. They ship in a new release of the current major line, first under the npm `next` tag, then promoted to `latest`. A published release is never patched afterwards, an older 11.x one included.

| Version          | Supported                       | npm tag          |
| ---------------- | ------------------------------- | ---------------- |
| 11.x             | Yes, through a new 11.x release | `latest`, `next` |
| 10.x and earlier | No, end-of-life                 |                  |

Version 10.x reached end-of-life in December 2026, and versions 7.x, 8.x and 9.x in September 2026: they no longer receive security fixes. If you are on an unsupported version, upgrade to the newest 11.x release. The [migration guide](https://starknet-js.com/docs/guides/migrate) covers the breaking changes between major versions.

## Scope and assumptions

starknet.js is a client library, and its security scope rests on two assumptions:

- **The RPC node is honest and spec-conformant.** The library decodes whatever the configured node returns, trusting it to follow the Starknet JSON-RPC specification. Checking that a node's responses are well-formed is the node's job (Pathfinder, Juno, devnet), not the library's. A compromised or malicious node can already return any data — wrong balances, fake call results, forged events — and the library does not defend against that.
- **Contract ABIs describe real, compiled contracts.** Given an ABI, the library trusts that it is the ABI of a contract the Cairo compiler could produce. It does not harden against hand-written ABIs that declare types no contract can express.

A report that only reproduces through a dishonest node, or through an ABI that no compiled contract could produce, falls outside this scope.

## Reporting a vulnerability

Please do not open a public issue or pull request for a suspected vulnerability.

Report it privately through GitHub's private vulnerability reporting:
<https://github.com/starknet-foundation/starknet.js/security/advisories/new>

Where you can, include:

- the affected version(s) and the code path (file and function),
- a minimal reproduction or proof of concept,
- the impact you believe it has.

You will receive an acknowledgement within 3 business days and an initial assessment within 10 business days. We keep you updated in the advisory thread and agree a disclosure date with you.

## Disclosure process

1. The report is confirmed and assigned a severity.
2. A fix is developed, released to every supported line, and verified against the report.
3. The GitHub security advisory is published with credit to the reporter, a CVE is requested where warranted, and the fixed versions are named in the release notes.

We ask reporters to hold public disclosure until the advisory is published.

## Bug bounty

starknet.js is not currently in scope of the Starknet bug bounty program on Immunefi.
