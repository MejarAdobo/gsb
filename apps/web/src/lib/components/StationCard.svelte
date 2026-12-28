<script lang="ts">
  let { station, metric } = $props();
  import Flame from "@lucide/svelte/icons/flame";
  import Snowflake from "@lucide/svelte/icons/snowflake";
  import Star from "@lucide/svelte/icons/star";
  import ChevronUp from "@lucide/svelte/icons/chevron-up";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
</script>

<div class="station" data-rank={station.rank} data-metric={metric}>
  <div>
    <div class="rank">
      {#if station.status === "up"}
        <ChevronUp role="img" aria-label="Moved up" />
      {:else if station.status === "down"}
        <ChevronDown role="img" aria-label="Moved down" />
      {/if}
      <h2>{station.rank}</h2>
    </div>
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
