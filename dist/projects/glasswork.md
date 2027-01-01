# Glasswork: Ray-Traced Full-Frame Lens Emulation on iPhone — Tucker Craig

> Compare the same iPhone photo through four simulated lenses. Tucker Craig explains how he built Glasswork with Depth Pro 2, ray tracing, and Metal.

Canonical: https://btuckerc.dev/projects/glasswork

## Glasswork

By [Tucker Craig](https://btuckerc.dev/about)

I wanted to take a picture on my iPhone and see what it would’ve looked like through a few different full-frame lenses. I got the idea from [a post from @1umsensor](https://x.com/1umsensor/status/2127771192794976368).

- [code](https://github.com/btuckerc/glasswork)

Private TestFlight build · iPhone 17 Pro (iOS 26) · Export up to 12 MP

## Compare the renders

These all start with the same iPhone 16 Pro photo. Try switching the Planar from f/1.4 to f/4 and look at the leaves behind the lamp. Drag the divider to compare either one with the original.

![Glasswork render of the Bari street lamp through a ray-traced Zeiss Planar 50mm at f/1.4, keeping the lamp post sharp at 2.2 m while softening the foliage and stone facade behind it.](https://btuckerc.dev/media/glasswork/planar-50-f1.4-1200.jpg)

![Original iPhone 16 Pro photo (48 mm equivalent) of a dark metal three-globe street lamp in Bari at night, with green tree foliage and a tan stone building facade sharply in focus behind it.](https://btuckerc.dev/media/glasswork/original-1200.jpg)

Compare original and Planar 50mm f/1.4

Lens or depth view

**Zeiss Planar 50mm f/1.4**

At f/1.4, look at where the leaves meet the edge of the lamp post.

- **Focus distance**: 2.2 m (lamp post)

- **Source camera**: iPhone 16 Pro, 48 mm equiv.

Photo: [“Lampadaire Lungomare Araldo Crollalanza, Bari”](https://commons.wikimedia.org/wiki/File:Lampadaire_Lungomare_Araldo_Crollalanza_-_Bari_(IT75)_-_2026-10-29_-_2.jpg) by Chabe01, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); renders are adaptations under the same licence. Shot on an iPhone 16 Pro, 48 mm equivalent.

## Why phone photos look like phone photos

The thing that stands out to me in the original is how well you can see the windows across the street. The lamp, the tree, and the building are all pretty much in focus.

The iPhone’s small sensor and short focal length give it a lot of depth of field. With a 50mm lens at f/1.4 on a full-frame camera, you can focus on the lamp and lose most of the detail in those windows. I wanted to see how close I could get to that after the fact.

## Step 1: Distance in meters from one photo

First I need to know how far away the lamp is, and how much farther back the tree and the building are. I use Apple’s Depth Pro 2 (the B model) through Core ML to estimate that for every pixel on the phone.

I use the focal length in the photo’s EXIF data to get distances in meters. That puts the lamp about 2.2 meters away.

![Colorized Depth Pro 2 metric depth map of the Bari lamp post photo: bright green foreground lamp post, blue mid-ground tree and facade, dark purple sky.](https://btuckerc.dev/media/glasswork/depth-1200.jpg)

- **Bright green (foreground)**: The street lamp at 2.2 m, where virtual focus is locked.

- **Blue (background)**: The tree foliage and building facade behind the post, pushed further out of focus by longer focal lengths and wider apertures.

- **Dark purple (far distance)**: The open night sky behind the roof line.

I use the green lamp post as the focus point for all four lenses.

## Step 2: Real lenses, traced ray by ray

I used patents and published optical tables to get the curvature, spacing, and type of glass for each element. As a sanity check, I compared the focal lengths I got from tracing rays with the published numbers. For the Biotar I got 58.04 mm, exactly what the table lists.

| Lens | Aperture | Notes |
| --- | --- | --- |
| Zeiss Planar 50mm f/1.4 | f/1.4 (also shown at f/4) | Seven-element prescription traced from its published optical design. |
| Leica Summilux 35mm f/1.4 ASPH | f/1.4 | Wider 35mm focal length with gentler background separation at the same f-stop. |
| Nikon 85mm f/1.4D | f/1.4 | Longest focal length in the set, producing the deepest background blur. |
| Zeiss Biotar 58mm f/2 | f/2 | The design that inspired the Helios 44. |

![Optical cross-section ray trace of the Zeiss Planar 50mm f/1.4 at f/1.4: cyan on-axis rays, yellow mid-field rays, and red edge-of-field rays bend through seven curved glass elements and a central aperture stop onto the sensor plane on the right.](https://btuckerc.dev/media/glasswork/planar-50-layout.png)

Ray trace of the Zeiss Planar 50mm f/1.4's seven glass elements and aperture stop, showing on-axis (cyan), mid-field (yellow), and edge-of-field (red) rays converging on the sensor.

What does one little point of light look like through each lens? The shape it makes on the sensor is called the point-spread function, or PSF. I calculate it at seven wavelengths and vary the aperture, focus, and position in the frame.

- **Round discs wide open** near the center of the frame.
- **Cat's-eye shapes toward the corners** caused by mechanical vignetting inside the lens barrel.
- **Hexagons when stopped down**, shaped by 6 aperture blades.
- **Soap-bubble rims** on one side of focus, where brightness collects along the outer ring.
- **Purple fringes in front of focus and green behind**, from secondary spectrum across the 7 traced wavelengths.

![Five-by-five point-spread function gallery for the Zeiss Planar 50mm at f/1.4. Columns move from frame center (H=0.00) to corner (H=1.00) and rows step through defocus (-2.40, -0.30, +0.00, +0.30, +2.40), showing round discs and soap-bubble rings at center, purple and green color fringes across focus, and cat's-eye clipping toward the corner.](https://btuckerc.dev/media/glasswork/planar-50-psf-f1.4.png)

Read left to right to move from the center of the Planar to the corner. Read top to bottom to go from in front of the subject to behind it. The middle row is in focus.

## Step 3: Layered rendering on Metal

I split the photo into layers by distance and use Metal to blur each layer according to the lens. I do the math in linear light so the bright spots don’t turn gray.

I put the layers back together starting with the background and working toward the camera. There are two ways to compare lenses.

### Real Dist

Stay where you took the photo and switch lenses.

### Equiv. Mag

Move the camera back as the lens gets longer so the lamp stays the same size.

I also wrote a slower CPU version to check my work. Comparing the two renders of a real photo, I got a mean difference under 3/255.

## Status and source

I’m keeping Glasswork on private TestFlight because the Depth Pro 2 weights are for research only. I haven’t measured render times on the phone yet.

- [code on github](https://github.com/btuckerc/glasswork)

- [all projects](https://btuckerc.dev/projects)
