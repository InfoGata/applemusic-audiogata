# Apple Music AudioGata Plugin

An AudioGata plugin for Apple Music integration using the Apple MusicKit API.

[Installation Link](https://www.audiogata.com/plugininstall?manifestUrl=https://cdn.jsdelivr.net/gh/InfoGata/applemusic-audiogata@latest/manifest.json)

## Features

- Search for songs, albums, and artists
- Play Apple Music tracks
- Browse user playlists
- Access user's library
- Full playback control (play, pause, seek, volume)

## Setup

1. Install the plugin from the link above
2. Open the plugin's options and click "Login with Apple Music"
3. Sign in with the Apple ID that has your Apple Music subscription

The plugin ships with a MusicKit developer token, so no Apple Developer
account is needed. To use your own token instead, paste it under "Advanced"
on the options page.

## Requirements

- Active Apple Music subscription

## Developer token

`DEFAULT_DEVELOPER_TOKEN` in `src/shared.ts` is a MusicKit JWT signed with the
maintainer's MusicKit key. Apple caps these at six months, so it has to be
re-signed and released before it expires (the current one expires 2027-05-29).
Installs that saved an expired token of their own fall back to it.

To make a new one, sign an ES256 JWT with the key's `.p8` file:

- header: `{ "alg": "ES256", "kid": "<Key ID>" }`
- payload: `{ "iss": "<Team ID>", "iat": <now>, "exp": <now + at most 15777000> }`

Never commit the `.p8` key.

## Development

```bash
npm install
npm run build
```

This will build both the plugin and options page.

## License

MIT