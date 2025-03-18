import { AgentService } from '@/api/agents/agent.service';
import { AgentCreateInput } from '@/api/agents/dto';
import { UserQuery } from '@/api/users/user.query';
import { AuthGuard } from '@/shared/auth/auth.guard';
import { LoginDto } from '@/shared/auth/dto';
import { EmailAlreadyExistsException } from '@/shared/auth/exceptions';
import { Session } from '@/shared/decorators';
import { ConfigService, PrismaService } from '@/shared/modules';
import { SessionWithMetadata, UnwrapPromise } from '@/shared/types';
import {
  Body,
  Controller,
  HttpStatus,
  InternalServerErrorException,
  Post,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { signIn, signUp } from 'supertokens-node/recipe/emailpassword';
import { updateUserMetadata } from 'supertokens-node/recipe/usermetadata';
import { JSONValue } from 'supertokens-node/types';

@Controller()
export class AuthController {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
    private readonly agentService: AgentService,
  ) {}

  @Post('/login')
  public async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    const response = await fetch(
      `${this.configService.get('BACKEND_DOMAIN')}/auth/signin`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formFields: [
            { id: 'email', value: loginDto.email },
            { id: 'password', value: loginDto.password },
          ],
        }),
        credentials: 'include',
      },
    );

    const setCookieHeaders = response.headers.getSetCookie();

    if (setCookieHeaders) {
      setCookieHeaders.forEach((cookie) => {
        res.append('Set-Cookie', cookie);
      });
    }

    const superTokensData = (await response.json()) as UnwrapPromise<
      ReturnType<typeof signIn>
    >;

    switch (superTokensData.status) {
      case 'OK':
        await this.prismaService.$transaction(async (prisma) => {
          const query = new UserQuery(
            ['uuid'],
            { email: loginDto.email },
            null,
          );

          query.selectEntity(['uuid', 'type']);

          const user = await prisma.user.findFirst(query.build());

          await updateUserMetadata(superTokensData.user.id, {
            uuid: user.uuid,
            entity: user.entity as any as JSONValue,
          });
        });

        res.status(HttpStatus.OK).json(superTokensData);
        break;
      case 'WRONG_CREDENTIALS_ERROR':
        throw new UnauthorizedException('Invalid credentials');
      default:
        throw new InternalServerErrorException('Something went wrong');
    }
  }

  // * Provisional endpoint for creating users in the auth system that already exist in the database
  // TODO: remove it once all the users are synced
  @Post('/create-auth-user')
  public async createAuthUser(
    @Body() createAuthUserDto: { email: string; password: string },
    @Res() res: Response,
  ) {
    const response = await fetch(
      `${this.configService.get('BACKEND_DOMAIN')}/auth/signup`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formFields: [
            { id: 'email', value: createAuthUserDto.email },
            { id: 'password', value: createAuthUserDto.password },
          ],
        }),
      },
    );

    const superTokensData = (await response.json()) as UnwrapPromise<
      ReturnType<typeof signUp>
    >;

    switch (superTokensData.status) {
      case 'OK':
        await this.prismaService.$transaction(async (prisma) => {
          await prisma.user.update({
            where: {
              email: createAuthUserDto.email,
            },
            data: {
              emailPasswordId: superTokensData.user.id,
            },
          });
        });

        res.status(HttpStatus.CREATED).send(superTokensData);
      case 'EMAIL_ALREADY_EXISTS_ERROR':
        throw new EmailAlreadyExistsException();
      default:
        throw new InternalServerErrorException('Something went wrong');
    }
  }

  @Post('/register')
  public async register(
    @Body() agentCreateInput: AgentCreateInput,
    @Res() res: Response,
  ) {
    // TODO: Check how to implement for agencies
    const user = await this.agentService.create(agentCreateInput, {
      select: {
        uuid: true,
        entity: {
          select: {
            uuid: true,
            type: true,
          },
        },
      },
    });

    const response = await fetch(
      `${this.configService.get('BACKEND_DOMAIN')}/auth/signup`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formFields: [
            { id: 'email', value: agentCreateInput.email },
            { id: 'password', value: agentCreateInput.password },
          ],
        }),
        credentials: 'include',
      },
    );

    const setCookieHeaders = response.headers.getSetCookie();

    if (setCookieHeaders) {
      setCookieHeaders.forEach((cookie) => {
        res.append('Set-Cookie', cookie);
      });
    }

    const superTokensData = (await response.json()) as UnwrapPromise<
      ReturnType<typeof signUp>
    >;

    switch (superTokensData.status) {
      case 'OK':
        await this.prismaService.$transaction(async (prisma) => {
          await prisma.user.update({
            where: {
              email: agentCreateInput.email,
            },
            data: {
              emailPasswordId: superTokensData.user.id,
            },
          });

          await updateUserMetadata(superTokensData.user.id, {
            uuid: user.uuid,
            entity: user.entity as any as JSONValue,
          });
        });

        res.status(HttpStatus.CREATED).json(superTokensData);
        break;
      case 'EMAIL_ALREADY_EXISTS_ERROR':
        throw new EmailAlreadyExistsException();
      default:
        throw new InternalServerErrorException('Something went wrong');
    }
  }

  @UseGuards(AuthGuard)
  @Post('/logout')
  public async logout(
    @Session() session: SessionWithMetadata,
    @Res() res: Response,
  ) {
    await session.revokeSession();

    res.status(HttpStatus.OK).json({ message: 'Logged out successfully' });
  }
}
