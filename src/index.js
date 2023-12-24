import { Storage } from '@google-cloud/storage';

import listFiles from "@flownet/lib-list-files";
import path from "node:path";
import mime from "mime-types";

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

        dryRun = dryRun === true;

        if (!dryRun) {
            await bucket.upload(srcFile, {
                destination: destFile,
                gzip: true,
                metadata:metadataFinal,
            });
        }

        if (verbose) console.log(uploadedFile);
    }

    return {
        files: uploadedFiles
    };
}