# STRADA 67 · Skydive deployment guide

Use this Online release. The older Strada-67-Netlify ZIP is solo only. No account keys, passwords or database provisioning are needed by the game. The owner deploys using their own hosting accounts.

## A. Easiest — one free Render Web Service

1. Extract Strada-67-Online.zip. Put the contents in a new Git repository. At its root you should see server.mjs, package.json, schema.sql, relay.mjs and the public folder. Only use this release folder. Keep the parent Godot project, Downloads and .local private.
2. At https://dashboard.render.com create a Web Service. Select your repository, or supply its public Git URL. Choose Node, the region nearest your players, a single Free instance, and the branch containing this package. Leave the root directory blank if the files are at the repository root.
3. Use build command `node --check server.mjs`, start command `node server.mjs`, environment variable `NODE_VERSION` = `24`, health check path `/healthz`. Do not set PORT, GAME_ORIGIN or change public/server-url.js for this option. No npm install or external modules are required.
4. Deploy and open the provided HTTPS service URL. Visiting /healthz should return {"strada":1}. Give everyone the same game URL. No Netlify site is necessary.

## B. Netlify link with the free Render service

For https://strada-67-racing.netlify.app the server already allows the correct origin. Complete option A, then open /netlify.zip on the new Render service. Extract STRADA-67-Netlify-Connected.zip and upload the folder containing index.html to the existing Netlify site. The generated ZIP already includes the Render address. No config edit needed. Check Multiplayer and Pair phone controller on both devices.

### Manual alternative for other domains

1. Deploy A first. Confirm the Render HTTPS URL works. Keep the Render copy unchanged. For Netlify use a separate local copy of the public folder from this release.
2. In the Netlify copy, edit server-url.js. Replace the empty string with the actual HTTPS Render origin, with no path or trailing slash. Example only:

```js
export default "https://your-service.onrender.com";
```

3. Drop just that public folder (index.html at its root) at https://app.netlify.com/drop or your existing site's manual deploy area. No Netlify Functions, server code, build, API key or proxy rule is needed. Keep credits.txt in place.
4. In the Render service Environment settings set GAME_ORIGIN to your exact Netlify origin, for example `https://your-game.netlify.app`. No trailing slash, quotes or path. Save and wait for the service to restart. If the Netlify domain changes, update this value. Use one canonical Netlify URL, including for the controller.
5. Reload the Netlify game and run the checks below. Requests go directly to Render. The QR opens pad.html on the game origin. If you upload an unconfigured public folder, solo still works but multiplayer will lack a server.

## Check the deployed game

- Load the HTTPS site, choose Auto or Performance and enter the garage. Select a car, paint, circuit and lap count.
- In Multiplayer create a room. Have a second device open the same site from a different network, choose Join room and enter the seven-character code. Check car colors, starting countdown, motion, finish and rematch. The host starts the race with 2–6 players. Join before the start. The lobby allows rejoining. Closing the host ends the room.
- For a phone as a controller, select Pair phone controller under Single player or in the online lobby. Scan with the phone camera. Leave the phone page open, return to the lobby or race on the PC and tap gas while sliding the stick. Check steering sensitivity and release. Pair before the host starts. Direct WebRTC is attempted, with HTTPS relay fallback. A controller controls one driver and takes no additional race slot. Keep its QR link private.
- A sleeping server may take around one minute to wake. The game checks readiness for about 95 seconds. If necessary open the Render /healthz URL, check the origin settings, then retry. No idle keep-alive service is needed.

## Limits

Single-instance, in-memory SQLite. Server restarts, redeploys and sleep clear active rooms and pairings. Room lifetime is 90 minutes, controller lifetime one hour, inactive player timeout 45 seconds. Use a fresh QR or room after expiry. No guaranteed mid-race recovery. Inputs release on signal loss. Online racing uses HTTP snapshots and client prediction. It is for casual friends, with no anti-cheat or persistent accounts. Latency, throughput and free allocations can limit play.

Render Free sleeps after 15 minutes without incoming traffic and includes 750 free instance hours per workspace per month. Both hosts have usage limits. Monitor usage, keep the free plan selected and avoid paid add-ons. Consult https://render.com/docs/free and https://render.com/docs/web-services and https://docs.netlify.com/deploy/create-deploys/ for current provider terms.

## Assets and local validation

Noncommercial use only due to the Alfa model. Keep public/credits.txt and all notices. Includes only the original helmeted driver. No Alves GLB or other private source assets. Local tests ran with Node 26.13.0. Node 24 is the hosting target. Two origins were tested with local HTTP requests. Physical QR scanning, WebRTC over real networks, browser rendering and hosted performance still need the checks above.
