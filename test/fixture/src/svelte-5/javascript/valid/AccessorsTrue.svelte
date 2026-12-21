<svelte:options runes={true}/>
<script>
   /**
    * A test for bindable properties and explicit exported accessors in runes mode.
    *
    * @componentDocumentation
    */

   /** @import { Snippet } from 'svelte' */
   /** @import { AccessorsTrueProps, TypeAlias } from './types' */

   /** @type {AccessorsTrueProps} */
   let { thing = $bindable(), typeAlias = $bindable(), children } = $props();

   /**
    * A bar test
    *
    * @param {boolean} bar
    * @returns {void}
    */
   export function foo(bar) {}

   /**
    * Gets the current value of `thing`.
    *
    * @returns {string | undefined}
    */
   export function getThing() { return thing; }

   /**
    * Sets the current value of `thing`.
    *
    * @param {string | undefined} value
    * @returns {void}
    */
   export function setThing(value) { thing = value; }

   /**
    * Gets the current value of `typeAlias`.
    *
    * @returns {TypeAlias | undefined}
    */
   export function getTypeAlias() { return typeAlias; }

   /**
    * Sets the current value of `typeAlias`.
    *
    * @param {TypeAlias | undefined} value
    * @returns {void}
    */
   export function setTypeAlias(value) { typeAlias = value; }
</script>
{#if children}
   {@render children()}
{:else}
   {thing}
{/if}
