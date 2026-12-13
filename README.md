# Winter Duo relay
Upload only the extracted files from this relay archive to a GitHub repository.
Keep game saves, World, Duo.cfg and room codes out of GitHub.

Use a Linux VPS with public IPv4, Docker and inbound UDP 28137 allowed.
Clone the repository on the VPS, then in the repository directory run

    docker build -t winter-duo .
    docker run -d --name winter-duo -p 28137:28137/udp winter-duo
    docker logs winter-duo

Alternatively run node relay.cjs with Node.js 24 and keep it running.
Use the server IPv4 and private code from the logs in Host setup.
One server supports one pair. Restarting generates a fresh code.
For a new campaign session run docker restart winter-duo and read logs again.
Use the last code. Stop with docker stop winter-duo.

Only signed position updates are relayed. Positions are unencrypted.
Anyone with access to logs can impersonate a player. Keep logs private.
Static sites and HTTP-only hosts cannot run this UDP service.
