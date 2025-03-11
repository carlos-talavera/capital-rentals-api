import type { FileUpload } from 'graphql-upload-ts';

interface Upload {
  keyPrefix: string;
  keepOriginalName?: boolean;
}

export interface UploadOne extends Upload {
  file: FileUpload;
}

export interface UploadMany extends Upload {
  files: FileUpload[];
}
