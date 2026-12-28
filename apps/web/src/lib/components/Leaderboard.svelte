<script lang="ts">
  import Flame from "@lucide/svelte/icons/flame";
  import SearchX from "@lucide/svelte/icons/search-x";
  import Snowflake from "@lucide/svelte/icons/snowflake";
  import Star from "@lucide/svelte/icons/star";
  import StationCard from "./StationCard.svelte";

  import type { Kind, LeaderboardStation, Metric } from "#lib/leaderboards.ts";

  type Props = {
    title: string;
    metric: Metric;
    kind: Kind;
    stations: LeaderboardStation[];
  };

  let { title, metric, kind, stations }: Props = $props();

  const icons = { star: Star, hot: Flame, cold: Snowflake };
  const Icon = $derived(icons[kind]);
</script>

<div class="leaderboard-card">
  <div class="leaderboard-title" data-kind={kind}>
    <Icon />
    <h2>{title}</h2>
  </div>
  {#if stations.length === 0}
    <div class="leaderboard-error">
      <SearchX />
      <h2>No Station Found</h2>
      <p>Something went wrong. Please try again later.</p>
    </div>
  {:else}
    {#each stations as station}
      <StationCard {station} {metric} {kind} />
    {/each}
  {/if}
</div>
