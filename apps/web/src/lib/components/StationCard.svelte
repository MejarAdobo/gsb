<script lang="ts">
  let { station } = $props();
</script>

<div class="card">
  <span>
    <span class="station-title-row">
      <h2>{station.name}</h2>
      <span
        class="status-pill"
        class:is-online={station.status}
        class:is-offline={!station.status}
      >
        <span class="status-dot" aria-hidden="true"></span>
        <span>{station.status ? "Online" : "Offline"}</span>
      </span>
    </span>
    <!-- Todo: A badge that display the last date that it got a star -->
    <span
      >{#if station.stat.lastStarDate !== null && station.stat.coldStreak >= 0}{station
          .stat.lastStarDate}{:else}hey{/if}</span
    >
  </span>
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
  <div></div>

  <pre>{JSON.stringify(station, null, 2)}</pre>
</div>

<style>
  .card {
    background-color: #ffffff;
    color: #1d1d1f;
    border: 1px solid #d2d2d7;
    border-radius: 0;
    margin: 16px;
    padding: 20px;
    font-family:
      -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
      "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .station-title-row {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .card h2 {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #1d1d1f;
  }

  .status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 8px;
    border: 1px solid #e5e5ea;
    border-radius: 0;
    background-color: #f5f5f7;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    line-height: 1;
    white-space: nowrap;
  }

  .status-pill.is-online {
    color: #1e7e34;
    background-color: #f2fbf4;
    border-color: #ccebd3;
  }

  .status-pill.is-offline {
    color: #c92a2a;
    background-color: #fff5f5;
    border-color: #ffd6d6;
  }

  .status-dot {
    position: relative;
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    flex-shrink: 0;
  }

  .is-online .status-dot {
    background-color: #28a745;
    box-shadow: 0 0 0 2px rgba(40, 167, 69, 0.2);
  }

  .is-online .status-dot::after {
    content: "";
    position: absolute;
    inset: -2px;
    border-radius: 9999px;
    border: 1.5px solid rgba(40, 167, 69, 0.65);
    animation: apple-status-pulse 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }

  .is-offline .status-dot {
    background-color: #ff3b30;
    box-shadow: 0 0 0 2px rgba(255, 59, 48, 0.16);
  }

  @keyframes apple-status-pulse {
    0% {
      transform: scale(1);
      opacity: 0.85;
    }
    70% {
      transform: scale(2.1);
      opacity: 0;
    }
    100% {
      transform: scale(2.1);
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .is-online .status-dot::after {
      animation: none;
      opacity: 0;
    }
  }

  .card h3 {
    margin: 0 0 4px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #6e6e73;
  }

  .card p {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
    color: #1d1d1f;
    font-variant-numeric: tabular-nums;
  }

  .card > span:first-of-type {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding-bottom: 14px;
  }

  .card > span:first-of-type > span:last-child {
    background-color: #f5f5f7;
    color: #1d1d1f;
    border: 1px solid #e5e5ea;
    border-radius: 0;
    padding: 4px 8px;
    font-size: 12px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .card > div:first-of-type {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1px;
    margin-top: 16px;
    background-color: #e5e5ea;
    border: 1px solid #e5e5ea;
  }

  .card > div:first-of-type > div {
    background-color: #ffffff;
    padding: 12px 14px;
  }

  .card pre {
    margin: 16px 0 0;
    padding: 12px;
    background-color: #f5f5f7;
    border: 1px solid #e5e5ea;
    border-radius: 0;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 12px;
    line-height: 1.45;
    color: #1d1d1f;
    overflow-x: auto;
  }
</style>
