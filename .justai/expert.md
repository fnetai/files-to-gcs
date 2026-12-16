---
tags:
  - files-to-gcs
  - flownet
  - index
  - node
  - gcs
  - deploy

summary: |
  The index for `fnetai/files-to-gcs` (`@fnet/files-to-gcs`, bin `fnet-files-to-gcs`): a
  Flownet node and CLI that matches local files with `@fnet/list-files` glob patterns and
  uploads them to Google Cloud Storage with MIME detection, gzip compression, custom metadata,
  custom domain URLs, and dry-run support. Composed by the Flownet CLI's GCS deployer.

queries:
  # Questions
  - "What is @fnet/files-to-gcs?"
  - "How does Flownet upload built files to Google Cloud Storage?"
  - "What is the fnet-files-to-gcs command?"

  # Noun/keyword phrases
  - "@fnet/files-to-gcs"
  - "fnet-files-to-gcs"
  - "GCS upload dryRun"

  # Imperative/task forms
  - "Upload files matching a glob pattern to Google Cloud Storage"
---

# `@fnet/files-to-gcs`

A Flownet node and CLI (`fnet-files-to-gcs`) that resolves local files with `@fnet/list-files`
and uploads them to a Google Cloud Storage bucket using `@google-cloud/storage`, with
automatic `mime-types` content types, gzip compression, custom metadata, custom CDN domain
URLs, and a `dryRun` mode.

| Document | What it answers |
|---|---|
| [reference/files-to-gcs.md](expert/reference/files-to-gcs.md) | What it is for, input/output contract, metadata and URL behavior, where the Flownet CLI composes it, and how to build, test, and run it. |

Sources synced with it: `src/` (the node) and `fnet/` (its input schema and how-to).
