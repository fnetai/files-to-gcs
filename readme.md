# @fnet/files-to-gcs

@fnet/files-to-gcs is a straightforward utility designed to facilitate the uploading of files from a specified directory to a Google Cloud Storage bucket. It offers an efficient way to transfer files, making it suitable for users needing to manage files in cloud storage environments.

## How It Works

The utility connects to a Google Cloud Storage bucket using your specified project credentials. It takes a pattern to match files within a directory, and uploads these files to a destination directory in the specified GCS bucket. You have the option to perform a dry run to preview the files and their destinations without actually uploading them.

## Key Features

- Upload files from a local directory to a Google Cloud Storage bucket.
- Specify a pattern to filter which files to upload.
- Customize the destination directory within the GCS bucket.
- Option for a dry run to see what would be uploaded without making changes.
- Set custom metadata for uploaded files.
- Verbose mode to log the details of each file upload.

## Conclusion

This utility is a useful tool for users needing to transfer files from their local directories to Google Cloud Storage. Its simplicity and support for dry runs help ensure that users can confidently manage their file uploads without unintended changes.