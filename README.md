# Retrospect

A party game: see an event, guess the year, and race back in time to the oldest player's birth year.

**Play:** https://bx1969.github.io/Theyeargame/

1. Open the link on the big screen and press **Turn on sound**. Keep that tab open and in front, because it runs the game.
   On a phone, tap **Host a new game**.
2. Players scan the QR code, or open `play.html` and type the room code.
3. Everyone enters a name, birth year and piece. Then press **Start the game**.

The host can join in: press **I'm playing too**. Guesses are typed on the host's screen, so use this when nobody else can see it, such as a remote game where everyone uses **Show the board**.

Players can tap **Show the board** to see the board on their own phone. It moves along with the big screen, without sound.

## Rules

Everyone guesses the year, then picks how sure they are:

| Choice | Right | Wrong |
|---|---|---|
| Safe: within 10 years | Forward 2 | Stay put |
| Confident: within 5 years | Forward 3 | Back 1 |
| Bold: within 2 years | Forward 5 | Back 2 |
| Dead on: exact year | Forward 8 | Back 3 |

- The closest guess moves 1 extra space. Ties all get it.
- Time Warp spaces send you forward 3. Rewind spaces send you back 3.
- Land on another player and they slide back 1.
- Pieces move one player at a time, starting with whoever picked the category.
- First to space 50 wins. If two players finish in the same round, the closer guess wins.

## Change it

- Questions: `questions.js`
- Check every question and picture: open `check.html` (spoilers)
- Timers, board length and special spaces: top of `host.js`
- "How sure are you?" moves: top of `shared.js`
- Sounds: add MP3s to `sounds/` using the names in `SOUND-LIST.md`
- Collage behind the path: replace `art/board-collage.jpg`, or delete it to go back to the automatic Wikimedia collage
- Automatic collage pictures and headlines: top of `track.js`
- Art: add pictures to `art/` using the names in `ART-PROMPTS.md`

Phones connect directly to the board's browser. PeerJS's free public service introduces them, and some networks block that kind of connection. "Happened Today" uses Wikipedia's On This Day feed, with a small built-in backup list.

Pictures load from Wikimedia Commons, and only freely licensed ones are used. Credits appear with each answer and on `credits.html`.

Includes PeerJS and qrcode-generator (both MIT license).

Lettering uses 15 open-license fonts. Their licenses are in `fonts/LICENSES.txt`.
