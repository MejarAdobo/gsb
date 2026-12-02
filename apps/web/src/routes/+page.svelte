<script lang="ts">
  import Leaderboard from "#lib/components/Leaderboard.svelte";

  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Home</title>
</svelte:head>

<main>
  <Leaderboard title="Leaderboard" stations={data.stations} />
</main>
