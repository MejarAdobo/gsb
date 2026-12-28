<script lang="ts">
  import ArrowUp from "@lucide/svelte/icons/arrow-up";
  import { prefersReducedMotion } from "svelte/motion";
  import { scrollY } from "svelte/reactivity/window";

  // Only show it after scrolling down a bit
  const visible = $derived((scrollY.current ?? 0) > 300);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.current ? "instant" : "smooth",
    });
  };
</script>

<button
  class={["back-to-top", { visible }]}
  type="button"
  aria-label="Back to top"
  onclick={scrollToTop}
>
  <ArrowUp />
</button>
