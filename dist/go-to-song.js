(async function() {
        while (!Spicetify.React || !Spicetify.ReactDOM) {
          await new Promise(resolve => setTimeout(resolve, 10));
        }
        var goDtoDsong = (() => {
  // src/app.tsx
  function itemIsTrackPlayingFromPlaylist(uris, uids, contextUri) {
    if (contextUri === void 0) {
      return false;
    }
    const { URI } = Spicetify;
    const itemUri = URI.fromString(uris[0]);
    const fromUri = URI.fromString(contextUri);
    if (itemUri.type === URI.Type.TRACK && (fromUri.type === URI.Type.PLAYLIST || fromUri.type === URI.Type.PLAYLIST_V2)) {
      return true;
    }
    return false;
  }
  async function handleClick(uris, uids, contextUri) {
    var _a;
    if (!contextUri) {
      return;
    }
    const { URI, Player, Platform } = Spicetify;
    const currentPage = Platform.History.location;
    const playlistUrl = URI.fromString(contextUri).toURLPath(true);
    if (currentPage.pathname !== playlistUrl) {
      Platform.History.push(`${playlistUrl}?highlight=${encodeURIComponent(uris[0])}`);
      await new Promise((resolve) => requestAnimationFrame(resolve));
    } else {
      Platform.History.replace(`${playlistUrl}?highlight=${encodeURIComponent(uris[0])}`);
    }
    const playlistSelector = "div.main-view-container";
    const scrollSelector = 'div[data-overlayscrollbars-viewport="scrollbarHidden overflowXHidden overflowYScroll"]';
    const trackSelector = "div.main-rootlist-wrapper div[aria-rowindex]";
    const trackNumber = (_a = Player.data) == null ? void 0 : _a.index.itemIndex;
    const playlistView = document.querySelector(`${playlistSelector} ${scrollSelector}`);
    const track = document.querySelectorAll(`${playlistSelector} ${trackSelector}`)[0];
    let playlistY;
    let trackHeight;
    if (playlistView && track) {
      playlistY = playlistView.getBoundingClientRect().y;
      trackHeight = track.getBoundingClientRect().height;
    }
    if (!playlistY && !trackHeight) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    playlistView == null ? void 0 : playlistView.scrollTo({ top: (playlistY || 0) + (trackHeight || 0) * trackNumber, behavior: "instant" });
    ;
  }
  async function main() {
    var _a;
    while (!Spicetify.URI || !Spicetify.Player || !Spicetify.Platform || !Spicetify.ContextMenu) {
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
    const extensionWindow = window;
    const item = new Spicetify.ContextMenu.Item(
      "Go to song in playlist",
      handleClick,
      itemIsTrackPlayingFromPlaylist,
      "goToAlbum"
    );
    (_a = extensionWindow.goToSongContextMenuItem) == null ? void 0 : _a.deregister();
    item.register();
    extensionWindow.goToSongContextMenuItem = item;
  }

  // ../../../../../tmp/spicetify-creator/index.jsx
  (async () => {
    await main();
  })();
})();

      })();