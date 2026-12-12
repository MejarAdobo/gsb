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
