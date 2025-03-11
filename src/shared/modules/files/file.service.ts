import { CloudinaryService } from '@/shared/modules';
import { UploadMany, UploadOne } from '@/shared/modules/files/types';
import { Injectable } from '@nestjs/common';
import { extractPublicId } from 'cloudinary-build-url';

@Injectable()
export class FileService {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  public async uploadOne({
    file,
    keyPrefix,
    keepOriginalName = false,
  }: UploadOne): Promise<string> {
    try {
      const resolvedFile = await file;
      const fileName = keepOriginalName
        ? resolvedFile.filename
        : `${Date.now()}`;
      const folder = keyPrefix;

      const uploadResult = await this.cloudinaryService.upload(
        resolvedFile.createReadStream(),
        { folder, public_id: fileName },
      );

      return uploadResult.secure_url;
    } catch (error) {
      console.error('Error uploading file', error);
      throw error;
    }
  }

  public async uploadMany({
    files,
    keyPrefix,
    keepOriginalName = false,
  }: UploadMany): Promise<string[]> {
    const uploadPromises = files.map((file) =>
      this.uploadOne({ file, keyPrefix, keepOriginalName }),
    );
    return Promise.all(uploadPromises);
  }

  public async deleteOne(url: string): Promise<void> {
    try {
      const publicId = extractPublicId(url);
      await this.cloudinaryService.delete(publicId);
    } catch (error) {
      console.error('Error deleting file', error);
      throw error;
    }
  }

  public async deleteMany(url: string[]): Promise<void> {
    const deletePromises = url.map((url) => this.deleteOne(url));
    Promise.all(deletePromises);
  }
}
