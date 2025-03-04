import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { FileUpload } from 'graphql-upload-ts';

async function getFileSize(file: FileUpload): Promise<number> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const stream = file.createReadStream();
    stream.on('data', (chunk: Buffer) => {
      size += chunk.length;
    });
    stream.on('end', () => resolve(size));
    stream.on('error', (err) => reject(err));
  });
}

@ValidatorConstraint({ async: true })
class IsFileConstraint implements ValidatorConstraintInterface {
  async validate(file: FileUpload, args: any): Promise<boolean> {
    const resolvedFile = await file;

    if (!resolvedFile) return true;

    const [validExtensions, maxSizeInMb] = args.constraints;
    const validExtensionsRegex = new RegExp(
      `\/(${validExtensions.join('|')})$`,
    );

    if (
      !resolvedFile.mimetype ||
      !validExtensionsRegex.test(resolvedFile.mimetype)
    ) {
      return false;
    }

    try {
      const size = await getFileSize(resolvedFile);
      if (size > maxSizeInMb * 1024 * 1024) {
        return false;
      }
    } catch (e) {
      console.error(e);
      return false;
    }

    return true;
  }

  defaultMessage() {
    return 'Invalid file provided';
  }
}

export function IsFile(
  validExtensions: string[],
  maxSizeInMb: number,
  validationOptions?: ValidationOptions,
) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [validExtensions, maxSizeInMb],
      validator: IsFileConstraint,
    });
  };
}
