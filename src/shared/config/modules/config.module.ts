import { DEVELOPMENT } from '@/shared/config/models/environment.enum';
import { ConfigService } from '@/shared/config/modules/config.service';
import { Global, Module } from '@nestjs/common';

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
