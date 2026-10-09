<script lang="ts">
  import Station from "#lib/components/StationCard.svelte";

  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Home</title>
</svelte:head>

<main>
  {#each data.stations as station}
    <div>
      <Station {station} />
    </div>
  {/each}
</main>
