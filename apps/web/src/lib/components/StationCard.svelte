<script lang="ts">
  let { station, metric } = $props();
</script>

<div class="station" data-rank={station.rank} data-metric={metric}>
  <div>
    <h2>{station.rank}</h2>
    <h2>{station.name}</h2>
  </div>
  {#if metric === "star"}
    <p>{station.stat.star}</p>
  {:else if metric === "maxHotStreak"}
    <p>{station.stat.maxHotStreak} <span>Days</span></p>
  {:else if metric === "maxColdStreak"}
    <p>{station.stat.maxColdStreak} <span>Days</span></p>
  {/if}
</div>
