<script lang="ts">
  let { stationArr, title } = $props();
</script>

<div class="leaderboard">
  <h2>{title}</h2>

  <!-- Make this a separate component later -->
  {#each stationArr as station}
    <div class="station-card">
      <h3>{station.name}</h3>
    </div>
  {/each}
</div>

<style>
</style>
