import { createEsmHooks } from 'ts-node';

const hooks = createEsmHooks({
  compilerOptions: {
    module: "es2022"
  }
});

export const resolve = hooks.resolve;
export const load = hooks.load;
