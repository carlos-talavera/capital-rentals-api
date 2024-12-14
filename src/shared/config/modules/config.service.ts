import type { EnvVariables } from '@/shared/config/models/env-variables.model';
import ENV_VARIABLES_SCHEMA from '@/shared/config/models/env-variables.model';
import { InternalServerErrorException } from '@nestjs/common';
import type { GqlModuleOptions } from '@nestjs/graphql';
import * as dotenv from 'dotenv';
import * as fs from 'fs';

export class ConfigService {
  private readonly envVariables: EnvVariables;

  constructor(filePath: string) {
    const config = dotenv.parse(fs.readFileSync(filePath));
    this.envVariables = this.validateInput(config);

    this.get = this.get.bind(this);
  }

  public get(key: keyof EnvVariables): string | number | boolean {
    return this.envVariables[key];
  }

  public get graphql(): GqlModuleOptions {
    return {
      autoSchemaFile: true,
    };
  }

  private validateInput(envVariables: any): EnvVariables {
    const { error, value } = ENV_VARIABLES_SCHEMA.validate(envVariables);

    if (error) {
      throw new InternalServerErrorException(
        `Config validation error: ${error.message}`,
      );
    }

    return value;
  }
}
