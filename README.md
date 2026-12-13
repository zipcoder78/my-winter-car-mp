# Winter Duo · My Winter Car multiplayer

Play **My Winter Car** online with one friend. One player hosts the campaign and the other joins with a temporary copy of the host’s save. A private Render relay connects the two PCs over the internet. No VPN, LAN, or router port forwarding is needed.

**v0.12 is experimental.** Use a test campaign and back up both saves. Some actions are visible to your friend without changing their game. Only the host’s saved progress carries over to the next session.

## Before you play

Both players need the same Windows game build, matching mods, and **WinterSetup.exe v0.12**. If you already have the launcher, skip the download.

1. Get the Windows package from the project maintainer or check the **Releases** section of this repository for `WinterDuo-0.12.zip`. Extract the ZIP. GitHub’s **Download ZIP** button downloads the repository, which may contain only relay files.
2. Install BepInEx 5 x64 in the game folder. Launch the game once, close it, and check that `BepInEx\plugins` exists beside `mywintercar.exe`.
3. Back up `%USERPROFILE%\AppData\LocalLow\Amistech\My Winter Car` on both PCs. Pause cloud save syncing during testing.
4. The host needs an existing campaign. If **Continue** is missing, start a game, save, and exit completely.

## Set up the relay once

Only one player needs to do this. If your relay already runs v0.12, skip to [Start a session](#start-a-session).

1. Put `Dockerfile` and the v0.12 `relay.cjs` together at the root of your GitHub repository. If upgrading from v0.11, replace the old relay because v0.12 uses `/sync12`.
2. In Render, create a **Web Service** from that repository and choose **Docker**. Keep one instance. The relay reads `PORT` automatically.
3. Generate a private room code in Windows PowerShell. Run the following command once.

   ```powershell
   $bytes = New-Object byte[] 16
   $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
   $rng.GetBytes($bytes)
   $rng.Dispose()
   [BitConverter]::ToString($bytes).Replace('-', '').ToLowerInvariant()
   ```

4. In the service’s **Environment** settings, add this variable.

   | Key | Value |
   | --- | --- |
   | `ROOM_CODE` | Paste the 32-character code you generated |

5. Save and deploy. Open the public URL, such as `https://your-service.onrender.com`. When you see `Winter Duo ready`, send the URL and code privately to your friend.

**Keep the code out of GitHub, screenshots, and issue reports.** Anyone with the code and URL can access the uploaded campaign while it is available. One relay serves one pair. Replace the code on Render and redeploy if it leaks.

## Start a session

On both PCs, close the game and run `WinterSetup.exe`. Enter the same public Render URL and room code. Select the folder containing `mywintercar.exe`. Leave **Manual World folder transfer** unchecked.

| Host | Guest |
| --- | --- |
| Select **Host** and click **Host and launch**. | Wait until the host reaches the game menu. |
| Choose **Continue** and load your campaign. | Select **Guest**, click **Join and launch**, then choose **Continue**. |
| Keep WinterSetup open. | Keep WinterSetup open. |

Press **F8** to check connection status. Try walking toward each other and sending a message with **F7** before starting a job.

### Save and quit

Only the **host** should save. Have the guest exit normally and wait for WinterSetup to restore their original save. The host can then save and quit. Next time, use the same host to continue the campaign.

The relay holds the starting save in memory for up to 30 minutes. A restart clears it. This is the guest’s download window, not a session time limit. Late joiners receive the starting snapshot and may miss earlier changes. Guest progress is not merged automatically into the host’s save.

## Controls

| Key | Action |
| --- | --- |
| F3 | Show both players’ work panels |
| Left / Right, then Enter | Select a job on the work panel and claim or release it |
| F4 | Toggle local performance monitoring |
| Shift + F4 | Export timing samples to `%LOCALAPPDATA%\WinterDuo\timing.csv` |
| F5 | View police reports |
| F7 | Open chat. Enter sends and Escape cancels |
| F8 | Toggle multiplayer status |
| F9 | Toggle shop information |
| F10 | Open services and banking information |
| F11 | Toggle traffic and world actor information |

## What your friend can see

Winter Duo shares player movement, supported vehicle and Rivett updates, selected item and equipment actions, and some traffic and NPC movement. Shops, repairs, inspections, banking, and police have partial support. Seeing a status update does not guarantee that both games completed the same transaction.

The **F3** panel tracks Futufon shifts and packages, taxi fares and receipts, sewage calls and well levels, kilju bottles, and wood orders. Claims help divide the work. They do not lock the other player out of a job. Release a claim when finished and avoid collecting the same payment twice.

**Factory wages** use completed on-shift packages after subtracting empty packages. For example, if the host completes three valid packages and the guest completes one, a matched 1,000 mk paycheck should leave the host with 750 mk and the guest with 250 mk. Stay connected through payday. Both games must detect the same paycheck number and amount. Unmatched deposits and rounds with no validated work stay unchanged, so duplicate pay is possible. Live two-player payouts still need testing.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| Missing `savefile.txt` | The host must save a campaign in the game and exit before launching WinterSetup. |
| Game folder rejected | Select the folder containing both `mywintercar.exe` and `BepInEx\plugins`. |
| Invalid URL | Use the public `https://…onrender.com` address. Omit the dashboard link, port, and `/sync12` path. |
| Room code rejected | Check that the key is `ROOM_CODE` and the value contains exactly 32 hexadecimal characters. Check both Windows clocks. |
| No host save | Have the host close the game and host again. Join within 30 minutes of the upload. |
| Relay is slow or offline | Open the public URL and wait for `Winter Duo ready`. Check Render deployment logs and confirm the v0.12 relay is deployed. |
| Guest game crashed | Close the game, reopen WinterSetup, and accept **Guest recovery** if offered. Keep the backup until you verify your original campaign. |

When reporting a bug, include the game build, mod version, host or guest role, and steps to reproduce it. Leave out room codes, `Duo.cfg`, and personal save files.


