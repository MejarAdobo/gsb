<script lang="ts">
  import Leaderboard from "#lib/components/Leaderboard.svelte";

  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Home</title>
</svelte:head>

<main class="page">
  <h1 class="page-title">Leaderboard</h1>
  <div class="leaderboard">
    <Leaderboard title="Most Stars" metric="star" stations={data.starArr} />
    <Leaderboard
      title="Longest Hot Streak"
      metric="maxHotStreak"
      stations={data.maxHotStreakArr}
    />
    <Leaderboard
      title="Longest Cold Streak"
      metric="maxColdStreak"
      stations={data.maxColdStreakArr}
    />
  </div>
</main>

<!-- What I want to add: -->
<!-- Add a ranking change so that user know id they have overtaken someone or lost their spot, might have to add a ranking table in the db -->
<!-- Add the last update so people know when their ranking was last updated -->
<!-- Add skeleton loading -->
<!-- Done: Add a Heat or Cold icon to station that still have a streak -->
<!-- A link to the station name to their station page -->
