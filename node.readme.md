## Core Node Overview: `lib-upload-files-to-gcs`

### Description

The `lib-upload-files-to-gcs` Core Node is a specialized utility designed to streamline the process of uploading files to Google Cloud Storage (GCS) buckets. By utilizing Google Cloud's Storage SDK, it provides a robust method to push files from a local directory to a GCS bucket, with the added capability to specify patterns, destination directories, and customize headers, all in one integrated package.

### Features

1. **Integrated Google Cloud SDK**: Relies on Google Cloud's Storage SDK for authenticated, secure file transfers to GCS.
2. **Pattern-based File Selection**: Offers flexibility by allowing the user to specify which files to upload based on patterns.
3. **Custom Destination Directory**: Files can be uploaded to a specific directory within the GCS bucket.
4. **MIME Type Recognition**: Automatically determines the MIME type of the files, ensuring proper content type handling in GCS.
5. **Dry Run Option**: Lets users preview the upload without actually transferring files, aiding in validation and testing scenarios.
6. **Custom Headers**: Users can pass custom headers for advanced GCS configurations.
7. **Verbose Output**: For each file uploaded, a console log is generated indicating the source and destination paths.

### Use Cases

- **Data Backups**: Quickly backup local datasets or files to GCS for redundancy or disaster recovery purposes.
- **Media Hosting**: Efficiently upload media assets, such as images, videos, or audio, for hosting on GCS and subsequent serving to applications or websites.
- **Deployment Artifacts**: Upload build or deployment artifacts to GCS for distribution or staging before deployment.
- **Content Delivery**: Integrate with content delivery workflows where assets are regularly pushed to GCS for distribution via CDNs or other platforms.

The `lib-upload-files-to-gcs` node is an indispensable tool for developers and IT professionals seeking an efficient, reliable, and configurable method to manage their file uploads to Google Cloud Storage.