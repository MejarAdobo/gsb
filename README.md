# Goldstarboard

This is my third redo and hopefully my last. This is Goldstarboard, a leaderboard app for my intstructor's personal weather station.

This used to be an Expo App with Django Backend but turn into a monorepo with three apps: cron, api and web.

I did a redo because I encounter some deployment issue with Django Backend on my Uni Server and also that I can only deploy the Expo app in Android since I have not Apple Products to deploy it in IOS and unfortunately some of the targeted users (my instructors) have Iphones, so I decided to just redo the project to a web app so you only need a browser and also I just want to try using Turbo Repo, Hono, and improve myself at Svelte and TypeScript.

## How Ranking Works

My Instructors' weather station are connected to weather underground website to provide them their own data. There is a feature in the weather underground website that provided a weather station a gold star when it provides accurate data (I do not know what qualify as good data but I only need to know if it got a gold star). At the moment I have three leaderboards: Most Stars which rank based on total stars, Longest Hot Streak which rank based on how many days a station got a star in a row, and Longest Cold Streak same thing with Hot Streak but for days with no star.

## URLs

[Website](https://gsb.momoy.ca)

[API Documentation](https://api.momoy.ca)
