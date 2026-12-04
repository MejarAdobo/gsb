<script lang="ts">
  import StationCard from "./StationCard.svelte";

  let { title, metric, stations } = $props();
</script>

<div class="leaderboard">
  <h2>{title}</h2>

  <!-- Make this a separate component later -->
  {#each stations as station}
    <StationCard {station} {metric} />
  {/each}
</div>
