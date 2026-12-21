import * as svelte from 'svelte';

/**
 * A test interface.
 */
declare interface ITest {
  /** Implementing component must have `foo` getter. */
  get foo(): () => void;
}
/**
 * A 2nd test interface.
 */
declare interface ITest2 {
  /** Implementing component must have `bar` getter. */
  get bar(): () => void;
}
/**
 * A test type alias.
 */
type TypeAlias = {
  /**
   * Some bar parameter.
   */
  bar?: boolean;
};

interface $$__sveltets_2_IsomorphicComponent$2<
  Props extends Record<string, any> = any,
  Events extends Record<string, any> = any,
  Slots extends Record<string, any> = any,
  Exports = {},
  Bindings = string,
> {
  new (options: svelte.ComponentConstructorOptions<Props>): svelte.SvelteComponent<Props, Events, Slots> & {
    $$bindings?: Bindings;
  } & Exports;
  (
    internal: unknown,
    props: Props & {
      $$events?: Events;
      $$slots?: Slots;
    },
  ): Exports & {
    $set?: any;
    $on?: any;
  };
  z_$$bindings?: Bindings;
}
type $$__sveltets_2_PropsWithChildren<Props, Slots> = Props &
  (Slots extends {
    default: any;
  }
    ? Props extends Record<string, never>
      ? any
      : {
          children?: any;
        }
    : {});
declare const AccessorsTrue: $$__sveltets_2_IsomorphicComponent$2<
  $$__sveltets_2_PropsWithChildren<
    {
      /**
       * Some info
       */ thing?: string | undefined;
      /**
       * Test for accessors.
       */ typeAlias?: TypeAlias | undefined;
      foo?: (bar: boolean) => void;
    },
    {
      default: {};
    }
  >,
  {
    [evt: string]: CustomEvent<any>;
  },
  {
    default: {};
  },
  {
    /**
     * Some info
     */ thing: string | undefined;
    /**
     * Test for accessors.
     */ typeAlias: TypeAlias | undefined;
    foo: (bar: boolean) => void;
  },
  string
>;
type AccessorsTrue = InstanceType<typeof AccessorsTrue>;

interface $$__sveltets_2_IsomorphicComponent$1<
  Props extends Record<string, any> = any,
  Events extends Record<string, any> = any,
  Slots extends Record<string, any> = any,
  Exports = {},
  Bindings = string,
> {
  new (options: svelte.ComponentConstructorOptions<Props>): svelte.SvelteComponent<Props, Events, Slots> & {
    $$bindings?: Bindings;
  } & Exports;
  (
    internal: unknown,
    props: {
      $$events?: Events;
      $$slots?: Slots;
    },
  ): Exports & {
    $set?: any;
    $on?: any;
  };
  z_$$bindings?: Bindings;
}
declare const NoScript: $$__sveltets_2_IsomorphicComponent$1<
  {
    [x: string]: never;
  },
  {
    [evt: string]: CustomEvent<any>;
  },
  {},
  {},
  string
>;
type NoScript = InstanceType<typeof NoScript>;

interface $$__sveltets_2_IsomorphicComponent<
  Props extends Record<string, any> = any,
  Events extends Record<string, any> = any,
  Slots extends Record<string, any> = any,
  Exports = {},
  Bindings = string,
> {
  new (options: svelte.ComponentConstructorOptions<Props>): svelte.SvelteComponent<Props, Events, Slots> & {
    $$bindings?: Bindings;
  } & Exports;
  (
    internal: unknown,
    props: Props & {
      $$events?: Events;
      $$slots?: Slots;
    },
  ): Exports & {
    $set?: any;
    $on?: any;
  };
  z_$$bindings?: Bindings;
}
declare const TJSTest: $$__sveltets_2_IsomorphicComponent<
  {
    /**
     * Some info that has data over several
     * lines.
     *
     * Because
     */ thing?: string | undefined;
    /**
     * Test for import types.
     */ importType?: TypeAlias | undefined;
    foo?: () => void;
    bar?: () => void;
  },
  {
    'test:foo:bar': CustomEvent<TypeAlias>;
    keydown: KeyboardEvent;
  } & {
    [evt: string]: CustomEvent<any>;
  },
  {},
  {
    foo: () => void;
    bar: () => void;
  },
  string
>;
type TJSTest = InstanceType<typeof TJSTest>;

export { AccessorsTrue, NoScript, TJSTest };
export type { ITest, ITest2, TypeAlias };
