# Yesteryear

A party game: see an event, guess the year, and race back in time to the oldest player's birth year.

**Play:** https://bx1969.github.io/Theyeargame/

1. Open the link on the big screen and press **Turn on sound**. Keep that tab open and in front, because it runs the game.
   On a phone, tap **Host a new game**.
2. Players scan the QR code, or open `play.html` and type the room code.
3. Everyone enters a name, birth year and piece. Then press **Start the game**.

## Rules

| Guess | Move |
|---|---|
| Spot on | Forward 5 |
| 1-2 years off | Forward 2 |
| 3-5 years off | Forward 1 |
| 6-10 years off, or no guess | Stay put |
| More than 10 years off | Back 2 |

## Change it

- Questions: `questions.js`
- Check every question and picture: open `check.html` (spoilers)
- Scoring, timers and board length: top of `host.js`
- Decade pictures on the path: top of `track.js`
- Art: add pictures to `art/` using the names in `ART-PROMPTS.md`

Phones connect directly to the board's browser. PeerJS's free public service introduces them, and some networks block that kind of connection. "Happened Today" uses Wikipedia's On This Day feed, with a small built-in backup list.

Pictures load from Wikimedia Commons, and only freely licensed ones are used. Credits appear with each answer and on `credits.html`.

Includes PeerJS and qrcode-generator (both MIT license).
