# goToSong
goToSong is a Spicetify extension which allows to go to a song in the playlist it's currently playing from.

https://github.com/user-attachments/assets/32df78ff-3960-401f-9b8a-f2ae80a5f331

You can access this option anywhere you can right-click on the currently playing song, if it's from a playlist.

# Installation
Click on the latest release, download `goToSong.js` and follow [Spicetify's guide](https://spicetify.app/docs/customization/extensions) to finish the installation.

## NixOS
The best way is to use [spicetify-nix](https://github.com/Gerg-L/spicetify-nix). Once installed, add this to `enabledExtensions`:

```nix
{
    src = "${pkgs.fetchFromGitHub {
        owner = "skowriii";
        repo = "goToSong";
        tag = "v2026.12.16.2";
        hash = "sha256-6Df95Sb4UmpUek5eoVA8maNwE296DOhu4/d53Qi6EvA=";
    }}/dist";
    name = "goToSong.js";
}
```

## Made with Spicetify Creator
- https://github.com/spicetify/spicetify-creator
