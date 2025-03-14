export const AVATAR_KEY_PREFIX =
  process.env.NODE_ENV === 'production' // TODO: change this when real file storage is implemented (different buckets will be used)
    ? 'avatars-production'
    : 'avatars-development';
export const PROPERTY_MEDIA_KEY_PREFIX =
  process.env.NODE_ENV === 'production'
    ? 'properties-production'
    : 'properties-development';
