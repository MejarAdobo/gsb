<script lang="ts">
  import StationCard from "./StationCard.svelte";

  let { title, metric, stations } = $props();
</script>

<div class="leaderboard-card">
  <h2 class="leaderboard-title" data-metric={metric}>{title}</h2>
  {#each stations as station}
    <StationCard {station} {metric} />
  {/each}
</div>
