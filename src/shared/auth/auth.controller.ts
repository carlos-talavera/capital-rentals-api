import { AgentService } from '@/api/agents/agent.service';
import { AgentCreateInput } from '@/api/agents/dto';
import { AuthGuard } from '@/shared/auth/auth.guard';
import { EmailAlreadyExistsException } from '@/shared/auth/exceptions';
import { Session } from '@/shared/decorators';
import { ConfigService, PrismaService } from '@/shared/modules';
import { SessionWithMetadata, UnwrapPromise } from '@/shared/types';
import {
  Body,
  Controller,
  Get,
  HttpStatus,
  InternalServerErrorException,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { signUp } from 'supertokens-node/recipe/emailpassword';
import {
  getUserMetadata,
  updateUserMetadata,
} from 'supertokens-node/recipe/usermetadata';
import { JSONValue } from 'supertokens-node/types';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
    private readonly agentService: AgentService,
  ) {}

  @UseGuards(AuthGuard)
  @Get('/user')
  public async getUser(@Session() session: SessionWithMetadata) {
    const userMetadata = await getUserMetadata(session.getUserId());

    return userMetadata.metadata;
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
            firstName: true,
            lastName: true,
            avatar: true,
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
            email: agentCreateInput.email,
            entity: user.entity as any as JSONValue,
          });
        });

        const userMetadata = await getUserMetadata(superTokensData.user.id);

        res.status(HttpStatus.OK).json(userMetadata.metadata);
        break;
      case 'EMAIL_ALREADY_EXISTS_ERROR':
        throw new EmailAlreadyExistsException();
      default:
        throw new InternalServerErrorException('Something went wrong');
    }
  }
}
