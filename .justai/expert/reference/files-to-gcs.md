---
tags:
  - files-to-gcs
  - reference
  - flownet
  - node
  - gcs
  - deploy

summary: |
  The reference for `@fnet/files-to-gcs` (`fnet-files-to-gcs`): uploads local files matched
  by `@fnet/list-files` glob patterns to Google Cloud Storage via `@google-cloud/storage`,
  with automatic content-type detection, gzip compression, surrogate-key and custom metadata,
  custom domain URLs, and `dryRun` preview. Covers input/output contract, CLI usage, Flownet
  CLI GCS deployer composition, and build/test commands.

queries:
  # Questions
  - "How do I upload files to Google Cloud Storage with @fnet/files-to-gcs?"
  - "How does dryRun work in @fnet/files-to-gcs?"
  - "What metadata does @fnet/files-to-gcs attach to uploaded files?"
  - "How does the Flownet CLI GCS deployer use fnet-files-to-gcs?"

  # Noun/keyword phrases
  - "@fnet/files-to-gcs input output"
  - "fnet-files-to-gcs CLI flags"
  - "GCS surrogate-key cacheControl"

  # Imperative/task forms
  - "Simulate a Google Cloud Storage upload with dryRun"
  - "Deploy built assets to a GCS bucket from Flownet"
---

# `@fnet/files-to-gcs`

## What it is for

Publishing static assets or packaged builds to Google Cloud Storage requires matching local
files by glob, computing bucket destination paths, detecting `Content-Type` headers, enabling
gzip compression, applying cache/CDN metadata, and optionally previewing uploads without
touching the bucket. `@fnet/files-to-gcs` exposes this as both an async JavaScript function
and the `fnet-files-to-gcs` CLI command.

## Input

| Field | Required | Default | Description |
|---|---|---|---|
| `projectId` | yes | — | Google Cloud project ID. |
| `keyFilename` | yes | — | Path to the GCP service-account JSON key file. |
| `bucketName` | yes | — | Target GCS bucket name. |
| `pattern` | yes | — | Relative glob pattern string or array of patterns passed to `@fnet/list-files` (`nodir: true`). |
| `dir` | no | `process.cwd()` | Local root directory to search for matching files. |
| `destDir` | no | `"/"` | Destination directory prefix inside the bucket. |
| `dryRun` | no | `false` | When `true`, resolves files and URLs without calling `bucket.upload`. |
| `metadata` | no | `{}` | Extra GCS object metadata merged over `{ "surrogate-key": "gcs", contentType }`. |
| `domain` | no | none | Custom domain used in returned URLs (`https://<domain>/<to>`) instead of `https://<bucketName>.storage.googleapis.com/<to>`. |
| `verbose` | no | `false` | When `true`, logs each `{ from, to, url }` entry as it is processed. |

Each uploaded file uses `gzip: true` and detects `contentType` via `mime-types` from the file
extension (falling back to `application/octet-stream`).

## Output

Returns `{ files }`, where each item in `files` is:

| Field | Type | Description |
|---|---|---|
| `from` | `string` | Resolved absolute local source path. |
| `to` | `string` | Bucket destination path (`path.join(destDir, file)`). |
| `url` | `string` | Public URL using `domain` when provided, otherwise the default GCS bucket URL. |

## Who composes it

- **Flownet CLI GCS deployer** (`fnetai/cli`): `src/builder/deploy/gcs/index.js` reads the
  `gcs` config via `@fnet/config` and invokes `fnet-files-to-gcs` via `@fnet/shelljs` with
  `--projectId`, `--bucketName`, `--keyFilename`, `--dir`, `--pattern` (`dist/**/**`,
  `bin/**/**`, `test/**/**`, `*.html`), `--destDir`, `--metadata.cacheControl`, optional
  `--domain`, and optional `--dryRun`. Listed in `@fnet/cli`'s `dependencies`.
- **Composed dependencies**: uses `@fnet/list-files` for glob discovery, `@google-cloud/storage`
  for uploads, and `mime-types` for content types.

## Build, test, and run

```bash
# Build ESM/CJS library and CLI (dist/cli/esm) into .workspace/bun/dist/
fnode build

# Run unit tests (required-input validation and dryRun without contacting GCS)
bun test test

# Run the built CLI locally
fnode cli --projectId my-proj --keyFilename key.json --bucketName my-bucket --pattern 'dist/**' --dryRun
```

The package stays on the `node` runtime for now (moving to `bun` is tracked in `fnetai/cli#196`).
