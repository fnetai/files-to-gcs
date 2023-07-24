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
    destDir="/",
    dryRun=false,
    headers={}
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

        uploadedFiles.push({ from: srcFile, to: destFile });

        const metadata = {
            "surrogate-key": "gcs",
            contentType: mime.contentType(path.extname(file)) || 'application/octet-stream'
        }

        dryRun = dryRun === true;

        if (!dryRun) {
            await bucket.upload(srcFile, {
                destination: destFile,
                gzip: true,
                metadata,
                headers: headers
            });
        }

        // console.log(srcFile, "-->", destFile);
    }
    
    return {
        files: uploadedFiles
    };
}