<script lang="ts">
  import SearchX from "@lucide/svelte/icons/search-x";
  import StationCard from "./StationCard.svelte";
  let { title, metric, stations } = $props();
</script>

<div class="leaderboard-card">
  <h2 class="leaderboard-title" data-metric={metric}>{title}</h2>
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
