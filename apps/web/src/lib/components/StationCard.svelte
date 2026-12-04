<script lang="ts">
  let { station, metric } = $props();
</script>

<div class="card">
  <h2>{station.rank}</h2>
  <h2>{station.name}</h2>
  <p>
    {#if station.isOnline}Online{:else}Offline{/if}
  </p>
  {#if metric === "star"}
    <p>{station.stat.star}</p>
  {:else if metric === "maxHotStreak"}
    <p>{station.stat.maxHotStreak}</p>
  {:else if metric === "maxColdStreak"}
    <p>{station.stat.maxColdStreak}</p>
  {/if}
</div>
