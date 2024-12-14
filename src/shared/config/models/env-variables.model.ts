import type Environment from '@/shared/config/models/environment.enum';
import {
  DEVELOPMENT,
  LOCAL,
  PRODUCTION,
  STAGING,
} from '@/shared/config/models/environment.enum';
import * as Joi from '@hapi/joi';

interface EnvVariables {
  NODE_ENV: Environment;
  PORT: number;
  API_AUTH_ENABLED: boolean;
  DATABASE_HOST: string;
  DATABASE_NAME: string;
  DATABASE_USERNAME: string;
  DATABASE_PASSWORD: string;
  DATABASE_PORT: string;
}

const ENV_VARIABLES_SCHEMA = Joi.object<EnvVariables>({
  NODE_ENV: Joi.string()
    .valid(LOCAL, DEVELOPMENT, STAGING, PRODUCTION)
    .default(LOCAL),
  PORT: Joi.number().default(5000),
  API_AUTH_ENABLED: Joi.boolean().default(true),
  DATABASE_HOST: Joi.string().required(),
  DATABASE_NAME: Joi.string().required(),
  DATABASE_USERNAME: Joi.string().required(),
  DATABASE_PASSWORD: Joi.string().required(),
  DATABASE_PORT: Joi.string().required(),
});

export { EnvVariables };
export default ENV_VARIABLES_SCHEMA;
