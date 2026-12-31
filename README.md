# Outside In

(Called Rising Code until V91; the name Outside In came from Maya. The address is now durk00.github.io/outsidein.)

Outside In is a window. It shows what is really happening outside your house right now: the sky, the weather, the sun and the moon where they actually are, the animals that come by when they really would. Add a radio, a TV and a kitchen, and it's a quiet corner to step back from the noise of the day. There is no news feed, no notifications, no ads and no account. Everything it shows is real, and when a reading is old, it says so. Made for an iPad; works in any modern browser.

Full plain-English instructions are in the app: Menu → **HOW THE APP WORKS** (`howto.js`, V89). The first-time guide points there too. The app's name is set at the top of `howto.js` and in `index.html` (the page title and the home-screen name).






































## V201: the TV plays its movies again (Dec 30, 2026)

William: on the TV, the picture showed, but tapping ▶ only got "a circle that just keeps going around," on every decade, small screen or full screen. The radio was fine.

The TV handed every movie to the Internet Archive's own web player (archive.org/embed) inside a frame. That player drew the picture but never got the movie going, so the fix takes it out of the middle. The new `tvplayer.js` asks the Archive for the movie's list of files (its public metadata page), picks the best video file (the Archive's own web copies first, then the uploaded MP4s, then Ogg on the Chromebook only), and plays it in the browser's built-in video player, which the iPad and the Chromebook both have. The picture still shows first, and ▶ starts it.

If a file won't play, the next one is tried. If none will, or the file list can't be reached, it falls back to the Archive's player as before. And if a movie still hasn't started 20 seconds after ▶, a small OPEN ON ARCHIVE.ORG button comes up on the picture, so there's always a way to the movie. `tv.js` only changed where it used to build the frame; the channels, the guide and the lists are untouched.

## V200: the 70s, 80s and 90s come back on the radio (Dec 29, 2026)

William: "The 70s, 80s, and 90s, none of it's broadcasting ... when I move up to the 2000s, them stations work." On the iPad and the Chromebook alike, those three decades said NOTHING PLAYABLE.

The cause, found by William opening the directory's own search in his browser: around Dec 25, 2026 Radio Browser renamed its decade tags to four digits. Stations that were tagged `70s` are now tagged `1970s` (and `1980s`, `1990s`, `2000s`, `2010s`). The radio searched for the exact tag `70s`, which every server now answers with an empty list (`[]`), while an exact search for `2000s` still works, which is why the 2000s kept playing.

In `radio.js`: the 70s, 80s and 90s now search `1970s`, `1980s` and `1990s` first, with the old short tags kept as a second try. Two safety nets so one bad answer can't blank a decade again: an empty answer from one directory server now means "ask the next server," and if no server has anything, a decade (or NEWS/TALK) keeps its last good station list, however old, instead of an empty dial.

## V199: diabetic-friendly swaps in the Kitchen (Dec 7, 2026)

William: "Isn't there another way for the app to give you diabetic friendly recipes? ... it could be right under that search bar", and from what Chris worked out: almond flour instead of white flour ("You can make cake with it ... thin crust pizza"), monk fruit instead of sugar or artificial sweetener.

New `diabetic.js`: a **Diabetic-friendly** box under the Kitchen's search bar (kept on the device). Ticked, every recipe card, built-in and TheMealDB, shows DIABETIC SWAPS for the high-carb ingredients it actually uses: flour → almond flour (with a note that it bakes heavier and wants more binding), sugar → monk fruit (read the label: many are blended with erythritol), honey and syrups → monk fruit syrup, rice → cauliflower rice, pasta → zucchini noodles or spaghetti squash, potatoes → cauliflower or turnips, breadcrumbs → almond flour or crushed pork rinds, bread and tortillas → lettuce wraps or low-carb versions, cornstarch → a pinch of xanthan gum, pastry → an almond-flour crust. Rice vinegar, sugar snap peas, almond flour itself and the like are not swapped. No carb counts: no free source gives them without a key or a server, and a made-up count is the wrong thing to hand a diabetic. One line under the box says so and links the American Diabetes Association's free Diabetes Food Hub for recipes with full nutrition.

## V198: a sky picture for each day and night on the Forecast page (Dec 7, 2026)

William: "if it's going to be just sunny, to show the sun? If it's going to be partly cloudy, that it would accurately show partly cloudy, even foggy." Each day and night half on the Forecast page now has the same weather picture as the box on Home, drawn from NOAA's own short forecast for that period with the same rules: "Sunny" and "Mostly Sunny" draw the sun, only "Partly" adds a cloud, "Cloudy"/"Mostly Cloudy" draw clouds, fog draws fog, rain and snow draw what's falling. Nights draw the moon as it will be that night, not tonight's (winter.js's shared icon now takes a time for its moon phase); around a new moon that is a dark disc, as it is in the sky.

## V197: UV for every day, from Open-Meteo (Dec 7, 2026)

William: "If OpenMeteo is going to give a UV index for all days, that would be better." EPA's UV forecast covered only the day ahead. The Forecast page now takes each day's highest UV from Open-Meteo (free, no key, already used for the Deep Sky clouds outside the US), for all seven days, matched by the local calendar date, and shows it in the day half as "Max UV 2 (Low) · Open-Meteo". A day Open-Meteo doesn't answer for has no UV line. EPA is no longer asked.

## V196: the EPA's UV field name (Dec 7, 2026)

No UV showed on the Forecast page. William opened EPA's daily UV address in Safari and got `[{"ZIP_CODE":"16828","CITY":"Centre Hall","STATE":"PA","UV_INDEX":"2","UV_ALERT":"0","DATE":"Dec/07/2026"}]`: the number is in UV_INDEX, as text, where EPA's web-services page names the column UV_VALUE. The page now reads UV_INDEX (and still UV_VALUE if that ever comes back).

## V195: Forecast page, first real look (Dec 7, 2026)

William's first look at the live page. "This Afternoon" showed a 51° high and "Feels like 32°": the 51 was the morning's high, and the afternoon period only starts at 3 PM, when it was about 41° in an 18 mph wind. Some nights read backwards too (low 24°, feels like 26°), because NOAA's low comes from its daily minimum and the hourly numbers rarely reach it. Feels like is now taken at the warmest hour of the day (coldest of the night), shown only when wind or humidity moves it 3° or more, with the air temperature at that hour when it isn't the high or low printed above: "Feels like 32° (when it's 41°)". An amount under a hundredth of an inch but not none says "a trace", not "0.00 in" beside a 51% chance; 0 mph wind says "Calm".

## V194: the Forecast page (Dec 7, 2026)

William: a more detailed forecast page after the weather station, "meaning, wind speed", from an example with day and night, feels-like, wind and gusts, chance of rain and of thunder, how much, and cloud cover. The tap box on Home stays the quick look ("just for at a glance").

