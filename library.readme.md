## Core Node Overview: upload-files-to-gcs

### Purpose:
The `upload-files-to-gcs` Core Node facilitates the process of uploading files from a local directory to a cloud storage bucket. The Node offers flexibility in determining which files to upload based on a pattern and allows users to define target directories within the storage bucket.

### Inputs:

- `projectId`: The ID of the cloud project.
- `keyFilename`: The path to the project's credentials file.
- `bucketName`: The name of the target storage bucket.
- `dir`: (Optional) Source directory from where the files are to be uploaded. If not provided, it takes files from the current directory.
- `pattern`: A pattern to match files in the source directory for uploading.
- `destDir`: (Optional) The target directory within the storage bucket. Defaults to the root directory if not provided.
- `dryRun`: (Optional) If set to `true`, the function simulates the upload process without actually transferring files, allowing users to verify the operation.
- `headers`: (Optional) Additional headers to be sent during the upload.

### Outputs:

- `files`: An array detailing the source and destination of each file that was intended for upload.

### Behavior:

1. Checks for mandatory parameters and validates their presence.
2. Establishes a connection with the cloud storage bucket.
3. Identifies files in the designated source directory that match the given pattern.
4. For every identified file:
   - Prepares necessary metadata.
   - If not in a simulated mode (`dryRun`), transfers the file to the designated cloud storage bucket and logs the operation.
5. Returns a summary of the files processed.