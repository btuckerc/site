# omalo: Pocket Companion Running ichr — Tucker Craig

> omalo is a pocket ESP32-S3 hardware companion by Tucker Craig running ichr. Play Pokémon Emerald yourself, or hand off goals to an AI.

Canonical: https://btuckerc.dev/projects/omalo

## omalo

a handheld running ichr

By [Tucker Craig](https://btuckerc.dev/about)

I wanted to play Pokémon Emerald on this little screen and be able to ask an AI to take over for a bit. I’m writing the firmware for it.

Prototype

- [technical notes](https://btuckerc.dev/projects/s3-amoled)

![A hand holds a small rounded device running Pokémon Emerald. The screen shows a queued 'Beat the game' goal and asks the player to continue, then say go.](https://btuckerc.dev/media/s3-amoled/device-in-hand-public.jpg)

Early prototype with a goal queued up.

omalo the handheld

ichr the software

omalo / ichr

## Pokémon Emerald on omalo

I picked Mudkip and asked Luna to beat the Zigzagoon. The handheld takes care of the button presses. I can take over again whenever I want.

Voice transcription and model calls go out over Wi-Fi.

- [how the handoff works](https://btuckerc.dev/projects/s3-amoled#handoff)

Defeat the Zigzagoon

I left in the time it took Luna to answer. [download GIF](https://btuckerc.dev/media/s3-amoled/pokemon-agent-battle.gif)

about this capture

I replayed the request, Luna’s response, and the battle on a computer using the handheld’s interface. The clip is a screen capture, with no live mic input.

## Grain

You tilt the handheld to move a seven-pixel dot around. Watch what happens when it hits the wall, first with bounce off and then with it on.

- [read the Grain notes](https://btuckerc.dev/projects/s3-amoled#grain)

Grain

Bounce off, then on (with simulated taps and tilt). [download GIF](https://btuckerc.dev/media/s3-amoled/grain-bounce-off-on-catch-v4.gif)

about this capture

I ran the game and its settings screen on a computer. Both runs start in the same spot with the same simulated tilt. The only setting I changed was bounce.

## What else runs on it?

I’ve also been working on chat, lists, and reminders. I’d like to open source ichr so other people can get it running on their own hardware.

- [![App launcher showing chat, profile, list, and remind.](https://btuckerc.dev/media/s3-amoled/app-launcher.png)](https://btuckerc.dev/media/s3-amoled/app-launcher.png)

Launcher

- [![Grain settings for bounce, surface, tilt, and calibration.](https://btuckerc.dev/media/s3-amoled/app-grain-controls.png)](https://btuckerc.dev/media/s3-amoled/app-grain-controls.png)

Grain controls

- [![A sample list item, milk, with remove and cancel controls.](https://btuckerc.dev/media/s3-amoled/app-list.png)](https://btuckerc.dev/media/s3-amoled/app-list.png)

Lists

- [![A sample chat reply demonstrating text layout on the small screen.](https://btuckerc.dev/media/s3-amoled/app-chat.png)](https://btuckerc.dev/media/s3-amoled/app-chat.png)

Chat

Firmware screens rendered on a computer with sample data. Click any screen to see it full size.

## How omalo got its name

I first wanted to call it talos, but that name was taken. Then came talo. I love oma projects like [Omarchy](https://omarchy.org/), so oma + talo became omalo.

### ichor → ichr

`ichr` is short for *ichor*. In the myth, that’s what ran through Talos’s bronze body. I liked the idea of keeping a little bit of the original name in the software. [More on ichor](https://www.greekmythology.com/Myths/Elements/Ichor/ichor.html).

first idea talo s → talo

the influence
- [Omarchy](https://omarchy.org/)
→ oma

oma talo

oma lo

## How it works

I wrote up how the handheld plays a battle, how I check that it caught a Pokémon, and why the dot in Grain can disappear in a corner.

- [read the technical notes](https://btuckerc.dev/projects/s3-amoled)
