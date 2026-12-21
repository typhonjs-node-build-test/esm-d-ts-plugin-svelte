import * as svelte from 'svelte';
import { Snippet } from 'svelte';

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

type $$ComponentProps = {
  /**
   * Some info
   */
  thing?: string | undefined;
  /**
   * Test for accessors.
   */
  typeAlias?: TypeAlias | undefined;
  /** Default content snippet. */
  children?: Snippet;
};
declare const AccessorsTrue: svelte.Component<
  $$ComponentProps,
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

interface Props {
  /**
   * Some info that has data over several
   * lines.
   *
   * Because
   */
  thing?: string | undefined;
  /**
   * Test for import types.
   */
  importType?: TypeAlias | undefined;
  /** Callback replacing the forwarded keydown event. */
  onkeydown?: (event: KeyboardEvent) => void;
  /** Callback replacing the `test:foo:bar` component event. */
  onTestFooBar?: (detail: TypeAlias) => void;
}
declare const TJSTest: svelte.Component<
  Props,
  {
    foo: () => void;
    bar: () => void;
  },
  'importType' | 'thing'
>;
type TJSTest = ReturnType<typeof TJSTest>;

export { AccessorsTrue, NoScript, TJSTest };
export type { ITest, ITest2, TypeAlias };
