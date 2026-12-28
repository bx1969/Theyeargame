# Retrospect art prompts

Generate each picture, save it in `art/` with the file name shown, and refresh the board. The game uses it automatically in place of the built-in drawing.

## Style block: paste at the end of every prompt

> Style: vintage commercial clip art remixed as an experimental punk-zine paper collage. Bold black ink outlines, coarse halftone dots, misregistered color printing, visible scissor-cut edges with a thin white paper border. Flat saturated color: tomato red, mustard yellow, hot pink, mint, cobalt blue, black. Strange, witty, surreal scale. No gradients, no 3D rendering, no photorealism, no text, no logos.

## Playing pieces (square, transparent, 360 x 360 or larger)

Saved as `art/piece-<name>.webp`: flamingo, toaster, cactus, fish, teapot, robot, gumball, gnome, scooter, pie, duck, bowling. Replace a file to change a piece. Names are at the top of `shared.js`.

> A sheet of 12 separate magazine cut-out objects in a neat grid, 4 across and 3 down, with wide empty space between them on a plain flat light gray background. Vintage halftone print, bold black ink, coarse dots, each with a thick white paper border and scissor-cut edges. One strong main color each, easy to recognize when tiny. No overlapping, no text, no logos.

## Category icons (square, transparent)

Saved as `art/cat-<name>.webp`: history, popculture, movies, television, fashion, sports, musicart, obituaries, today.

> A sheet of 9 separate magazine cut-out icons in a neat grid, 3 across and 3 down, with wide empty space between them on a plain flat light gray background. Vintage halftone print, bold black ink, coarse dots, each with a thick white paper border and scissor-cut edges. Simple bold shapes with one strong main color each, easy to recognize when tiny. In order: a bronze ancient Greek helmet; a hot pink pair of star-shaped sunglasses; a red striped popcorn bucket overflowing with popcorn; a teal retro television with rabbit-ear antennas; a purple high-heeled platform boot; an orange basketball wearing a gold crown; a yellow electric guitar crossed with a paintbrush; a gray marble angel statue holding a white lily; a blue tear-off wall calendar with a blank page and a curled corner. No overlapping, no text, no numbers, no logos, no real people.

## Collage behind the path: board-collage.jpg (5:4 landscape, 2000 x 1600)

The board builds its own collage from free Wikimedia pictures. Save your version under this name and it replaces the whole thing. This prompt is complete, so don't add the style block.

> A dense, chaotic wall-to-wall collage of cut-outs snipped from old magazines and newspapers, seen flat from directly above. Pop culture and everyday life from the 1920s to today, all mixed together in random order with no timeline: rotary phone, jukebox, lava lamp, moon rocket, disco ball, roller skate, cassette tape, boombox, boxy home computer, tailfin car, biplane, trumpet, movie projector, television with rabbit ears, hula hoop, platform shoe, puzzle cube, flip phone, floppy disk, vinyl record, sunglasses, giant eyes, laughing mouths, pointing hands. Between them, torn newspaper scraps with columns of blurred, unreadable text and blank headline strips. Jagged scissor edges, thin white paper borders, bits of tape, small drop shadows, coarse halftone dots, slightly misprinted ink. Some pieces in bright tomato red, mustard, hot pink, mint and cobalt, others in black and white or yellowed newsprint. Pieces overlap at odd angles and wildly different sizes, filling every inch evenly to the edges with no single focal point. No path, no board game spaces, no real people, no logos, no famous characters, no readable words or numbers.

The game draws the path, spaces and labels on top, so the art should not include them. The edges are trimmed a little on some screens.

## Board background: board-background.png (16:9, 1920 x 1080)

> A wide tabletop collage seen from above: torn paper layers in tomato red and deep red with coarse halftone dots. Small clip art scraps crowd only the outer edges: clocks, hands with scissors, moons, telephones, dice, eyeballs, wristwatches running backward. The scraps look newest on the left and older toward the right. The large center area is plain, low contrast and uncluttered so game spaces stay readable on top.

## Logo: board-logo.webp or board-logo.png (transparent PNG, about 1600 x 400)

Leave the "no text" part out of the style block for this one.

> The single word "RETROSPECT" spelled in ten separate letters cut from different magazines, each in a different typeface, paper color and size, slightly tilted and overlapping, with uneven scissor edges and small paper shadows. Transparent background. Spelling must be exactly R-E-T-R-O-S-P-E-C-T.

Image tools often misspell words. If yours does, skip this file: the game already draws a cut-out logo.

## Tips

- Make one piece you love first, then give it to the tool as a style reference for the rest.
- If your tool can't make transparent backgrounds, ask for plain white and run a background remover.