New page, `forecastpage.js`, one swipe left of the weather station (Home → Weather station → Forecast → Kitchen → Deep Sky). Seven days from NOAA, each split into day and night: the high or low, feels like (NOAA's apparent temperature: the warmest of the day, the coldest of the night), NOAA's own forecast words, the strongest wind with its direction, the strongest gust and about when (marked GUSTY at 25 mph, the solar alert's line), the chance of rain or snow and of thunder, the amount expected (rain and snow added up from NOAA's grid over that day or night), and the average cloud cover. A number NOAA didn't give is left off, not guessed. UV is from the EPA's free UV forecast (William: "you can add that as a second source behind NOAA"); it covers only the day ahead, so it shows on that day when EPA answers and is left off otherwise. Labels and the how-to updated; Kitchen is now three swipes left of Home and Deep Sky four.

## V193: five days in the tap forecast (Dec 7, 2026)

William: "if you tap the screen on the home page, it gives you 3 days of the forecast. I don't know if that can go up to 5 days." NOAA's forecast covers seven days; the box now shows five. The taller box starts higher on the screen when it needs to, so it still ends above the ground, and on a phone held sideways the text steps down a size until all five days fit. On narrow screens the heading and the high/low line use shorter forms ("5 DAYS · HAPPY VALLEY", "HI 40° LO 27° · 10%") so the rain chance is no longer cut off.

## V192 (Dec 4, 2026): RATED 17+ over EMERGENCIES

William: "I would just put 17 plus. Right above the emergencies button. Doesn't have to be that big." A small RATED 17+ tag sits centered over the EMERGENCIES button at the top of the menu. The app's own content is PG-13 at worst (old public-domain films, some old cartoons, uncensored lyrics on newer radio); the links out to YouTube, Tubi and Pluto TV count as unrestricted web access, which the app stores rate 17+.
## V191 (Dec 4, 2026): "device", not "iPad"

William: "anywhere where it says iPad, like up in the menu and settings, I would just put device. Because it works on a Chromebook, it works on an iPad, and it works on an iPhone." The menu's location button and messages and How It Works now say "device". The two location-help messages give the iPhone/iPad steps and a Chrome step (Chromebook or computer). The radio's "ON AN IPHONE OR IPAD, USE THE SIDE VOLUME BUTTONS" stays as it is, since that one really is about Apple devices.
## V190 (Dec 4, 2026): Deep Sky positions corrected for precession and refraction

William: "we might as well make it correct." Positions are carried from the catalog's year 2000 to today (precession, IAU 1976 angles, about a third of a degree by 2026), and altitudes are the apparent ones, raised by the air's refraction (about half a degree at the horizon, Saemundsson's formula). Everything on the page uses them: the chart, the times highest, the 30° rule, UP NOW, and the picture's live coordinates. The picture shows both the J2000 and today's RA/Dec, since GoTo mounts take one or the other. The pictures are still fetched at the J2000 position, which is what the surveys use.
## V189 (Dec 4, 2026): live coordinates on the Deep Sky picture

William: "if the coordinates change as the thing moves, that would be more than enough." The zoom view shows the target's RA and Dec (fixed, J2000, what a GoTo mount takes) and, ticking every second, its altitude and compass bearing from here right now, to a hundredth of a degree, so you can watch it move. Top right on an iPad, under the ✕ on a phone.
## V188 (Dec 4, 2026): no Seestar box on the pictures

William: "I would take them out. There's no reason for that. We're not going off the Seestar with this." The dashed Seestar frame and its caption are gone from the zoom view; it's just the picture, its name and size, the long-exposure note and the credit. How It Works no longer mentions the Seestar.
## V187 (Dec 4, 2026): Deep Sky pictures in a round view

William: "they're square images ... round them a bit. So it almost like ... you're looking through a telescope." The zoom view is now a circle with a darkened rim like an eyepiece's field stop. The pictures, the zoom and the Seestar box are unchanged inside it.
## V186 (Dec 4, 2026): the Seestar box doesn't read as the photo's source

William read the dashed box's label, SEESTAR S50 FRAME, as saying the photo came from a Seestar. The photos come from survey telescopes (DSS2, Pan-STARRS). The box now reads SEESTAR'S VIEW, and when it's shown, a line under the picture says it marks how much a Seestar S50 fits in one frame and that the photo itself is from a big survey telescope.
## V185 (Dec 4, 2026): Deep Sky says when a target has set

At 5 AM William noticed M31 was invisible: Andromeda was right on the north-northwest horizon (0°), but its card still read "highest 7:55 PM, nearly overhead". During the dark hours, a card for a target that isn't 30° up now adds "below the horizon now" or "low now" with how high and which way.
## V184 (Dec 4, 2026): tap a Deep Sky target to zoom in on the real thing

William: "if you click on something, it zooms in, say to the Andromeda Galaxy or to a nebula ... it can zoom in kind of slow. But once you're in looking at an image, there would have to be an exit out."

New deepskyview.js. Tap a card or a shape on the chart: a wide survey picture rises out of the tapped spot, settles in the middle, and slowly magnifies (about 4.5 seconds) until it covers exactly what the close-up covers, and the close-up fades in over it. Pictures are real, cut from the sky surveys by CDS Strasbourg's free hips2fits service: DSS2 color, and Pan-STARRS for small targets (falling back to DSS2). Under the picture: what it is, how big it looks in the sky, how wide the picture is, the Seestar S50's 1.3° × 0.7° frame as a dashed box when it fits, the credit, and a line that this is a long exposure (faint and gray through an eyepiece). "✕ BACK TO THE SKY" and Escape close it; swipes and arrow keys don't change screens while it's open. Each target now carries its size in arcminutes to frame its close-up.
## V183 (Dec 4, 2026): Deep Sky says YOUR SKY, not the town

Deep Sky's header said "CENTRE HALL, PA", the town NOAA names for the iPad's location. William didn't want the town shown. A device using its own location now reads YOUR SKY (no town, no coordinates, in or outside the US). The Happy Valley setting, or no location, still reads HAPPY VALLEY, PA.
## V182 (Dec 4, 2026): Deep Sky, a page past the Kitchen

William: "one more page after the kitchen ... like a deep sky telescope with what's over, like what I would be able to pull from my Seestar. Because not all galaxies, not all nebula are visible from my sky year round."

One swipe left of Kitchen (deepsky.js, deepskyclouds.js). Worked out on the device from the clock and the location, for 63 Seestar-friendly targets:
- Tonight's dark hours (sun 18° down; 12° where it never gets that far, and "no dark sky tonight" in a far-north summer), the moon's phase and rise or set, and tonight's clouds in words.
- TONIGHT'S BEST: the 12 best placed, with when each is highest, how high, which way to face, UP NOW, and a note when the moon is close or clouds are forecast at that hour. The rest of what's up tonight on one line.
- OUT OF SEASON: what's up in daylight this time of year, grouped by the month it's back in the evening sky, and the ones that stay low from here.
- A round chart of the sky looking up (overhead in the middle, N at top, E on the left; in daylight, the sky when it gets dark), object types told apart by shape, not color, names spaced so they don't run together, and a legend drawn with the chart's own shapes.
- Clouds come from NOAA in the US and Open-Meteo (free, no key) elsewhere. Outside the US, with location allowed, it uses the device's own position, since the sky doesn't need NOAA.
## V181 (Dec 3, 2026): no stars in the kitchen window

The kitchen window at night is just dark now. From a lit kitchen you can't see stars out the window, so it no longer draws any.
## V180 (Dec 2, 2026): a kitchen around the Kitchen page

The Kitchen page now sits in a drawn kitchen. On the left, a big farmhouse sink under a wood-framed window with a wood sill, with counters and cabinets filling the rest. On the right, a range with its hood, more counters, and the refrigerator in the top right corner running off the edge of the screen. The recipes stay in the middle on their dark backing so they read easily.

The window shows the real sky: it follows the sun's height over the house (daylight blue around midday, dusk, then dark with stars at night), and the room is a little brighter by day. It redraws every 5 minutes while open and each time the page opens. The scene is its own file, kitchenscene.js.

## An attic window (V179)

A small four-pane attic window centered in the gable, about halfway up, framed like the windows below. Dark glass, since nobody lives up there: a faint reflection by day, only its frame against the roof at night, so it never competes with the lamps.
## Bulls, a cow and her calf (V178)

`cattle.js`: a pasture in front of the solar panels, running off the left edge of the picture the way the horses' paddock runs off the right. William: bulls are kept in with electric wire, not boards, so it's four strands on thin steel posts with white insulators (wooden corner posts), and it's closed in, with a wire line between the cattle and the panels, one along the front and one across the right end; only the far left, out of sight, is open. Two or three beef bulls a day (black Angus, white-faced Hereford, sometimes a red one): low and heavy, the crest of muscle over the shoulders, short horns, a dewlap, a tufted tail. A cow is in with them, a black baldy (black with a white face, no horns), and her calf, black with a white face, a brown patch and two white socks, which stays close to her and looks around more than it grazes. They graze the grass from late April through October; from November to mid-April a round bale sits in a steel ring feeder near the right end and they spend much of the day there, heads in the ring; the bale goes down over about a week and a fresh one replaces it. Preview with `?bulls`.
## A thumb latch on the door (V177)

William: a round knob is the wrong era for a plank door with a cross beam (knobs came in the late 1800s). The door now has a black iron thumb latch, the way doors like it were really opened: a strap handle between two leaf-shaped plates, with the thumb lever showing above it.
## A new station reading shows up on its own (V176)

William had to close and reopen the app to see the airport's 2:40 reading. The weather station refreshed every half hour; now, once the reading on screen is 50 minutes old (the airport reports about once an hour, plus extra readings when the weather changes), or the screen has fallen back to NOAA's forecast, it looks again every 5 minutes, so a new reading appears within about 5 minutes of coming in.
## Home's sky catches up after sleep (V175)

Home's weather refreshes every 20 minutes, but an iPad that's asleep or on another app pauses that timer, so the sky could stay stale. Now coming back to the app refreshes it right away if it's been more than 10 minutes. The cloud cover that decides Home's sky when the airport only reports "CLR" (V161) is always read for the current hour.
## Weather station stays current (V174)

On Dec 2 at 2 AM the iPad's weather station said 85% cloud cover while the Chromebook said 56% and stars were out. "This hour" was the hour the forecast had been loaded, not the hour it is now, and an iPad left on another screen or asleep could keep an old forecast for hours. Now "this hour" (cloud cover, and the icon's fallback) is always the current hour, the forecast refreshes every half hour (was an hour), a failed refresh is retried after 5 minutes, and coming back to the app refreshes it if it's more than 15 minutes old.
## Shield: a plain note under the checks (V173)

The note under the checks said the page "doesn't read these sites" and can't say what they say, which confused William, since the buttons open the real reviews. It now says what they do: each button opens that site with your search already filled in, so you see the real reviews and records there (and, for contractors, type the name on the registration page).
## Shield, contractors: before you hire (V172)

"Fair price: not available" became BEFORE YOU HIRE, the common sense your brother would tell you: three written quotes for the same job; careful with one far below the rest; don't pay most of it up front; a written contract with price, dates and the PA registration number (and three business days to cancel a home-improvement contract in Pennsylvania); proof of insurance; check or card, never cash; wary of door-knockers and pressure to decide today; call past customers. Still no price shown, since there's no public record of what local jobs cost.
## Shield, contractors: the check that matters (V171)

PALS (Pennsylvania's Department of State licensing) is gone from the contractor checks: Pennsylvania doesn't license plumbers, electricians or general contractors statewide, so a contractor almost never appears there, and the empty result read as a red flag that isn't one. The Attorney General's Home Improvement Contractor registration stays, now saying plainly why it matters (most contractors doing $5,000 or more of work a year must register; an unregistered one who should be is a red flag; the PA number belongs on the contract and ads) with step-by-step instructions for its search page. BBB, Google and Yelp follow, as in ANY BUSINESS.
## Shield, ANY BUSINESS: just the checks that answer (V170)

William tried "brothers pizza": the PA business registry only opened its blank search page, and CFPB complaints (banks and lenders) were too much for everyday businesses. ANY BUSINESS now shows the three that open straight to the answer with the search filled in: Better Business Bureau, Google reviews (a map with the reviews) and Yelp reviews, with a note to include the town. The description no longer says "lender".
## Emergencies: no mic loop offline (V169)

On William's Chromebook with no internet, voice kept restarting the mic, flipping between "Starting the mic…" and "Listening…" without ever hearing anything: Chrome sends the voice to Google and couldn't reach it. Now a network failure stops the retries and shows the plain step-by-step message (use the What's Next and Go Back buttons), and voice starts again by itself when the internet comes back. Online, Chrome quietly restarts its listener every so often; the screen keeps saying "Listening…" through that instead of flashing "Starting the mic…".
## Emergencies: voice box shows the commands, not what it hears (V168)

The voice box used to print what the microphone heard ("Listening · heard ..."), which put anyone talking in the room, or the TV, on the screen during an emergency. Respond on Base44 never showed that. Now it just says "Listening… say “What’s next?”, “Go back” or “Repeat”". The heard words are still kept for the debug readout, not shown.
## Emergencies: plain help when voice can't work (V166)

Respond's voice commands use the browser's own speech recognition. In Chrome (the Chromebook) that sends the audio to Google's servers, so it needs the internet; on an iPhone or iPad Safari may do it on the device. When voice can't work (no internet, the microphone not allowed, no microphone), the voice box now says why in plain words and, step by step, what to do instead: the big What's Next and Go Back buttons, which always work. (V166 also said so up front whenever Chrome was offline; V167 took that out, because some Chrome versions recognize speech on the device and William's worked offline on Base44, so voice always tries and only a real failure is reported.) HOW IT WORKS has a new EMERGENCIES section, step by step, including that a Chromebook sends your voice to Google and that the buttons always work.
## Outside text stays text (V165)

The radio's station line and the TV's movie line were set as HTML. The station's place comes from Radio Browser, a public list anyone can edit, and the movie's details from the Internet Archive's public uploads, so a booby-trapped entry could in principle have slipped code onto the page. Both lines are now set as plain text. Everything else that shows outside text (scores, books, the TV guide, meals) already escaped it.
## New icon (V164)

The home-screen icon is now a bold black X on cream, the four arms reading as arrows pointing in (outside in), with the radio's amber power button glowing in the middle. It reads by brightness alone at any size. It came from a Gen X logo William liked, with the "GEN" taken out. The icon files carry ?v=164 so phones and Chromebooks fetch the new one; an icon already on a home screen may need removing and adding again to change.
## Books on the radio set (V162)

`books.js` adds a fourth button to the radio set, BOOKS, after RADIO, TV and SPORTS: free audiobooks from LibriVox, books old enough to be free, read aloud by volunteers and kept on the Internet Archive (the same place the TV's movies come from). No account, no ads. Five shelves (MYSTERY, ADVENTURE, CLASSICS, WESTERNS, SCRIPTURE) list the most-listened LibriVox recordings by authors on that shelf; tap a book and it plays chapter by chapter, with ◀◀ CHAPTER and CHAPTER ▶▶ to skip (since V163 the display shows each LibriVox file's own name, like "Chapter 05: The Problem" or "Preface", plus TRACK 3 OF 15, because the files don't line up one-to-one with chapters) and a tap on the bar to jump within a chapter. It remembers the book, chapter and spot, so it picks up where you left off, and it keeps playing with the set tucked away or the screen dark (lock-screen controls work). Starting a book turns the radio and TV off; starting either of those pauses the book. On phones the set's top buttons are a little smaller now so RADIO, TV, SPORTS and BOOKS fit on one row.
## "Clear" that wasn't (V161)

The airport's automatic weather station can only see clouds up to 12,000 feet. When it sees none that low it reports "CLR", which NOAA turns into "Clear", even under a solid deck of high cloud. On Dec 1 the weather station said CLEAR at dusk with NOAA's cloud cover at 71%, and Home showed a starry sky. Now a "clear" that comes only from that automatic CLR (no cloud layer reported, nothing falling) gives way to NOAA's cloud cover for this hour: 38% and up is Partly Cloudy, 63% Mostly Cloudy, 88% Cloudy. Both the weather station's words and icon and Home's sky follow it. A station that reports a real cloud layer, or a person's "sky clear", still decides as before.
## Use it on an iPad

1. Open `index.html` in Safari (or the GitHub Pages link, if Pages is turned on for this repo).
2. Tap **Share → Add to Home Screen**. Opened from the home screen it runs full screen, with no browser bars.
3. Tap once to go full screen when running in Safari. It asks the iPad to keep the screen awake while it's showing; if the screen still dims, set **Settings → Display & Brightness → Auto-Lock** to Never while it runs.

The home-screen icon is William's amber code face (`apple-touch-icon.png` for the iPad, V73). Since V91 there's also `manifest.webmanifest` with 192 and 512 px versions (`icon-192.png`, `icon-512.png`, cut square from the original picture) marked as maskable, so a Chromebook or Android phone fills its round or rounded icon with the face edge to edge instead of putting a small picture on a white circle. An icon only updates when the app is installed again: remove it and add it again.

## Adjusting it

Everything is in `index.html`:

- **Colors:** the `--ice` (blue), `--leaf` (green), `--amber` (rich amber, V95: about a quarter of the streams, drawn in a heavier weight so they read thicker), `--ember` (red, used only by the tree), `--frost` (white) and `--halo` (the star's glow) values at the top of the style block.
- **Tree:** `buildTree()` sets its size and position; the star pulses in `draw()`.
- **Color mix:** `colorFor()` and `nextColor()`: mostly blue and green, white now and then.
- **Speed:** the `speed:` line in `makeStream()` sets each column's base speed. `nextPhase()` drifts the whole field between slow and fast at random, with an occasional short rush.
- **Density:** the `size =` line in `resize()` (smaller characters, more columns) and the number of `makeStream` calls per column.

It honors the device's Reduce Motion setting by running slower.

## Sound credit

The toot when the radar line catches Santa is the last 0.6 seconds of "fart01" by brassoletto on Freesound (freesound.org, sound 454562).

## Opens on Home (V94)

The app opens on **Home**, the house scene (`winter.js`; the code still calls it Winter), not the screensaver. From Home: one swipe right for the screensaver, one swipe left for the weather station, two for Kitchen, so nothing is more than two swipes away. The labels at the bottom say HOME and SCREENSAVER now instead of WINTER and CODE RAIN. The one exception is Christmas Eve, when it opens on the Christmas display so Santa's radar is up first.

## Winter scene

Swipe left on the Christmas display for the Winter scene; swipe right to go back (arrow keys on a computer). It's in `winter.js`: a landscape with a house, lit windows and a chimney that always smokes, matched to today's NOAA forecast for Happy Valley, PA (api.weather.gov, refreshed hourly):

- **Day or night** from the real sunrise and sunset for Happy Valley (since V46), with the sky brightening over the hour around sunrise and dimming over the hour around sunset: sun and blue sky by day, moon and stars by night.
- **Sky** from the forecast words: clear, partly cloudy, cloudy or fog.
- **Ground fog** (since V147) when the words in use say fog or mist, also with rain falling: a soft bank along the fields, around the house and trees, thinning upward into clear air.
- **Rain, snow or a mix** falling: since V44 from the nearest NOAA station's current conditions when it has a reading from the last 2 hours (so it shows what is really coming down), otherwise from the forecast; snow comes down light, moderate or heavy by the forecast rate (under 0.1, 0.1 to 0.5, over 0.5 inches an hour).
- **Ground** is white when snow is in today's forecast and piles up while it falls (depth set by today's total); otherwise it's bare, and leftover snow melts away slowly.
- **Tap** for a three-day forecast box to the left of the house (day, forecast with a weather icon, high and low, chance of precipitation); tap again to close. Taps on Winter make no sound.
- **Weather alerts** from NOAA for Happy Valley (checked every 10 minutes) show as a red banner across the top: tap it for the details (the page stays up, even if you swipe away and back, until you tap its ✕, V104), swipe the banner sideways to dismiss the alert. A dismissed alert stays away; a new one shows. Preview with `?alert`.
- **Upcoming snow** is still previewed: if snow is due in the next two days, clouds gather in its last 12 hours. (Before V147 a line of NOAA words at the top also said when and about how much; that line is gone.)

Preview any weather with `?wx=sunny`, `partly`, `cloudy`, `fog`, `drizzle-fog`, `rain`, `mix`, `snow-light`, `snow`, `snow-heavy` or `coming`, plus `&time=day` or `&time=night`. The thresholds are at the top of `winter.js`.

## What the weather is doing right now (V58)

`wxnow.js` reads the last several readings from up to 5 nearby NOAA stations and takes the newest from the last 2 hours. When NOAA leaves a reading's words blank, it builds them from what the station measured: what is falling, and the cloud layers (clear, few, scattered, broken, overcast). Winter and Details both use it. When no station reading is available and the forecast only says a chance, Winter shows clouds but nothing falling. When the words say clear (Clear, Mostly Clear, Mostly Sunny), no clouds are drawn; only "Partly" draws a few (V59).

## Alert over the radio (V123)

The radio and TV set covers the scene with a dark backdrop, which hid the red alert banner (it only showed faintly through). Now, while the set is open, the alert shows on top of it across the top of the screen (`radioalert.js`), and the set moves down to make room. Tap it and the set tucks away and the alert's page opens on Home. When the set fades after 30 seconds, the strip fades with it, and the first touch brings both back.

## Alert chime (V103)

When a new NOAA alert comes in, a short, soft three-note chime plays once (`alertchime.js`), so you look over at the red banner; a severe warning chimes twice; a tornado warning, tsunami warning, extreme wind warning, flash flood or tornado emergency, or anything NOAA rates Extreme sounds the Emergency Alert System attention tone (853 and 960 Hz together) for 5 seconds instead, day or night (V104). The same alert never chimes again, even when NOAA updates it, and a dismissed one stays quiet. A reworded reissue of the same alert doesn't chime, but the banner says UPDATED until the alert page is opened again (V106). From 10 PM to 7 AM only severe or extreme warnings make a sound; advisories and watches wait silently on the banner. Menu → ALERT SOUND turns it on or off (turning it on plays a sample). The iPad only allows sound after the app has been touched once since it opened, so an alert that arrives before that chimes at the first touch.

## The farm (V112)

`farm.js` grows things on the real calendar. **A kitchen garden** in the front yard, five rows: tilled in April a few rows at a time (he's out with a hoe), planted after the last frost in mid-May, growing through July, full with red and yellow in August and September, picked and pulled by mid-October, bare in winter. In season the person goes out to the garden too: with a hoe in April, in summer to the well for water and then down the rows, in the fall with a basket. **Field corn** stands behind the place all the way across, feed corn for the stock: planted early May, taller than a man by late July with tassels and ears, tan by mid-October and left standing to dry, the way the fields around Happy Valley are. The field is a solid wall you can't see through, and from mid-October it dies back (V113; further since V114, fully dead by mid-November: shorter, darker, bent further over, about a quarter broken, leaves falling off): the stalks shrink and go gray-brown, lean and bend over at the top, some broken partway down, the leaves hanging. It's drawn once into an off-screen picture and reused, since it only changes with the day, the light and the harvest. Harvest (V119) starts December 7th (V120: he leaves the corn standing to dry first) and goes very slowly, sunup to sundown: he works the field in passes back and forth, one tractor length an hour, so you have to look away for an hour to see he's moved. Each pass thins the standing corn a little and leaves stubble behind; the whole field takes about 200 hours of working daylight, three weeks or more, into the new year. He doesn't work while it's raining or snowing or the wind is up (any wind alert, or wind, breezy or gusts in today's forecast), and that time doesn't count; hours the app wasn't open count as worked if the sun was up. He's on the tractor while it's out, so no other chores then. The tractor is an old red one with him on the seat at the wheel, pulling an open wooden wagon that fills with ears across each pass. From mid-October until harvest he also walks out now and then to feel the ears and see if they're dry enough. Stubble through winter, worked under in late April. Dates move a few days earlier per degree south. Preview any date with `?farm=2026-07-20` (add `&farmhour=11`).

The horses graze the way horses do (V112): head down nearly all the time; every half minute to a minute and a half one slowly raises its head over a couple of seconds, looks around a while, and slowly lowers it again. There's a herd of 2 to 4 horses (V117), usually including a white one, with the run of a long paddock that goes well off the right edge of the picture, so who's in view is random: none, one or two, different ones at different times, wandering in and out slowly, grazing, heads coming up now and then. When he comes out to feed them, they come over and stand together near him. The paddock fence has a top rail in front now too, three rails high (V115). The horses have manes (V116): a neat, well-groomed band along the top of the neck with fine combed lines lying back, and a short forelock; silver-gray on the white horse, near black on the others.

## Shooting stars, and the year's meteor showers (V159)

Now and then a shooting star crosses the night sky over the house (`meteors.js`): a quick, thin streak that fades in and out in well under a second, and nothing more.

- **Clear nights only.** NOAA's words have to say clear, with nothing falling and no fog, and it has to be dark enough for stars. Partly cloudy, cloudy, rain, snow, fog, daytime, or the forecast still loading: none.
- **Rare.** On an ordinary clear night, about one every three nights' worth of dark (`SPORADIC_PER_HOUR`).
- **The meteor showers are built in**, with the International Meteor Organization's dates: the Quadrantids (Jan 3–4), Lyrids (Apr 21–22), Eta Aquariids (May 5–6), Southern Delta Aquariids and Alpha Capricornids (late July), Perseids (Aug 12–13), Draconids (Oct 8–9), Orionids (Oct 21–22), Southern and Northern Taurids (early and mid November), Leonids (Nov 16–17), Geminids (Dec 13–14) and Ursids (Dec 21–22). While one is active it adds meteors on top of the ordinary ones, rising to its peak night and falling away after, in proportion to its strength. The Geminids and the Perseids bring the most, about one every two to three hours at their peaks. A shower only counts while its radiant is up, more the higher it is, so the Perseids pick up after midnight and the Geminids are good from mid evening. Shower meteors fly away from their radiant, the way the real ones do. A bright moon high up hides some.
- **Never on the house.** Shooting stars draw behind the house and stay out of a margin around the roof, the chimney and the walls.

To see them without waiting, add `?wx=sunny&time=night&meteors=often` (one every few seconds). Add `?meteordate=2026-12-14T02:00` to make the calendar act as if it were that moment. `Meteors.rate()` in the console gives the current rate and what makes it up.

## Stars kept off the roof (V159)

On a Chromebook, stars could look like they were shining through the roof. The roof was always drawn over the stars, but at night it's nearly the sky's own color, and on a screen with less contrast its edge disappears, so a star just above the roof line looked like it was on it. Stars (and shooting stars) now keep a clear margin around the roof, the chimney and the walls (`houseOutline` in `winter.js`).

## Every script loads fresh with a new version (V160)

On V159, William's Chromebook showed V159 in the menu and a clear night sky with `?wx=sunny&time=night&meteors=often`, but no shooting stars. The live site drew them fine in testing (8 in 20 seconds in Chrome). The likely cause: GitHub Pages tells browsers to keep each file for 10 minutes (`max-age=600`), and an address with a new `?` part loads a fresh `index.html` (so the menu says the new version) while `winter.js` can still come from the browser's copy of the old version, which never asks for shooting stars. Every `<script>` in `index.html` now ends in `?v=160`, so a new `index.html` always pulls the matching scripts. **When the version goes up, change the `?v=` number on the script lines too** (one find-and-replace), along with the hint line.

## Volume on the radio set (V152)

The three orange lines on the radio set's top bar, between SPORTS and the minimize bar, are now the volume (`radio.js`): a round amber knob on the lines, with small amber notches above and below that light up to the level. Drag it or tap where you want it (touch on iPad and iPhone, mouse on a Chromebook; arrow keys work too). A drag on it never swipes the set closed or moves the scenes. On a phone it gets its own row under the buttons, since there's no room beside them. The level is kept on the device (`risingcode_volume`).

What it controls:
- **Radio stream.** On a Chromebook, Mac, PC or Android, the browser sets the stream's volume directly. iPhones and iPads ignore that, so there, below full, the stream plays through the page's own Web Audio mixer with a volume step (a GainNode). That needs the station to allow it (CORS); most do. A station that doesn't, or an HLS (.m3u8) stream, plays at the device's own volume, the knob's lit part dims, and the set says so. At full volume an iPhone or iPad plays every stream the old direct way, so the lock-screen playing is unchanged for anyone who never turns it down. Turning it below full while a station is playing directly on an iPhone or iPad moves it onto the mixer when you let go, with a second of tuning in.
- **The hiss between stations** and **the screensaver's Santa sounds** follow the knob everywhere.
- **The TV** can't: the movie plays in the Internet Archive's own player in a frame from archive.org, and a page can't reach inside another site's player. With the TV showing, the knob dims and a tap says to use the device's volume buttons.
- **Weather alert chimes** stay at full on purpose.

Add `?volroute=gain` to the address to try the iPhone/iPad mixer path on a computer.

## Sports on the radio set (V135, the Arena Pulse way since V139)

`scores.js` adds a third button to the radio set, SPORTS, next to RADIO and TV: like flipping the radio over to the ballgame. It shows today's games straight from ESPN's scoreboard, one league at a time (NFL, MLB, NBA, NHL, COLLEGE FB, COLLEGE BB; the last league picked is remembered), in the radio's glowing display: the score while it's on or when it's final (the team ahead is brighter, not a different color), or the start time before. Tap a game to open it on ESPN and follow it play by play. It refreshes every minute while a game is on. If ESPN can't be reached it says NO SIGNAL instead of guessing. (V135 to V138 had you pick your teams from ESPN's team list; that list wouldn't load in the browser, so V139 went back to the plain scoreboard, the way Arena Pulse does it.)

## Shield in the menu (V134, taken out in V137)

A SHIELD button near the top of the menu, under HOW IT WORKS, opens Shield (https://wandering-shield-guard-pro.base44.app/), William's separate consumer-protection app, in its own tab: check a contractor's license, a car by its VIN, and more. Handy on a phone at a car lot. Close the tab to come back. Taken back out in V137: Shield needs more work first.

## Radio and TV fit an iPhone (V133)

On an iPhone the radio and TV set was taller than the screen and the top of the TV was cut off. `phonefit.js` makes the buttons about half as tall and tightens the spacing on phone-width screens (under 560 pixels wide), so the whole set fits, TV picture included. The iPad and Chromebook are unchanged.

## Harder to pop up the radio by accident (V132)

On an iPhone, scrolling the kitchen's recipes kept bringing up the radio. The swipe up for the radio now has to be longer and straighter (at least 120 pixels, about a fifth of the screen), and on the Kitchen, when the recipes scroll, a swipe up only scrolls. Every other screen still brings up the radio.

## Weather station fits an iPhone browser (V131)

In Safari on an iPhone, the bottom of the weather station (the WIND AND GUSTS chart and the day names) sat under the browser's bottom bar. It now lays out in the part of the screen you can actually see. On a narrow screen the first NOON label is skipped so it doesn't print on top of NOW.

## Small alert tag on phones (V130)

On a phone, the full-width alert banner covered too much of the screen. Now a phone shows a small red tag at the top left with just the alert's name and when it ends, like WIND ADVISORY · 7 PM (the day too if it isn't today). Tap it for the whole alert, swipe it away as before. The iPad and Chromebook keep the full banner.

## Alert tag lower on iPhone, easier to swipe away (V141)

The app draws under the iPhone's status bar, so the alert tag sat up under the clock and the notch, and a swipe up there could pull down Notification Center instead. Now, on phone-width screens (under 700 pixels), the tag (and, until V147, the NOAA line above it) start below the status bar (the screen's own safe area, read from `env(safe-area-inset-top)`), and the tag is a little taller. Its touch area reaches 12 pixels past its edges, it follows your finger when you slide it, a 40 pixel slide is enough to send it away (60 elsewhere), and a shorter one lets it ease back. In Safari's own window, where there's no status bar to clear, it moves down only a few pixels. The iPad and Chromebook are unchanged.

## Calmer location button (V128, V129)

The ALLOW LOCATION button in the menu was an amber outline that looked like a warning, and it showed even when Happy Valley was picked on purpose. Now it's a plain button. It shows whenever the app isn't using where the iPad is, Happy Valley picked included, so anyone can tap it and say yes (V128 briefly hid it on Happy Valley; V129 put it back). And if the iPad never answers, as can happen in a Safari tab, the menu no longer says CHECKING… forever: after 30 seconds it shows Happy Valley, says the iPad didn't answer, and says where in Safari to allow it.

## Wind that moves (V125, V126)

On the weather station, the WIND AND GUSTS chart along the bottom is in motion: darker amber streaks ride along the wind line (amber since V126, to match the page; darker so they show by brightness, not color) and the gust dots stream left to right, forward in time, the gusts a little faster than the wind. The lines themselves still show the real forecast; only the pattern on them moves.

## Weather Station clears the iPhone's status bar (V144)

On an iPhone the top of the Weather Station page sat up under the clock and the notch, where it looked blurry. On a phone it now starts below the status bar and notch. To make the room, each of the four NEXT 3 DAYS strips along the bottom is a little shorter (about 15 pixels each on a 390 × 844 iPhone); the temperature, wind, humidity and the small tiles under them keep their size. Everything still fits on one screen. iPad, Chromebook and Safari's own window (no notch to clear) are unchanged.

## Smoke that follows a strong wind (V140)

The chimney smoke now goes the way a strong wind is really blowing, from the nearest NOAA station's latest reading. Under 15 mph it's exactly the old smoke. Between 15 and 25 mph it eases over, and from 25 mph up it drifts downwind, a little lower and a bit faster the harder it blows (no faster past 40 mph). The puffs keep the same size and fade as before, so it looks the same through the radio; only the direction changes, and it turns slowly, never with a jump. The scene looks south, so a west wind sends the smoke left and an east wind sends it right. With no recent reading (none in the last 3 hours, or no direction), it's the old smoke. Preview: add `?wind` (a 30 mph west wind), `?wind=E`, `?wind=NW,25` or `?wind=90,35` to the address.

## Trees and corn in a strong wind (V142)

The same wind reading as the smoke now moves the trees and the corn, the same way the smoke goes (a west wind to the left, an east wind to the right). From about 25 mph sustained, the tops of the pines sway gently, a little more up to 50 mph; the low branches hardly move. From about 32 mph the standing corn leans and sways a little downwind, more up to 60 mph; the stubble the harvest has left doesn't move. When the station reports gusts of 32 mph or more, a gust crosses the scene now and then (every 4 to 15 seconds, more often the stronger they are), coming in from the side the wind blows from: it bends the tree tops and the corn further, then lets them settle back over a few seconds, up to full strength at 60 mph. A north or south wind bends nothing sideways; the sway alone shows it, a little smaller. No reading in the last 3 hours, no direction, or calm, and the trees and the corn are drawn exactly as before. Preview: `?wind=W,30` (30 mph from the west), `?wind=W,30,50` (with 50 mph gusts), `?wind=E,45,60`.

## Smoke in the wind (V124, taken back in V127)

V124 made the chimney smoke lean and stream with the real wind. It's back to the way it was before, since the old smoke looked nicer, especially through the radio when it fades.

## Door, and the corn at night (V122)

The front door is planks with a heavy beam across the middle and a big round black doorknob. The field corn stays visible at night, dimly, as if by moonlight and starlight, instead of going black.

## Oil lamps in the windows (V111, V121)

At night each window is lit by its own oil lamp. Since V121 they're back to full brightness with more life: each flame wanders on its own between about 85% and full, and every 10 to 30 seconds a draft makes one flutter for a second or two; on a windy day (a wind alert, or wind in today's forecast) the drafts come more often. Noticeable if you watch for a bit, easy to miss at a glance. (Before V111 both windows flickered together, fast; V111 made them so subtle they were hard to notice.)

## Location (V66)

The weather, alerts and daylight follow wherever the iPad is in the US (`place.js`). The first time, the iPad asks "Allow location?". If allowed, the spot is rounded to about half a mile, kept on the device, and only sent to NOAA (api.weather.gov) to get that place's weather. NOAA names the nearest town, and the screens say it ("NOAA · FRESNO · 3 DAYS" in the forecast box). It's checked again each time the app starts. If location isn't allowed, the spot is outside the US, or it can't tell, everything stays on Happy Valley, PA. Menu → LOCATION switches between **Where this iPad is** and **Happy Valley, PA**. Since V100 there's also an **ALLOW LOCATION** button at the top of that section whenever the app doesn't know where the iPad is: it asks the iPad again, and if the iPad still says no, the menu says where in Settings to turn it on. The clock and the Earth's day and night were already right anywhere. The Around Happy Valley events stay local.

V66 also fixed sunrise and sunset west of about Chicago: the sunset had come out as yesterday's, which would have left the Winter scene dark all afternoon in California.

## Sun and moon on their real paths (V68)

On the Winter scene the sun and the moon move across the sky where they really are, seen from this iPad's place (`skypath.js`). The scene faces south: they come up on the left (east), arc across, and go down on the right (west), behind the hills. The sun turns warmer near the horizon. The moon keeps its real phase, and shows pale in the daytime when it's up. Both fade behind cloud. The sun is accurate to about a hundredth of a degree and the moon to about half a degree, checked against PyEphem. The previews ?time=day and ?time=night keep the old fixed spot.

## g (V69)

William's own AI, g (go-grow-gain.base44.app), as a page of this app, one swipe left past Kitchen (`gpage.js`), so he can chat with g without leaving the screensaver. It only appears on an iPad where it was turned on: open the app once with `?g=on` at the end of the address (`?g=off` removes it). An app added to the home screen keeps its own storage, separate from Safari, so from inside the app: tap the word MENU at the top of the menu 5 times quickly to turn g on or off on that iPad (V71). g's chat stays behind g's own sign-in. Base44 won't let g be shown inside another page, and iPadOS won't let a link open a web app saved to the home screen, so since V72 the page is a launcher: ← Back, a big **OPEN g** button (opens g in Safari), and a reminder that swiping sideways along the bottom edge of the screen flips between g's home-screen app and Outside In once both are open.

## Life around the house (V77)

On the Winter scene, what really goes on outside a house in the Happy Valley woods, at the times it really happens (`wildlife.js`, following the Pennsylvania Game Commission). **Deer** cross in ones to fours, most at dawn and dusk, some at night, more in the fall rut; they stop to graze and flick a white tail. **Black bears** come by at dusk, dawn and night from April through October, stopping at the trash can; they den in mid to late November, so in late November one is rare, from late December to mid-March there are none, and a few wander in March. A **stray dog** trots by now and then in daylight. **Birds** cross by day: a few at a time, bigger flocks in migration (songbirds late April to mid-May and mid-August to October). **Canada geese** fly over in a V from late February to mid-April and September through December. A **jet** passes high overhead every half hour or so: a contrail by day if the sky is clear enough, blinking lights at night. Fewer come out in rain or snow, none in a downpour. Preview one with `?wild=deer`, `bear`, `dog`, `birds`, `geese` or `jet`.

## The homestead (V78)

The house now has a homestead around it (`homestead.js`). Left of the house, a **solar array of 16 panels** in two rows of eight on a ground rack. The scene looks south, and panels face south, so you see their backs: the gray backsheets, frames, junction boxes and legs. When it snows, snow really piles on the panels (a white cap on each one) and slides off as the sun comes out. The panels are **wired the way a ground mount really is** (V79): all 16 in one series string, each panel's + lead plugged into the next one's -, the two rows joined at the left end, so both ends of the string come out at the right end. Those two home-run wires drop down the last leg into a conduit that goes into the ground; the run is buried, and comes back up the house wall into a gray disconnect box. Beside it, a **stone well** with a roof, rope and bucket. Right of the trash can, an old split-rail **paddock** with a coop. Who is in it changes from day to day: horses, goats and hens (in by dark). They wander slowly.

**Someone lives there.** By day, every 20 to 70 minutes, a person in a red coat walks out to do one real job: clearing snow off the panels one by one with a long brush (when there's snow on them), checking the panels, drawing a bucket of water at the well and carrying it back, or bringing hay to the paddock (mostly early and late in the day). It's slow on purpose. Look away and look back, and they've moved on to the next panel or are in with the animals. Everyone goes in by dark. Preview an outing with `?homestead=work`.

## Radio (V80)

Swipe up from the middle of any scene and a radio comes up (`radio.js`); start the swipe mid-screen, not at the bottom edge, which belongs to the iPad. No genres, the way people really listen: pick a decade, **70s, 80s, 90s, 00s, 10s or 20s**, and the dial only tunes stations playing that decade's music. From November 15 to Epiphany (January 6) a seventh button, **XMAS**, tunes Christmas stations. The stations are real internet radio stations playing their own public streams, found through Radio Browser (radio-browser.info), a free community directory with no key and no bill; the station holds the license, the app just plays it. Only streams an iPad can play over https are used, most-liked first, English-speaking countries first, up to 14 per decade, and the lists are kept on the iPad for 12 hours. Drag the needle or tap ◀ ▶; between stations there's a soft, quiet hiss made on the iPad itself, and letting go settles onto the nearest station. A dead stream says NO SIGNAL; turn the dial. ⏻ turns it on and off; swipe down or tap the minimize bar (top right; V82, it was an ✕) and the radio tucks away and keeps playing over the scenes. It plays until it's turned off: on every scene, in Kitchen, under the night clock, and when the screen goes dark (V81). The station is announced to the iPad as what's playing, so its name shows on the lock screen with pause and next/previous-station buttons, which iPadOS treats as music to keep going; pause there turns the radio off. If something cuts it off (a call, another app taking the sound) it picks back up when you come back, if the radio is still on, and a stream that drops is retried a few times before NO SIGNAL. Closing the app itself stops it. The first-time guide now mentions the radio too. The dial window is lit from behind like an old tube radio's (`tubeglow.js`, V108): warm pools of light where three tubes sit behind the glass, dimmer between them and toward the ends, a faint flicker and a sheen on the glass; the tubes take a moment to warm up when it's turned on, and the window goes dark when it's off. Left alone for 30 seconds, the radio fades almost away so the scene shows through (`radiodim.js`, V107); one touch brings it back without pressing anything, except ⏻, which works on the first tap even while faded (V110; before, coming back from a locked screen, the first tap on ⏻ only woke the radio, so it seemed not to turn off). The lit dial doesn't fade (V109): it stays glowing, a little brighter, with a soft spill of light around the window, like a tube radio left on in a dark room. The TV side never fades. Starting the radio turns the TV off (V107), just as starting a movie turns the radio off. **NEWS/TALK** (V83; labeled NEWS/TALK since V84, because it's both: all-news stations, news/talk with local hosts and call-ins, public radio), on its own row with XMAS so the decade buttons stay full size: news and talk stations in the iPad's own state (Menu → LOCATION; Happy Valley by default), nearest first where the directory knows where a station is (within 60 miles shows LOCAL), so around Happy Valley the State College stations come before Pittsburgh or Philadelphia. At the end of the dial, a national pair, one from each side: Fox News and MSNBC, or Newsmax and CNN if those aren't in the directory. The pair only goes on together, never one side alone. How many local stations show up depends on which ones put their streams in the directory.

## TV (V85)

The set that comes up when you swipe up from the middle has two buttons at the top, **RADIO** and **TV** (`tv.js`). TV plays real full-length movies right in the app, from the Internet Archive (archive.org): free, no key, no bill, and it allows its films to play inside other apps. They're mostly public-domain classics, so the channels are **30s, 40s, 50s, 60s, 70s, CARTOONS and OLD TV** (the 70s channel, V87, is thin: only a few 70s films slipped into the public domain). For newer movies, three buttons under the channels, **TUBI, PLUTO TV and YOUTUBE** (V87), open those free-with-ads services in their own app if it's installed, or their site; close it and you're back in Rising Code. Each channel takes the 60 most-watched films and deals out 30 of them in a new order every day (V102), so the guide doesn't open on the same title at number 1 each day; the order holds all day. Lineups refresh every 6 hours (they used to be kept a day), so films the Archive adds or removes show up or drop off the same day; if the Archive can't be reached, the last lineup is used instead of NO SIGNAL. ◀ ▶ flips to the next movie, with a moment of snow between them. **☰ TV GUIDE** (`tvguide.js`, V101) brings up the whole lineup over the set, styled after the old cable listings channel (navy rows, white titles, a yellow ▶ on every row): channel tabs along the top, scroll with a finger, tap a row to tune to that movie, ✕ to close. What's playing is marked ON NOW. Tap ▶ on the picture to start it (the iPad won't start a movie with sound by itself). **FULL SCREEN** fills the iPad or Chromebook; a shrink button (arrows pointing in, top right; V86) brings it back to the TV set. On the iPad, which won't let a page put one part of itself full screen, the picture instead stretches over the whole screen (V92); in the home-screen app that looks the same, with the same shrink button. **OLD TV** is episodes of old 1950s–60s TV shows whose copyright lapsed. Picking a channel or a movie quiets the radio, so they never play over each other; ⏻ turns the TV off; minimizing the set leaves the movie going. The set remembers whether you were on RADIO or TV.

## Weather details

One more swipe left, past Winter (swipe right to go back). In `details.js`, laid out like a home weather station's indoor console: outdoor temperature with feels-like and today's high and low, a wind compass (arrowhead on the side the wind comes from) with speed and gusts, humidity and dew point, pressure with a rising/falling/steady arrow, today's rain chance, cloud cover, and sunrise and sunset, from the nearest NOAA station with a recent reading (falling back to this hour's forecast); then the next 72 hours hour by hour from the NOAA forecast grid in four strips on one time line: temperature and dew point; humidity, with the drying hours shaded (humidity under 50% and under a 20% chance of rain); chance of rain or snow; wind and gusts. Lines differ by style and brightness and are labeled. Preview with `?details-sample`.

The temperature and the weather icon never overlap: on a narrow tile (an iPad standing up) the number gets a little smaller to make room (V67). A station reading must be under 90 minutes old; the nearest of five stations with a fresh reading is used, and the reading line shows its age. If none is fresh, the page shows NOAA's forecast for this exact spot for this hour and says how old the newest station reading was (V74). Everything that was white on this page is amber (V60); at night the weather icon keeps its own colors, a silver moon in its real phase with its darker seas and the phase named under it, so a full moon doesn't read as a sun (V75): the readings, the words, the main graph line, the rain-chance bars, the wind arrow and the weather icon.

## Kitchen (V34)

One more swipe left past Weather Details (swipe right anywhere but the text box, or tap ← Back, to go back). In `kitchen.js`: **Use my ingredients**, one box and one button. Type what you have, comma separated, and tap Find meals for up to three ideas. Each says what of yours it uses, **⚠ ASSUMES you have** the pantry staples you didn't list (salt, pepper, oil, butter, flour, sugar, water, as the recipe needs), and **STILL NEEDS** anything else it lacks. There is no AI or server behind it: the ideas come from about 25 built-in recipes in `RECIPES` (add more there), so unusual ingredients may match nothing.

## Menu

Swipe down on any scene, Kitchen included, for the menu (it opens as soon as the drag is long enough; start the swipe below the top fifth of the screen, at least 120 px down, so it never fights the iPad's own pull-down from the top edge); swipe up or tap ✕ to close (on a computer, the down and up arrows or Escape). Nothing appears on the scenes themselves. In `menu.js`: **Sound** picks what plays when the radar catches Santa (same four as tapping the Christmas display), and **My corner** picks one personal wildcard for the household (poem of the day, what can I make?), remembered on the device. The wildcard pages are still to be built.

**Around Happy Valley (V33).** The menu lists upcoming local events from the YMCA of Centre County's events calendar (its public Events API, fetched when the menu opens and kept 15 minutes), each linking to its page, with the source named. This is the only local source a browser can read from this page: the local news sites block scripts or have no readable feed, and the school district's and county newspaper's sites gave none either (no CORS, or timed out). Local news would need a small proxy. If the YMCA call fails the menu says so and retries the next time it opens. Since V98 the section only shows when the app is on Happy Valley or the iPad is within about 60 miles of it; anywhere else (California, say) there's no events section, since the calendar is only Happy Valley's.

## Kitchen: TheMealDB

Under the built-in quick ideas, the Kitchen also searches TheMealDB (themealdb.com), a free recipe database (`mealdb.js`). The free key searches one ingredient at a time, so it searches each thing you typed (and the last word of phrases like "frozen peas"), ranks dishes by how many of your ingredients they use, and opens the top three: what of yours it uses, what pantry staples it assumes, what you'd still need, and the full steps under HOW TO MAKE IT, plus a video link when there is one. TheMealDB's free key is meant for personal projects.

The KITCHEN heading and the buttons (Find meals and Back) are amber, to match the weather station page (V63).

## Menu scrolling (V70)

Dragging up on the menu scrolls it. A swipe up only closes the menu when it was already scrolled all the way to the bottom as the finger went down, and it has to be a good long swipe. The ✕ button always closes it. Before this, any upward swipe closed the menu, so long sections like the verses couldn't be scrolled to.

## Night clock

In `nightclock.js`. During the hours picked in the menu (Off, 9 PM–6 AM by default, 10 PM–6 AM, or 11 PM–7 AM), any scene is covered by a big, dim clock on black with the date and the moon's phase. Tap it to use the app; after 5 minutes it goes back to the clock until morning. It drifts slightly each minute so nothing burns in. Preview with `?night`.

## First-time guide

In `firstrun.js`. The first time the app opens on a device it shows one line: **swipe down from the center of the screen for settings and instructions** (V93; it used to show every gesture at once). Swiping down right there opens the menu, with HOW THE APP WORKS at the top; a tap just closes it. It never shows again on that device. Preview with `?intro`.

## EMERGENCIES: Respond inside Outside In (V145)

**EMERGENCIES sits at the top of the menu** (swipe down from the center of any screen), centered between the word MENU and the ✕, just above HOW THE APP WORKS: the blue Star of Life on a white disc with the word EMERGENCIES beside it. Nothing shows for it on Home or any other screen. Tapping it slides the menu away and opens the full Respond app (durk00/respond) in this app's own code (`respond.js`), with no Base44, no login and no other site:

- **Terms first, every time:** Respond's terms of use, word for word, and nothing else opens until "Yes — I Understand and Accept" is tapped. "Not now" goes back to Outside In.
- **Then everything Respond does:** its home screen (EMERGENCY, "I'm not sure what's happening", Call 911, Local Health Alerts), the five categories and twenty situations, the Call 911 First screen, and the steps, read aloud, with Say "What's next?" / "Go back" / "Repeat" where the browser can listen and the same buttons on screen everywhere. ✕ Close (or Escape) goes back to the screen you were on, with the menu closed.
- **The protocols are Respond's, not rewritten:** `respond-data.js` is copied word for word from Respond's code. Respond's code still lists two protocols as DRAFT (Unresponsive but Breathing, and Child CPR). William, a former EMT, signed off on their wording as written on November 26, 2026, so they no longer carry a DRAFT tag here. To change a protocol, change it in Respond first, after responder review, then copy it again.
- **Why not a red cross:** a red cross on a white background is the Red Cross emblem, which U.S. law (18 U.S.C. 706) reserves for the American Red Cross and military medical services.

(The home screen shows V145 from this change.)

## Verses for the week

A My Corner choice (`verses.js`). Two or three King James verses picked for where the day falls in the Church year (Advent, Christmas, Lent, Holy Week, Easter season, Ordinary Time), changing each week, with their own passages on Christmas, Epiphany, Ash Wednesday, Palm Sunday, Good Friday, Easter, Pentecost, the Assumption, All Saints, the Immaculate Conception and Thanksgiving week. Easter and Advent are worked out for each year. The words come from bible-api.com (public-domain KJV) and are kept on the device; edit the passage lists at the top of `verses.js`.

## Screensaver choice

Menu → SCREENSAVER: **Auto** (the Christmas display from November 20 through January 6, plain code rain the rest of the year), **Christmas** all year, **Code rain**: the same rising blue, green and white code with no tree, star, Santa, radar or sounds; or **Earth** (`earth.js`): the globe drawn in rising code with real continents (a built-in 2-degree land map; oceans blue, land green, ice white), the real day and night line for the current date and time, a starfield and a thin atmosphere, turning in real time, once a day, seen from a spot fixed against the sun: the middle of the globe is always where it's about 4 in the afternoon, so day fills the left and evening and night come round on the right (V76; it used to turn once every 7 minutes). The Earth is flying through a dust cloud (`debris.js`): a haze of fine dust drifts past, and rocks big and small tumble across the screen in every direction, often in groups of 1 to 5, some coming straight at you and growing as they come. Most pass behind the globe; now and then a big one sweeps past in front. The night half stays readable under a deep blue glow, the blue marble at night (V61; blue instead of green since V64), with warm city lights shining where people actually live (`lights.js`, built from the GeoNames list of about 34,000 towns and cities over 15,000 people, added up in 1-degree squares). The lights fade in across the line between day and night. Ordinary cloud cover drifts over the globe (`clouds.js`, V65): made-up but cloud-like, cloudy in some places and clear in others, thicker in the stormy belts and thinner near 25 degrees, moving slowly east and changing shape, white by day and dim at night. Each rock is lit on the sun's side. Starcloud-1, the first data center in space (a 60 kg satellite carrying an NVIDIA H100, launched by SpaceX on November 2, 2025), circles the globe on its real orbit as a short white line with its name on top (`sat.js`, V62). It asks CelesTrak for the newest orbit twice a day (NORAD 66303) and falls back to the built-in orbit from November 24, 2026; checked against SGP4, it stays within about 10 km over a week. It hides when it passes behind the Earth. The rocks sit far off, and meteors streak across the sky: very quick, thin to thick, in any direction, sometimes a few at once. Remembered on the device.

## Portrait screensaver

Menu → SCREENSAVER → **Portrait** (`face.js`): an AI's face in amber code, drawn from the picture William chose (an amber circuit-and-binary face). The picture is built in as a small brightness map: it glows softly underneath, and every spot of it is a character of code, bright where the picture is bright. The picture fills the screen top to bottom in either orientation. Streams of small, very fast code rise through the face, and the head of each stream sparks white-gold as it climbs, like the nodes on the Christmas tree, with a stronger pop now and then. The eyes glow with the fastest-changing code. Behind the head, a second layer of thick code rises more slowly than the face, so the picture has depth. The face and the eyes each change pace at random (slow, steady, fast), holding each for 1 to 5 minutes. Outside the picture, dim dark-blue code moves very slowly.

## Alert page fits an iPhone, and long alerts scroll (V143)

The page that opens when you tap the alert banner sat too high on an iPhone: its ✕ was up under the clock and the notch, partly cut off, a long alert was simply cut short, and a drag on the page pulled down the menu. Now, on a phone, the page starts below the status bar and notch, a long alert name wraps clear of the ✕, and the footer clears the home bar. A long alert's text scrolls inside the page: drag it on a phone or iPad, or use the mouse wheel, trackpad or arrow keys on a Chromebook. It fades softly at the edges where there's more, with a thin bar showing where you are. While the page is open, a drag on it only scrolls: it never opens the menu or the radio and never changes screen; tap ✕ to close it as before. A short alert looks the same as before (on a phone it just sits lower). iPad and Chromebook layouts are unchanged. Preview a long one with `?alert=long` on the address. (The home-screen version line still reads V141; it should become V143 when this is merged.)

## The alert page's ✕ works on an older iPad (V144)

On a 2016 iPad, tapping ✕ on the alert page did nothing. The ✕ is drawn on the canvas, and the only thing that closed it was a "click" caught at the page level. iPad Safari doesn't turn a tap on a plain canvas into a click, so the tap never arrived (a mouse click on a Chromebook did). Now an invisible real button sits over the ✕, a little bigger than it, and closes the page on the touch itself; the swipe code also closes it when a tap starts and ends on the ✕, even if the finger wobbles a little. A drag that starts or ends on the ✕ still only scrolls a long alert. Closing with ✕ now also puts the alert away, the same as swiping the banner: it stays away until NOAA sends a new or updated alert. The `?alert` preview comes back after a reload. Nothing looks different.

## Look It Up: Shield's checks from public records, no AI (V146)

Menu → **SHIELD** (the white button at the bottom, since V148; it was **LOOK IT UP** in V146) opens `shield.html`, Shield's checks rebuilt with no AI model. It has four areas, and every result is either read from a public record, with its source named and linked, or a link that opens the source's own site (marked ↗). Nothing is rated, scored or guessed, and anything with no public source says "Not available here".

- **Restaurants:** type a name ("Brothers") or a kind of food ("pizza") and tap SCAN. It reads OpenStreetMap through the public Overpass API (no key), around the spot set in Menu → LOCATION, or "Use where I am now", within 5, 10 or 25 miles, nearest first. Each shows the address, hours, phone and website as listed, plus links to its reviews on Google Maps and Yelp, which this page doesn't read. A name search ignores apostrophes, so "brothers" finds "Brother's Pizza".
- **Vehicles:** a VIN (decoded by NHTSA vPIC) or year, make and model. It reads NHTSA's recalls, owner complaints (counted: crashes, fires, injuries, deaths, the most-named parts) and NCAP crash-test stars. Since V150 these read in plain English and link to NHTSA's own pages (see below). A car's value has no free public source, so it links to Kelley Blue Book, Edmunds and J.D. Power instead.
- **Contractors** and **Any business:** links only, with the search filled in where the site's address allows: the PA Attorney General's home improvement contractor registration, PA licensing (PALS), the PA business registry, the BBB, Google and Yelp reviews, and CFPB complaints. None of these lets a web page read its records (no free API, and the PA registries and BBB turn away scripted requests), so the page never shows a result from them.

Left out on purpose: Shield's AI-written business, car-price, contractor and restaurant "health score" results, and medical, contract review, daily intel and Farmers Report. (The home-screen version line isn't changed here, because other pull requests change it at the same time.)

## Home: fog on the ground, no NOAA words line, no hard line in the sky (V147)

- **No hard grey line at the top.** In rain or heavy overcast, the sky's top 12% was darkened by a solid strip, which left a straight grey edge about 70 pixels down on a Chromebook. It's now a soft fade from the top edge to nothing, about a fifth of the way down, with no edge.
- **Fog lies on the ground.** When NOAA's words say fog or mist (the nearest station's words now, or else the forecast), a soft fog lies along the fields, around the house and trees, and thins upward, with a few wide wisps drifting slowly. It used to show only for "fog" with nothing falling, so "Light Drizzle and Fog/Mist" showed no fog at all. Station readings with mist (BR) and no words now read "Mist", not "Haze". Haze and smoke don't bring fog. Preview with `?wx=fog` or `?wx=drizzle-fog`.
- **No NOAA words line.** The "NOAA · CENTRE HALL · NOW: ..." line at the top left of Home is gone on every device: the scene shows the weather. The words still drive the scene, the Weather Station and the forecast box. The alert banner (iPad, Chromebook) and the phone's alert tag move up into the space the line used; on an iPhone the tag still starts below the status bar.

## SHIELD button at the bottom of the menu (V148)

The way into the Shield page (`shield.html`) is now a white button at the very bottom of the menu, under MY CORNER: a blue shield mark, **SHIELD** in big letters and *Consumer Protection* in small letters under it. Dark text on white, so it stands out on the dark menu, and a full-width row about 76 px tall, so it's easy to hit on an iPad, an iPhone or a Chromebook. It replaces V146's separate LOOK IT UP section, so there is one way in. On an older iPad the button opens the page as the finger lifts, the same precaution as the alert ✕ (V144) and the radio bar (V145); a finger that slides more than about 30 px is a scroll and opens nothing. The Shield page's own title now reads SHIELD with Consumer Protection under it. Its four areas work exactly as before. EMERGENCIES stays at the top of the menu. (The home screen shows V148 from this change.)

## My Corner: Off and Verses for the week (V149)

MY CORNER now has two choices: **Off** and **Verses for the week**. The Poem of the day and What can I make? choices are gone. Both were placeholders marked COMING that showed nothing, so no other code used them. The Kitchen screen's meal tool (`kitchen.js`, two swipes left of Home, where you type what you have and get meal ideas) is a separate feature and is unchanged. A device that had one of the removed choices saved falls back to Off, shows no corner panel, and forgets the old pick. The SHIELD button stays under My Corner and EMERGENCIES stays at the top of the menu. (The home screen shows V149 from this change.)

## Shield: vehicle records in plain English (V150)

On the Shield page's VEHICLES area, the "record" links used to open NHTSA's raw API data, which reads like code. Now nothing links to the API, and the details show on the page in plain English, read straight from NHTSA's records (no AI, nothing added or scored):

- **Links go to NHTSA's pages for people:** "The (year make model) on NHTSA" opens `https://www.nhtsa.gov/vehicle/<year>/<make>/<model>`, NHTSA's own page for that car with each version's overall stars and its recalls, complaints and ratings. Each recall and each complaint has its own link, `https://www.nhtsa.gov/recalls?nhtsaId=<number>`, which opens that recall or complaint on NHTSA's site. A VIN points to NHTSA's recall page, where the VIN can be typed in to see whether that exact car has an unfixed recall.
- **Recalls:** the part in ordinary words, the recall number, the date it was announced and the maker, then **What's wrong**, **What can happen** and **The fix**, in NHTSA's own sentences. A "park it" or "park outside" warning shows in red when NHTSA lists one.
- **Owner complaints:** the totals (crashes, fires, injuries, deaths, the parts named most), then the complaints newest first: the date filed (and when it happened, if different), the part, whether a crash, fire, injury or death was reported, and the owner's own words. Ten show at first; **SHOW MORE** adds ten at a time.
- **Crash-test stars:** "Overall: 5 stars", "Front crash: 5 stars (driver 5 stars, passenger 4 stars)", "Side crash (front seat, rear seat)", "Side pole crash", "Rollover: 4 stars (rollover risk 11.8%)", the tip-over test result, and whether stability control and the warnings are standard. A rating NHTSA lists as "Not Rated" is left out; an overall rating that isn't there reads "Not rated".
- **A VIN** shows the body, engine, fuel, drive and where it was built as labeled lines.

Long text uses the iPad's and iPhone's own reading font so it's easier to read. Same kinds of code as the rest of the page, for older Safari. (The home screen shows V150 from this change.)


## Emergencies voice on iPhone: one tap, and the mic goes off when you leave (V151)

On a real iPhone, "What's next?" only worked after turning the mic off and on, and the mic indicator stayed on after leaving Emergencies. The cause: iPhone Safari can't listen and read aloud at the same time. Listening started as soon as a protocol opened, so when "Tap to hear the steps" read step 1, the listener went deaf: still on, hearing nothing, never ending (WebKit bug 317741). That tap didn't touch the listener, and a tap on the screen was ignored because the listener still said it was on. The mic toggle worked because it threw the old listener away and started a new one after the reading.

Now, on iPhone and iPad (`respond.js`): listening stops completely before each step is read and a brand-new listener starts when the reading ends, retrying a few times with growing waits; a tap on the step screen (not on a button) does what the mic toggle did; and the voice line says "Reading the step — listening starts when it's done" while it waits. On a Chromebook listening stays on during the reading, as before. Leaving Emergencies any way at all (Categories then ✕ Close, Not now, Escape, the menu, or the page hidden or switched away from, for example for a 911 call) stops the reading, aborts every listener and stops any mic stream, and nothing restarts by itself. After the page was hidden the step stays on screen, and listening comes back with a tap. The protocol words, the disclaimer and the buttons are unchanged. (The home screen shows V151 from this change.)
