<script lang="ts">
  let { station, metric } = $props();
  import Flame from "@lucide/svelte/icons/flame";
  import Snowflake from "@lucide/svelte/icons/snowflake";
  import Star from "@lucide/svelte/icons/star";
</script>

<div class="station" data-rank={station.rank} data-metric={metric}>
  <div>
    <h2>{station.rank}</h2>
    <a href="/stations/station/{station.id}">{station.name}</a>
  </div>
  {#if metric === "star"}
    <div class="star-amount">
      <p>{station.stat.totalStars}</p>
      <Star />
    </div>
  {:else if metric === "maxHotStreak"}
    <div class="streak-status">
      {#if station.starStatus}
        <Flame />
      {/if}
      <p>{station.stat.allTimeHotStreak} <span>Days</span></p>
    </div>
  {:else if metric === "maxColdStreak"}
    <div class="streak-status">
      {#if !station.starStatus}
        <Snowflake />
      {/if}
      <p>{station.stat.allTimeColdStreak} <span>Days</span></p>
    </div>
  {/if}
</div>
