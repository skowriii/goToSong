# goToSong
goToSong is a Spicetify extension which allows to go to a song in the playlist it's currently playing from.

<p align="center" width="100%">
    <video src="https://github.com/user-attachments/assets/5e8ecdc1-004b-4c65-90a5-23ca4af6643f" width="80%" controls></video>
</p>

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
        tag = "v2026.12.14.1";
        hash = "sha256-Pg4Mhut62cZlXIE5/yUP5UYCPcQlh32nH9Kqkst1NbA=";
    }}/dist";
    name = "goToSong.js";
}
```

## Made with Spicetify Creator
- https://github.com/spicetify/spicetify-creator
