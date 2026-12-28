<script lang="ts">
  import { afterNavigate } from "$app/navigation";
  import HamburgerNav from "./HamburgerNav.svelte";

  let open = $state(false);

  // Close the menu after a link is pressed
  afterNavigate(() => {
    open = false;
  });
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === "Escape") open = false;
  }}
/>

<header class="nav">
  <a href="/">Goldstarboard</a>
  <!-- For screens such as phone -->
  <HamburgerNav bind:open />
  <!-- Always shown on wider screens, on phones they are a page that slides in -->
  <nav id="nav-links" class={{ open }}>
    <a href="/">Leaderboards</a>
    <a href="/stations">Stations</a>
    <a href="/award">Awards</a>
  </nav>
</header>
