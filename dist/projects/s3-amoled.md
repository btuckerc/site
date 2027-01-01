# What happens when you hand Pokémon to an AI? — Tucker Craig

> Technical notes inside omalo by Tucker Craig: a Pokémon Emerald battle handoff, verifying what an agent actually did, Route 102 navigation, and Grain corner physics.

Canonical: https://btuckerc.dev/projects/s3-amoled

## What happens when you hand Pokémon to an AI?

By [Tucker Craig](https://btuckerc.dev/about)

In 2017 I wrote a post for a class at Davidson about OpenAI’s Dota bot. Now I’m working on a little handheld that plays Pokémon Emerald. I wanted to see how much of a battle I could hand off to an AI and still be able to take over whenever I felt like it.

- [read my 2017 post on AI and Dota](https://tuckercraig.com/DIG101/the-future-of-ai-is-openai/)

Prototype · Waveshare ESP32-S3 touch AMOLED

## I asked it to win a battle

I picked Mudkip and asked Luna to beat the Zigzagoon. The battle controller on the handheld did the rest.

I can go right back to playing with the buttons.

- 1. My request
- 2. The battle
- 3. The result

Defeat the Zigzagoon

I left in the time it took Luna to answer. [download GIF](https://btuckerc.dev/media/s3-amoled/pokemon-agent-battle.gif)

about this capture

I replayed the request, Luna’s response, and the battle on a computer using the handheld’s interface. The clip is a screen capture, with no live mic input.

## What does the AI actually control?

The handheld runs Emerald. It sends a summary of the game over Wi-Fi, and the model picks from the actions the device supports. The code on the handheld figures out which buttons to press.

Speech transcription also uses Wi-Fi. The model can ask the device to try something, but it can still lose a battle.

### On the device

Pokémon Emerald Game state and local controllers

### Over Wi-Fi

Speech transcription Model calls

Game state → agent Supported actions → local controllers → game

Game state goes out over Wi-Fi. Local controllers handle the actual inputs.

## Which way across Route 102?

Sometimes I’d rather walk a few extra steps than fight another wild Pokémon.

Try changing the route below. You can prioritize fewer steps, less grass, or staying out of a trainer’s line of sight. The map shows the pathfinder’s plan.

Interactive Route 102 map loads as you scroll here.

## Did it actually catch anything?

Say I already have a Zigzagoon in storage. How do I know I caught another one?

I save a copy of my party and PC boxes before the battle. Once the game settles, I compare the two sets. There should be exactly one new Pokémon.

### Before

Party + PC boxes

Existing Pokémon

New target: not there yet

### After the game settles

Party + PC boxes

Existing Pokémon

+ New target: shows up once

Example state diff, not a recording of an actual catch.

## Sometimes I just want to ask a question

If I ask “Who’s in my party?” I don’t want the game to move at all. The handheld can read the answer straight out of memory without pressing a button.

### "Who's in my party?"

Reads the current game state.

No movement or battle inputs.

### "Win this battle."

Hands off to the local controllers.

Actually changes the game.

## How should Grain feel?

In Grain, you tilt the handheld to roll a seven-pixel fleck around. At that size even a small change in how it bounces is pretty noticeable.

The game updates the physics 240 times a second. The display refreshes separately.

Grain

Bounce off, then on (with simulated taps and tilt). [download GIF](https://btuckerc.dev/media/s3-amoled/grain-bounce-off-on-catch-v4.gif)

about this capture

I ran the game and its settings screen on a computer. Both runs start in the same spot with the same simulated tilt. The only setting I changed was bounce.

Look closer at the play area

Zoomed-in still from the same desktop capture. Scroll around to inspect the pixels.

![Enlarged Grain capture, including the play area and its controls.](https://btuckerc.dev/media/s3-amoled/grain-bounce-off-on-catch-v4-poster.png)

## Where does it go when it hits a corner?

The screen has rounded corners. The rectangle I’m drawing into doesn’t. If I let the fleck go all the way into a corner, I can lose sight of it.

I rounded the edges of the play area to match the screen. Try moving the fleck into the corner and turning off the collision boundary.

Explore the layers Framebuffer Visible screen Collision boundary Move toward the corner

Slide the fleck farther toward the corner, then try turning off the collision boundary.

Interactive diagram to show the idea, not exact hardware measurements or physics.

That's what I've been working through inside omalo. The main omalo page shows the whole device, including Grain, Pokémon, and the other firmware screens.

- [explore omalo](https://btuckerc.dev/projects/omalo)
Current limits and source

Goals can still fail, and I haven't proven out a full autonomous run of Pokémon Emerald. Each clip notes how it was captured, and the diagrams show the current design. I'll link the source here once it's ready to share.
