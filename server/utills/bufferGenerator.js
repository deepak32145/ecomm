import DataUriParser from "datauri/parser.js";
import path from "path";
export const bufferToDataUri = (fileFormat  ) => {
    const parser = new DataUriParser();
    const extName = path.extname(fileFormat.originalname).toString();
    return parser.format(extName, fileFormat.buffer);
}

