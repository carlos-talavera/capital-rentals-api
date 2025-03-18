import { Errors } from '@/shared/constants';
import { HttpException, HttpStatus } from '@nestjs/common';

export class EmailAlreadyExistsException extends HttpException {
  constructor() {
    super(
      {
        statusCode: HttpStatus.CONFLICT,
        error: 'Bad Request',
        message: Errors.AUTH_EMAIL_ALREADY_EXISTS.message,
        code: Errors.AUTH_EMAIL_ALREADY_EXISTS.code,
      },
      HttpStatus.CONFLICT,
    );
  }
}
