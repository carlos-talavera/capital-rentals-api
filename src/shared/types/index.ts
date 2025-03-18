export * from './prisma.type';
export * from './queries';
export * from './session.type';

export type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
