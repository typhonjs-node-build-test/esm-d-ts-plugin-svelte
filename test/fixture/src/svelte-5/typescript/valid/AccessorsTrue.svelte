<svelte:options runes={true}/>
<script lang="ts">
   /**
    * A test for bindable properties and explicit exported accessors in runes mode.
    *
    * @componentDocumentation
    */

   import type { Snippet }   from 'svelte';
   import type { TypeAlias } from './types.ts';

   let { thing = $bindable(), typeAlias = $bindable(), children }: {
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
   } = $props();

   /**
    * A bar test
    */
   export function foo(bar: boolean) {}

   /** Gets the current value of `thing`. */
   export function getThing(): string | undefined { return thing; }

   /** Sets the current value of `thing`. */
   export function setThing(value: string | undefined): void { thing = value; }

   /** Gets the current value of `typeAlias`. */
   export function getTypeAlias(): TypeAlias | undefined { return typeAlias; }

   /** Sets the current value of `typeAlias`. */
   export function setTypeAlias(value: TypeAlias | undefined): void { typeAlias = value; }
</script>
{#if children}
   {@render children()}
{:else}
   {thing}
{/if}
