import {
  applyDecorators,
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
  UsePipes,
} from '@nestjs/common';

export function IsFile(validExtensions: string[], maxSizeInMb: number) {
  const validExtensionsRegex = new RegExp(`\/(${validExtensions.join('|')})$`);

  return applyDecorators(
    UsePipes(
      new ParseFilePipe({
        validators: [
          new FileTypeValidator({ fileType: validExtensionsRegex }),
          new MaxFileSizeValidator({ maxSize: maxSizeInMb * 1024 * 1024 }),
        ],
      }),
    ),
  );
}
