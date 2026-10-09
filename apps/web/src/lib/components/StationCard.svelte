<script lang="ts">
  let { station } = $props();
</script>

<div class="card">
  <span>
    <h2>{station.name}</h2>
    <!-- Todo: A badge that display the last date that it got a star -->
    <span
      >{#if station.stat.lastStarDate !== null && station.stat.coldStreak >=0}{station.stat.lastStarDate}{:else}hey{/if}</span
    >
  </span>
  <!-- Todo: Make a section for a circle that is green when status is true and red if not -->
  <span
    >{#if station.status}:){:else}:({/if}</span
  >
  <!-- Todo: This section display the star, current hot streak and current cold streak -->
  <!-- Have the div that contain the title and the data be a seperate component -->
  <div>
      <div>
          <h3>Star</h3>
          <p>{station.stat.star}</p>
      </div>
      <div>
          <h3>Hot Streak</h3>
          <p>{station.stat.hotStreak}</p>
      </div>
      <div>
          <h3>Cold Streak</h3>
          <p>{station.stat.coldStreak}</p>
      </div>
  </div>

  <!-- Future Feature: Display the PWS data in this section -->
  <div>

  </div>

  <pre>{JSON.stringify(station, null, 2)}</pre>
</div>

<style>
  .card {
    background-color: blue;
    border-radius: 1em;
    margin: 1em;
    padding: 0.5em 1em;
    color: white;
  }
</style>
