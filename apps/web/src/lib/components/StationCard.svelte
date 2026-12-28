<script lang="ts">
  import Flame from "@lucide/svelte/icons/flame";
  import Snowflake from "@lucide/svelte/icons/snowflake";
  import Star from "@lucide/svelte/icons/star";
  import ChevronUp from "@lucide/svelte/icons/chevron-up";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";

  import type { Kind, LeaderboardStation, Metric } from "#lib/leaderboards.ts";

  type Props = { station: LeaderboardStation; metric: Metric; kind: Kind };

  let { station, metric, kind }: Props = $props();
</script>

<div class="station" data-rank={station.rank} data-kind={kind}>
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
  {#if kind === "star"}
    <div class="star-amount">
      <p>{station.stat[metric]}</p>
      <Star />
    </div>
  {:else if kind === "hot"}
    <div class="streak-status">
      {#if station.starStatus}
        <Flame />
      {/if}
      <p>{station.stat[metric]} <span>Days</span></p>
    </div>
  {:else}
    <div class="streak-status">
      {#if !station.starStatus}
        <Snowflake />
      {/if}
      <p>{station.stat[metric]} <span>Days</span></p>
    </div>
  {/if}
</div>
