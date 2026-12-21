<svelte:options runes={true}/>
<script lang="ts">
   /**
    * A test header that is long and has
    * several lines with a bunch of extra data.
    *
    * @implements {(import('../types').ITest)} Some test interface
    * @implements {(import('../types').ITest2)} Some test interface
    *
    * @param onTestFooBar - Yo This is multi-line
    * and stuff
    *
    * and some more text
    * @hidden
    * @componentDocumentation
    */

   import type { TypeAlias } from '../types.ts';

   interface Props
   {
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

   let { thing = $bindable(), importType = $bindable(), onkeydown, onTestFooBar }: Props = $props();

   /**
    * Something foo
    */
   export function foo() {}

   export function bar() {}

   let divEl = $state<HTMLDivElement>();

   function test()
   {
      divEl?.dispatchEvent(new CustomEvent('test:thing', { bubbles: true, cancelable: true }));

      onTestFooBar?.({ bar: true });
   }
</script>

<div bind:this={divEl}
     {onkeydown}
>
   {thing}
</div>
