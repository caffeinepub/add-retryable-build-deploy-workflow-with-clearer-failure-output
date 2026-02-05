# Specification

## Summary
**Goal:** Make the project’s build/deploy workflow provide clearer failure diagnostics and support a safe, repeatable retry after a failed deployment.

**Planned changes:**
- Update the build/deploy workflow to label and log each major step (build, canister install/upgrade, asset deploy) and surface the underlying command/error output when a step fails.
- Add a documented retry path (e.g., retry command/flag or dedicated retry script) that can re-run the failed step immediately after failure without manual cleanup.
- Ensure retries are safe and do not leave canister state or frontend assets partially deployed after transient failures.

**User-visible outcome:** When a deployment fails, the output clearly shows which step failed and the relevant error details, and the user can re-run the failed step via a supported retry mechanism without manual cleanup.
