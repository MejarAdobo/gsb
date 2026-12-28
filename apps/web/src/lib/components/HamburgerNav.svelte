<script lang="ts">
  import Menu from "@lucide/svelte/icons/menu";
  import X from "@lucide/svelte/icons/x";

  let { open = $bindable(false) }: { open?: boolean } = $props();
</script>

<!-- Both icons are always here, layout.css fades between them using aria-expanded -->
<button
  class="hamburger"
  type="button"
  aria-label="Menu"
  aria-expanded={open}
  aria-controls="nav-links"
  onclick={() => (open = !open)}
>
  <Menu />
  <X />
</button>
