import { GqlModuleOptions } from '@nestjs/graphql';

export class ConfigService {
  public get graphql(): GqlModuleOptions {
    return {
      autoSchemaFile: true,
    };
  }
}
