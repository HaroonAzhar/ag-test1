export type LabType = 'video' | 'book';

export interface FileSystem {
    [path: string]: string;
}

export interface Lab {
    id: string;
    name: string;
    type: LabType;
    resourceSrc: string; // URL or Base64 data URI
    createdAt: number;
    files: FileSystem;
}

export const DEFAULT_FILES: FileSystem = {
    '/index.html': '<!DOCTYPE html>\n<html>\n<body>\n  <div id="app"></div>\n  <script src="script.js"></script>\n</body>\n</html>',
    '/script.js': 'console.log("Hello from Code-Along!");\n\ndocument.getElementById("app").innerHTML = "<h1>Hello World</h1>";',
    '/style.css': 'body { font-family: sans-serif; padding: 20px; }'
};
