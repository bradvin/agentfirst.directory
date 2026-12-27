# Manual D1 publication of a single approved removal

This is a narrow alternative to an `approve-publication` attestation in the
content repository's manual D1 publication audit. It does not change the public
submission process, editorial fit/evidence rules, `validate`, workflow triggers,
the grandfathered baseline, native GitHub settings, or deployment authority.
It does not enable additions, listing edits, bulk edits, or bulk removals.

## Approval and source checks

The latest published human `bradvin` review must be an independent GitHub
**APPROVED** review on the exact PR head. A comment or PR description is not
approval. A newer published review (including COMMENTED, REQUEST_CHANGES or a
dismissed review) supersedes an older approval; a pending draft does not.
Both the review commit and the packet's `head` must match the PR head.

Use the existing `<!-- agentfirst-policy-approval -->` marker followed by one JSON
object, with `repository`, numeric `pr`, full `head`, `policy: "v0.3"`,
`decision: "approve-removal"`, the filename `slug`, and a `record` URL.
No passing-fit or evidence-verification claims are required for deleting a listing
that failed fit. The removal reason must already be recorded in an issue in this
repository. `record` must be its canonical `https://github.com/bradvin/agentfirst.directory/issues/NUMBER`
URL (no fragment, query or trailing slash). The audit fetches that issue read-only
and refuses unavailable, malformed, empty or PR-as-issue records. Brad must read
and approve the actual reason: the verifier checks existence and nonempty title
and body, not the semantic truth of the reason or what the reviewer read.

For every post-baseline squash merge, the publication gate still checks merge
provenance, current reviews and equality between the approved PR-head tree and
the published squash tree. For removal it additionally checks:

- Exactly two changed paths in both the complete PR file list and the immutable
  local Git delta from the squash parent to the squash commit.
- Deletion of `tools/SLUG.md`, which must exist as a regular file in the parent.
- Modification of the regular `tool-submitters.json` file, with exactly the
  `SLUG` key removed. All other keys and values must remain unchanged; JSON
  formatting/key order are not publication data. Both maps must be JSON objects
  with nonempty string values. A missing entry is not an authorized removal.
- No additions, renames, listing edits, mode changes or unrelated changes.

Nothing runs contributor code or reads a contributor working tree to establish
this proof. Git objects come from the pinned main checkout; GitHub review, file
and reason reads use the existing read-only publication token. Missing data or
API/Git errors stop publication before production credentials are available.
GitHub reads are not transactional, as with the existing publication audit.

This exception is **publication-only**. The supplemental `submission-policy`
status does not accept `approve-removal`; it remains unchanged for public
submissions and may remain red for a removal. Do not invent a passing product
attestation to turn it green or weaken required checks. If native requirements
later make that status mandatory for removals, stop for a separately approved
design rather than bypassing it. Native review requirements and `validate` still
apply. An approval does not authorize running Publish D1 or deployment.

## Kapso PR #214: exact review body and timing

The recorded reason is https://github.com/bradvin/agentfirst.directory/issues/165.
For the observed PR #214 head `2869696d4a4ea8f1da3bdcc9f0dc641aff2a6b34`, the
exact body of Brad's **APPROVE** review would be:

```text
<!-- agentfirst-policy-approval -->
{"repository":"bradvin/agentfirst.directory","pr":214,"head":"2869696d4a4ea8f1da3bdcc9f0dc641aff2a6b34","policy":"v0.3","decision":"approve-removal","slug":"kapso","record":"https://github.com/bradvin/agentfirst.directory/issues/165"}
```

This is a format for that head, **not an instruction to submit it now**. Leave
#214 open and unchanged while this gate fix is under review. Only after the gate
fix is merged may #214 be updated from main under its separate authorization.
That update changes the head, so replace the `head` above with the newly verified
full PR head and submit a new APPROVE review on that exact revision. Never reuse
the observed-head body after updating the branch. Return the updated removal PR
for Brad's approval and merge; neither is authorized by this documentation.
Manual D1 publication remains a separate explicit decision.
