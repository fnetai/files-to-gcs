import { Storage } from '@google-cloud/storage';

import listFiles from "@flownet/lib-list-files";
import path from "node:path";
import mime from "mime-types";

/**
 * Uploads files to a Google Cloud Storage bucket and returns an array of metadata for each uploaded file.
 *
 * @param {Object} args - The arguments object.
 * @param {string} args.projectId - The Google Cloud project ID.
 * @param {string} args.keyFilename - The file containing Google Cloud credentials.
 * @param {string} args.bucketName - The name of the Google Cloud Storage bucket where files will be uploaded.
 * @param {string} args.dir - The local directory containing files to upload.
 * @param {string} args.pattern - The glob pattern to match files in the local directory.
 * @param {string} [args.destDir="/"] - The destination directory in the bucket.
 * @param {boolean} [args.dryRun=false] - If true, performs all operations except the actual upload.
 * @param {Object} [args.metadata={}] - Additional metadata to attach to the uploaded files.
 * @param {string} [args.domain] - Custom domain for the uploaded files.
 * @param {boolean} [args.verbose=false] - If true, logs details about each uploaded file.
 * @returns {Promise<Object>} - An object containing an array of uploaded files with metadata.
 */
export default async ({
  projectId,
  keyFilename,
  bucketName,
  dir,
  pattern,
  destDir = "/",
  dryRun = false,
  metadata = {},
  domain,
  verbose = false
}) => {

  if (!projectId) throw new Error('projectId is required.');

  if (!keyFilename) throw new Error('keyFilename is required.');

  if (!bucketName) throw new Error('bucketName is required.');

  if (!pattern) throw new Error('pattern is required.');

  const storage = new Storage({
    projectId,
    keyFilename
  });

  const bucket = storage.bucket(bucketName);

  // source files
  dir = dir || process.cwd();

  const files = await listFiles({ pattern, dir, nodir: true });

  destDir = destDir || "/";

  const uploadedFiles = [];

  for await (const file of files) {

    const srcFile = path.resolve(dir, file);
    const destFile = path.join(destDir, file);

    let defaultUrl = `https://${bucketName}.storage.googleapis.com/${destFile}`;
    if (domain) defaultUrl = `https://${domain}/${destFile}`;

    const uploadedFile = { from: srcFile, to: destFile, url: defaultUrl };
    uploadedFiles.push(uploadedFile);

    const metadataFinal = {
      "surrogate-key": "gcs",
      contentType: mime.contentType(path.extname(file)) || 'application/octet-stream',
      ...metadata
    }

    dryRun = (dryRun === true);

    if (!dryRun) {
      await bucket.upload(srcFile, {
        destination: destFile,
        gzip: true,
        metadata: metadataFinal,
      });
    }

    if (verbose) console.log(uploadedFile);
  }

  return {
    files: uploadedFiles
  };
}