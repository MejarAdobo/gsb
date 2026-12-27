<script lang="ts">
  import Flame from "@lucide/svelte/icons/flame";
  import SearchX from "@lucide/svelte/icons/search-x";
  import Snowflake from "@lucide/svelte/icons/snowflake";
  import Star from "@lucide/svelte/icons/star";
  import StationCard from "./StationCard.svelte";
  let { title, metric, stations } = $props();

  const Icon = $derived(
    metric === "star" ? Star : metric === "maxHotStreak" ? Flame : Snowflake,
  );
</script>

<div class="leaderboard-card">
  <div class="leaderboard-title" data-metric={metric}>
    <Icon />
    <h2>{title}</h2>
  </div>
  {#if stations.length === 0}
    <div class="leaderboard-error">
      <SearchX data-metric={metric} />
      <h2>No Station Found</h2>
      <p>Something went wrong. Please try again later.</p>
    </div>
  {:else}
    {#each stations as station}
      <StationCard {station} {metric} />
    {/each}
  {/if}
</div>
