import { UploadedFile } from '../types';

// Source: https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types
// and Gemini API documentation.
const extensionToMimeType: { [key: string]: string } = {
    // Text
    'txt': 'text/plain',
    'html': 'text/html',
    'htm': 'text/html',
    'css': 'text/css',
    'js': 'text/javascript',
    'mjs': 'text/javascript',
    'json': 'application/json',
    'xml': 'application/xml',
    'md': 'text/markdown',
    'csv': 'text/csv',
    
    // Images
    'png': 'image/png',
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'webp': 'image/webp',
    'gif': 'image/gif',
    'svg': 'image/svg+xml',
    'heic': 'image/heic',
    'heif': 'image/heif',
    'bmp': 'image/bmp',
    'ico': 'image/x-icon',
    'tiff': 'image/tiff',

    // Documents
    'pdf': 'application/pdf',
    'doc': 'application/msword',
    'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'xls': 'application/vnd.ms-excel',
    'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'ppt': 'application/vnd.ms-powerpoint',
    'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'rtf': 'application/rtf',
    'odt': 'application/vnd.oasis.opendocument.text',
    'ods': 'application/vnd.oasis.opendocument.spreadsheet',

    // Audio
    'mp3': 'audio/mpeg',
    'wav': 'audio/wav',
    'ogg': 'audio/ogg',
    'flac': 'audio/flac',
    'aac': 'audio/aac',
    'm4a': 'audio/mp4',

    // Video
    'mp4': 'video/mp4',
    'webm': 'video/webm',
    'mov': 'video/quicktime',
    'avi': 'video/x-msvideo',
    'mpeg': 'video/mpeg',
    'mpg': 'video/mpeg',
    'wmv': 'video/x-ms-wmv',

    // Code (using text/plain for many for broad compatibility)
    'py': 'text/x-python',
    'java': 'text/x-java-source',
    'c': 'text/x-c',
    'cpp': 'text/x-c',
    'h': 'text/x-c',
    'cs': 'text/plain',
    'go': 'text/x-go',
    'rb': 'text/x-ruby',
    'php': 'text/plain', // application/x-httpd-php is also possible
    'sh': 'application/x-sh',
    'ts': 'text/plain',
    'tsx': 'text/plain',
    'jsx': 'text/plain',
    'sql': 'application/sql',
};


export const getMimeType = (file: UploadedFile | File): string => {
    // 1. Prioritize the browser-provided MIME type if it's specific and not generic.
    if (file.type && file.type !== 'application/octet-stream') {
        return file.type;
    }
    
    // 2. Fallback to extension-based lookup.
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (extension && extensionToMimeType[extension]) {
        return extensionToMimeType[extension];
    }

    // 3. Last resort: use the (potentially generic) browser type or the ultimate fallback.
    return file.type || 'application/octet-stream';
};

export const fileToDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};
