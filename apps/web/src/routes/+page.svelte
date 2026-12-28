<script lang="ts">
  import { refreshAll } from "$app/navigation";
  import Leaderboard from "#lib/components/Leaderboard.svelte";

  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();

  // Get the latest data when the user comes back to an old tab
  const refreshWhenVisible = () => {
    if (document.visibilityState === "visible") refreshAll();
  };
</script>

<svelte:document onvisibilitychange={refreshWhenVisible} />

<svelte:head>
  <title>Home</title>
</svelte:head>

<main class="page">
  <h1 class="visually-hidden">Leaderboard</h1>
  <div class="leaderboard">
    {#each data.leaderboards as leaderboard}
      <Leaderboard {...leaderboard} />
    {/each}
  </div>
</main>

<!-- What I want to add: -->
<!-- Add a ranking change so that user know id they have overtaken someone or lost their spot, might have to add a ranking table in the db -->
<!-- Add the last update so people know when their ranking was last updated -->
<!-- Add skeleton loading -->
<!-- Done: Add a Heat or Cold icon to station that still have a streak -->
<!-- A link to the station name to their station page -->
