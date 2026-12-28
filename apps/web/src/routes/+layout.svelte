<script lang="ts">
  import favicon from "#lib/assets/favicon.svg";
  import BackToTop from "#lib/components/BackToTop.svelte";
  import NavBar from "#lib/components/NavBar.svelte";
  import "./layout.css";

  let { children } = $props();
</script>

<NavBar />

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<BackToTop />
