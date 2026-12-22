# Security Policy

## Supported Versions

Security fixes are applied to the current maintained version on the default branch.

## Reporting a Vulnerability

Please do not publish exploit details in a public issue or pull request.

If GitHub Private Vulnerability Reporting is enabled for this repository, use the repository's **Security → Advisories → Report a vulnerability** flow.

If private reporting is not available, contact the repository maintainers through a private GitHub channel and include:
- A concise description of the affected component.
- Reproduction steps and the potential impact.
- Any suggested mitigation.

Please allow maintainers reasonable time to investigate and prepare a fix before public disclosure.

## Scope

Do not include real credentials, API keys, personal data, or production account details in bug reports. Use synthetic examples.

## Dependency audit — 2026-12-22

The repository was checked in GitHub Actions with Node.js 22 and the committed npm lockfile.

- Production dependency tree: `npm audit --omit=dev --audit-level=moderate` reported **0 vulnerabilities**.
- Complete development/build dependency tree: `npm audit --audit-level=high` completed successfully but reported **4 moderate findings**. These are in the PWA build-tool dependency chain, not the production runtime dependency tree.

The relevant chain is:

`vite-plugin-pwa@2.0.0 → workbox-build@7.4.1 → glob@11.1.0 → minimatch@10.2.6`

The current audit report identifies these moderate advisories:
- [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) — glob cancellation handling.
- [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) — minimatch pattern-amplification denial of service.
- [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) — minimatch escaping behavior.

The upstream Workbox 7.4.1 dependency range currently resolves the affected `glob` and `minimatch` versions. See the upstream tracking issue:
https://github.com/GoogleChrome/workbox/issues/3599

Do not run `npm audit fix --force` as an automatic remediation: npm reports that this would replace `vite-plugin-pwa@2.0.0` with `1.1.0`, a breaking downgrade. Keep the existing PWA build working, monitor the upstream dependency update, then refresh the lockfile and rerun the full production build and SEO checks when a compatible Workbox release is available.

The CI audit policy deliberately blocks moderate-or-higher findings in production dependencies and high-or-higher findings across the full tree. Moderate development-tool findings remain visible in the workflow log and this note; they are not represented as resolved.
