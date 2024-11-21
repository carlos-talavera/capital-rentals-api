import { Global, Module } from '@nestjs/common';

import { DEVELOPMENT } from '../models/environment.enum';
import { ConfigService } from './config.service';

@Global()
@Module({
  providers: [
    {
      provide: ConfigService,
      useFactory: async () => {
        return new ConfigService(`.env.${process.env.NODE_ENV || DEVELOPMENT}`);
      },
    },
  ],
  exports: [ConfigService],
})
export class ConfigModule {
  constructor() {}
}
