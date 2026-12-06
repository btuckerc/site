# Glasswork: Ray-Traced Full-Frame Lens Emulation on iPhone — Tucker Craig

> Glasswork is a private iPhone app by Tucker Craig that re-renders photos as if shot on real full-frame lenses using Depth Pro 2 depth maps, ray-traced point-spread functions, and layered Metal rendering.

Canonical: https://btuckerc.dev/projects/glasswork

## Glasswork

A private iPhone app (TestFlight on iPhone 17 Pro, iOS 26) that re-renders a photo as if it had been shot on a real full-frame lens. Inspired by [a post from @1umsensor](https://x.com/1umsensor/status/2127771192794976368) showing the same idea.

- [code](https://github.com/btuckerc/glasswork)

Private TestFlight build · iPhone 17 Pro (iOS 26) · Export up to 12 MP

## Compare the renders

Each image below starts from the same iPhone 16 Pro photo, focused on the lamp post at 2.2 meters. Pick a lens, stop the Planar down from f/1.4 to f/4, or switch to the Depth Pro 2 depth map, then drag the divider or slider against the original.

![Glasswork render of the Bari street lamp through a ray-traced Zeiss Planar 50mm at f/1.4, keeping the lamp post sharp at 2.2 m while softening the foliage and stone facade behind it.](https://btuckerc.dev/media/glasswork/planar-50-f1.4-1200.jpg)

![Original iPhone 16 Pro photo (48 mm equivalent) of a dark metal three-globe street lamp in Bari at night, with green tree foliage and a tan stone building facade sharply in focus behind it.](https://btuckerc.dev/media/glasswork/original-1200.jpg)

Compare original and Planar 50mm f/1.4

Lens or depth view

**Zeiss Planar 50mm f/1.4**

Wide open at f/1.4, focused on the lamp post at 2.2 m. The foliage and stone facade fall into soft blur behind the sharp metal post.

- **Focus distance**: 2.2 m (lamp post)

- **Source camera**: iPhone 16 Pro, 48 mm equiv.

Photo: [“Lampadaire Lungomare Araldo Crollalanza, Bari”](https://commons.wikimedia.org/wiki/File:Lampadaire_Lungomare_Araldo_Crollalanza_-_Bari_(IT75)_-_2026-10-29_-_2.jpg) by Chabe01, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); renders are adaptations under the same licence. Shot on an iPhone 16 Pro, 48 mm equivalent.

## Why phone photos look like phone photos

A phone camera has a tiny sensor and a short physical focal length, so almost everything from a few feet away to the background lands in focus at once. In the original Bari shot above, the cast-iron lamp post, the tree behind it, and the stone windows across the street are all sharp together.

A full-frame lens pulls light through a much wider physical opening and several curved pieces of glass. Focus on a subject two meters away at f/1.4 and only a thin slice stays crisp; everything in front or behind spreads into distinct shapes that change across the frame and across colors of light.

## Step 1: Distance in meters from one photo

To know how out of focus each part of a flat picture should be, Glasswork first needs distances. It runs Apple's Depth Pro 2 (the B model) on the phone with Core ML to estimate the distance of every pixel in meters from the single photo.

The photo's EXIF focal length sets the metric scale, so the depth map is in real meters rather than arbitrary near-to-far numbers. On this photo (iPhone 16 Pro, 48 mm equivalent), that puts the lamp post at 2.2 m and separates it cleanly from the foliage, wall, and night sky behind it.

![Colorized Depth Pro 2 metric depth map of the Bari lamp post photo: bright green foreground lamp post, blue mid-ground tree and facade, dark purple sky.](https://btuckerc.dev/media/glasswork/depth-1200.jpg)

- **Bright green (foreground)**: The street lamp at 2.2 m, where virtual focus is locked.

- **Blue (background)**: The tree foliage and building facade behind the post, pushed further out of focus by longer focal lengths and wider apertures.

- **Dark purple (far distance)**: The open night sky behind the roof line.

Depth Pro 2 (B model) metric depth output from the single Bari photo, scaled with its 48 mm equivalent EXIF focal length.

## Step 2: Real lenses, traced ray by ray

Each lens in Glasswork comes from its patent or a published optical table, which lists the exact curvatures, spacings, and glass of every element. A ray tracer sends light through those surfaces and checks the math against each lens's published focal length (for example, tracing the Biotar to 58.04 mm against its 58.04 mm published figure).

| Lens | Aperture | Notes |
| --- | --- | --- |
| Zeiss Planar 50mm f/1.4 | f/1.4 (also shown at f/4) | Seven-element prescription traced from its published optical design. |
| Leica Summilux 35mm f/1.4 ASPH | f/1.4 | Wider 35mm focal length with gentler background separation at the same f-stop. |
| Nikon 85mm f/1.4D | f/1.4 | Longest focal length in the set, producing the deepest background blur. |
| Zeiss Biotar 58mm f/2 | f/2 | Ancestor of the swirly Helios 44; ray tracer matches its 58.04 mm published focal length. |

![Optical cross-section ray trace of the Zeiss Planar 50mm f/1.4 at f/1.4: cyan on-axis rays, yellow mid-field rays, and red edge-of-field rays bend through seven curved glass elements and a central aperture stop onto the sensor plane on the right.](https://btuckerc.dev/media/glasswork/planar-50-layout.png)

Ray trace of the Zeiss Planar 50mm f/1.4's seven glass elements and aperture stop, showing on-axis (cyan), mid-field (yellow), and edge-of-field (red) rays converging on the sensor.

From those ray traces, Glasswork computes each lens's point-spread function (PSF), the shape a single point of light turns into on the sensor. It does this for every aperture, amount of defocus, and position from the center of the frame to the corner, across 7 wavelengths of light. That is where lens character comes from:

- **Round discs wide open** near the center of the frame.
- **Cat's-eye shapes toward the corners** caused by mechanical vignetting inside the lens barrel.
- **Hexagons when stopped down**, shaped by 6 aperture blades.
- **Soap-bubble rims** on one side of focus, where brightness collects along the outer ring.
- **Purple fringes in front of focus and green behind**, from secondary spectrum across the 7 traced wavelengths.

![Five-by-five point-spread function gallery for the Zeiss Planar 50mm at f/1.4. Columns move from frame center (H=0.00) to corner (H=1.00) and rows step through defocus (-2.40, -0.30, +0.00, +0.30, +2.40), showing round discs and soap-bubble rings at center, purple and green color fringes across focus, and cat's-eye clipping toward the corner.](https://btuckerc.dev/media/glasswork/planar-50-psf-f1.4.png)

Zeiss Planar 50mm f/1.4 PSF gallery: rows step across defocus (in front of focus through +0.00 to behind focus), and columns move from frame center (H=0.00) to corner (H=1.00). Notice the soap-bubble ring and purple/green fringes around focus, and the cat's-eye clipping at H=0.85 and H=1.00.

## Step 3: Layered rendering on Metal

With a depth map in meters and a PSF table for the chosen lens and aperture, Glasswork splits the photo into depth layers grouped by how blurred each part should be. Each layer is blurred with the lens's PSF on the GPU using Metal in linear light, so bright highlights keep their real energy instead of turning gray.

The blurred layers are composited back to front so closer objects blur cleanly over distant backgrounds rather than leaking the wrong way. The app supports two distance modes for placing the virtual full-frame camera:

### Real Dist

The virtual full-frame lens stands right where the phone stood. Switching from 35mm to 85mm changes defocus at that exact shooting distance.

### Equiv. Mag

The virtual camera steps back so the subject keeps its size in the frame, the way a photographer moves back when switching to a longer lens.

To verify that the GPU shader matches the underlying optical math, the Metal renderer is checked against a slow, simple CPU reference renderer on a real photo, staying within a mean difference under 3/255.

## Status and source

Glasswork is currently a private TestFlight build targeting iPhone 17 Pro on iOS 26, with exports up to 12 MP. On-device rendering speed has not been measured yet. Because Apple's Depth Pro 2 weights are research-only, the app is not headed for the App Store.

- [code on github](https://github.com/btuckerc/glasswork)

- [all projects](https://btuckerc.dev/projects)
