function itemIsTrackPlayingFromPlaylist(
	uris: string[],
	uids?: string[],
	contextUri?: string
): boolean {
	if (contextUri === undefined) {
		return false;
	}

	const { URI } = Spicetify;
	const itemUri = URI.fromString(uris[0]);
	const fromUri = URI.fromString(contextUri);

	if (itemUri.type === URI.Type.TRACK
	 && (fromUri.type === URI.Type.PLAYLIST
	 || fromUri.type === URI.Type.PLAYLIST_V2)) {
		return true;
	}

	return false;
}

async function handleClick(
	uris: string[],
	uids?: string[],
	contextUri?: string
): Promise<void> {
	if (!contextUri) {
		return;
	}

	const { URI, Player, Platform } = Spicetify;
	const currentPage = Platform.History.location;
	const playlistUrl = URI.fromString(contextUri).toURLPath(true);

	if (currentPage.pathname !== playlistUrl) {
		Platform.History.push(`${playlistUrl}?highlight=${encodeURIComponent(uris[0])}`);

		await new Promise(resolve => requestAnimationFrame(resolve));
	} else {
		Platform.History.replace(`${playlistUrl}?highlight=${encodeURIComponent(uris[0])}`);
	}

	const playlistSelector = "div.main-view-container";
	const scrollSelector = "div[data-overlayscrollbars-viewport=\"scrollbarHidden overflowXHidden overflowYScroll\"]";
	const trackSelector = "div.main-rootlist-wrapper div[aria-rowindex]";

	const trackNumber = Player.data?.index.itemIndex;

	const playlistView = document.querySelector(`${playlistSelector} ${scrollSelector}`);
	const track = document.querySelectorAll(`${playlistSelector} ${trackSelector}`)[0];

	let playlistY;
	let trackHeight;
	if (playlistView && track) {
		playlistY = playlistView.getBoundingClientRect().y;
		trackHeight = track.getBoundingClientRect().height;
	}

	if (!playlistY && !trackHeight) {
		await new Promise(resolve => requestAnimationFrame(resolve));
	}

	playlistView?.scrollTo({ top: (playlistY || 0) + ((trackHeight || 0) * trackNumber), behavior: "instant" });;
}

async function main() {
	while (!Spicetify.URI || !Spicetify.Player || !Spicetify.Platform || !Spicetify.ContextMenu) {
		await new Promise(resolve => setTimeout(resolve, 1000));
	}

	const language = Spicetify.Locale.getLocale();
	const translations: Record<string, string> = {
		en: "Go to song in playlist",
		pl: "Przejdź do piosenki w playliście"
	const extensionWindow = window as Window & {
		goToSongContextMenuItem?: Spicetify.ContextMenu.Item;
	};
	const item = new Spicetify.ContextMenu.Item(
		translations[language] ?? translations.en,
		handleClick,
		itemIsTrackPlayingFromPlaylist,
		"goToAlbum"
	);

	extensionWindow.goToSongContextMenuItem?.deregister();
	item.register();
	extensionWindow.goToSongContextMenuItem = item;
}

void main()
