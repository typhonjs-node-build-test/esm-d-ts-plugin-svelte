import * as svelte from 'svelte';
import { Snippet } from 'svelte';

declare const AccessorsTrue: svelte.Component<
  {
    thing?: any;
    typeAlias?: any;
    children: any;
  },
  {
    foo: (bar: boolean) => void;
    getThing: () => string | undefined;
    setThing: (value: string | undefined) => void;
    getTypeAlias: () => TypeAlias | undefined;
    setTypeAlias: (value: TypeAlias | undefined) => void;
  },
  'thing' | 'typeAlias'
>;
type AccessorsTrue = ReturnType<typeof AccessorsTrue>;

declare const NoScript: svelte.Component<Record<string, never>, {}, ''>;
type NoScript = ReturnType<typeof NoScript>;

declare const TJSTest: svelte.Component<
  {
    thing?: any;
    importType?: any;
    onkeydown: any;
    onTestFooBar: any;
  },
  {
    foo: () => void;
    bar: () => void;
  },
  'importType' | 'thing'
>;
type TJSTest = ReturnType<typeof TJSTest>;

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
type TypeAlias$1 = {
  /**
   * Some bar parameter.
   */
  bar?: boolean;
};
/**
 * AccessorsTrue props
 */
type AccessorsTrueProps = {
  thing?: string;
  typeAlias?: TypeAlias$1;
  children?: Snippet;
};
/**
 * TJSTest Props
 */
type TJSTestProps = {
  /**
   * Some info that has data over several lines.
   */
  thing?: string;
  /**
   * Test for import types.
   */
  importType?: TypeAlias$1;
  /**
   * Callback replacing the forwarded keydown event.
   */
  onkeydown?: (event: KeyboardEvent) => void;
  /**
   * Callback replacing the `test:foo:bar` component event.
   */
  onTestFooBar?: (detail: TypeAlias$1) => void;
};

export { AccessorsTrue, NoScript, TJSTest };
export type { AccessorsTrueProps, ITest, ITest2, TJSTestProps, TypeAlias$1 as TypeAlias };
