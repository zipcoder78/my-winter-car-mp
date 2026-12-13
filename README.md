# Render web service
Replace the old GitHub relay files with these files at the repository root.
Use one instance. Docker uses the included Dockerfile. For Node use build
command npm install and start command node relay.cjs. Leave PORT automatic.
Set ROOM_CODE in Render Environment to a private 32-character hex string.
Generate one in PowerShell with [guid]::NewGuid().ToString("N")
Save and deploy. Visit the public HTTPS URL and check for Winter Duo ready.
Keep the code, game files and World folder out of GitHub.
