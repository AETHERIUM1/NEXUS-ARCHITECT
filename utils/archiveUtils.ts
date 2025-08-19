import { UploadedFile } from '../types';
import { fileToDataURL } from './fileUtils';

/**
 * Decompresses a .zip or .rar file and returns its contents as an array of UploadedFile objects.
 * @param file The archive file to decompress.
 * @returns A promise that resolves to an array of UploadedFile objects.
 */
export const decompressArchive = async (file: File): Promise<UploadedFile[]> => {
    const lib = (window as any).libarchive;
    if (!lib) {
        throw new Error('Archive processing library is not loaded.');
    }

    const archive = await lib.open(file);
    const extractedFilesObject = await archive.extract_files();
    
    const uploadedFiles: UploadedFile[] = [];

    for (const fileName in extractedFilesObject) {
        // The library returns File objects. We need to convert them to our UploadedFile format.
        const extractedFile = extractedFilesObject[fileName];
        try {
            const dataUrl = await fileToDataURL(extractedFile);
            uploadedFiles.push({
                name: extractedFile.name,
                type: extractedFile.type,
                size: extractedFile.size,
                data: dataUrl,
            });
        } catch (error) {
            console.error(`Error processing extracted file "${extractedFile.name}":`, error);
            // Skip files that can't be read.
        }
    }

    return uploadedFiles;
};