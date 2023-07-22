import { Storage } from '@google-cloud/storage';

import listFiles from "@flownet/lib-list-files";
import path from "path";
import mime from "mime-types";

export default async (params) => {

    const projectId = params?.projectId;
    if (!projectId) throw new Error('projectId is required.');

    const keyFilename = params?.keyFilename;
    if (!keyFilename) throw new Error('keyFilename is required.');

    const bucketName = params?.bucketName;
    if (!bucketName) throw new Error('bucketName is required.');

    const storage = new Storage({
        projectId,
        keyFilename
    });

    const bucket = storage.bucket(bucketName);


    // source files
    const dir = params?.dir || process.cwd();

    const pattern = params?.pattern;
    if (!pattern) throw new Error('pattern is required.');

    const { result: files } = await listFiles({ pattern, dir, nodir: true });

    const destDir = params?.destDir || "/";

    for await (const file of files) {

        const srcFile = path.resolve(dir, file);
        const destFile = path.join(destDir, file);

        const metadata = {
            "surrogate-key": "gcs",
            contentType: mime.contentType(path.extname(file)) || 'application/octet-stream'
        }

        const dryRun = params?.dryRun === true;

        if (!dryRun) {
            await bucket.upload(srcFile, {
                destination: destFile,
                gzip: true,
                metadata,
                headers: params?.headers
            });
        }

        console.log(srcFile, "-->", destFile);
    }

    return {
        projectId,
        bucketName,
        destDir
    };
}