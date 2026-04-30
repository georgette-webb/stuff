---
name: image-prompt
description: Crafts image-generation prompts that produce intentional-looking images instead of generic AI slop. Use when the user says "Midjourney prompt", "image prompt for", "art direction for an AI image", "Flux/Nano Banana/DALL-E prompt", or wants visual reference for a hero/cover/illustration. Composes subject, blocking, lens, light, mood, palette, style references.
when_to_use: user says "Midjourney", "image prompt", "Flux", "Nano Banana", "Sora image", "DALL-E", "art direction", "hero image", "illustration prompt", "cover image", "thumbnail image"
argument-hint: <what you want a picture of>
---

# image-prompt

A great prompt is half art direction, half curation. The model is the camera; you are the photographer + DP + colorist.

## The 7-axis prompt

A strong prompt addresses these axes, in this order. Skip an axis only if it's truly free-floating; otherwise the model fills in defaults that average toward "stock photo".

### 1. Medium / form
First word(s). Sets the entire visual style budget.

- `35mm film photograph`, `analog medium format`, `Polaroid SX-70`
- `oil painting`, `gouache`, `risograph print`, `etching`
- `pencil sketch`, `marker comp`, `watercolor study`
- `3D render in Blender`, `octane render`, `voxel art`
- `editorial illustration`, `vector illustration`, `flat illustration`
- `paper collage`, `mixed media`, `screen print`

If you don't pick, you get default-AI-illustration. Always pick.

### 2. Subject + action
Concrete and specific. **A noun doing a verb in a place.**

- ❌ `a woman` → ✅ `a woman in her 60s tying her sneaker on a bus stop bench`
- ❌ `a city` → ✅ `a wet Tokyo alley at 2am, neon reflecting in puddles`

Specificity = soul. Generic = slop.

### 3. Composition / blocking
Tell the model *how the frame is arranged*.

- `wide shot`, `medium close-up`, `extreme close-up`, `over-the-shoulder`
- `low angle`, `high angle`, `dutch angle`, `bird's eye`, `worm's eye`
- `subject lower-third right`, `centered`, `symmetrical`, `asymmetric negative space`
- `rule of thirds`, `leading lines from bottom-left`
- `foreground / midground / background` layers (define what's in each)

### 4. Lens / camera
Drives depth, distortion, intimacy.

- `35mm` — natural, classic
- `50mm` — what-the-eye-sees, portraiture
- `85mm` — flattering portrait, beautiful bokeh
- `24mm` — wide, mild distortion, "you're inside the scene"
- `12mm fisheye` — distorted, energetic
- `100mm macro` — tight detail, shallow depth
- `tilt-shift` — miniature feel
- aperture: `f/1.4` (dreamy bokeh) → `f/16` (everything sharp)

### 5. Light
Light is mood. Name the light source and its quality.

- `golden hour, warm low sun, long shadows`
- `overcast diffuse, even soft light, no shadows`
- `single bare bulb, hard top-down, deep shadow under chin`
- `window side-light at 9am, soft falloff`
- `moonlight + sodium streetlamp, mixed temperature`
- `dappled forest light, hot spots and cool shade`
- `neon signage as key light, cyan + magenta rim`
- `studio softbox key + rim, white seamless`

### 6. Color story
Don't say "vibrant" or "moody". Name colors.

- `palette: ochre, terracotta, deep teal — desaturated`
- `monochrome — warm sepia, no color`
- `high-contrast black and white, deep blacks`
- `pastel — pale pink, mint, butter yellow, dove gray`
- `single spot of red on a black-and-white frame`
- `cyan + amber complementary — the Hollywood blockbuster lookup`

### 7. Style references (use carefully)

Reference real working artists/photographers/films sparingly and ethically. Reference *eras and movements* freely. Reference *non-living* artists whose work is reasonable to invoke.

- `in the style of <movement>: bauhaus, art nouveau, ukiyo-e, dutch golden age`
- `referencing the cinematography of <era>: 70s New Hollywood, 90s Hong Kong action, 2000s mumblecore digital`
- `mood-board: Chris Ware comics, Wes Anderson centered framing, Saul Leiter color`

For commercial work: avoid naming living artists for image-gen — describe the *qualities* that make their work distinctive instead (Saul Leiter → "color photography through reflective surfaces, narrow color palette, layered foreground").

## Templates

### Hero image (landing page)

```
<medium>, <subject doing verb in place>,
<composition>, <lens + aperture>,
<light source + quality>,
palette: <3 colors>,
mood: <2 adjectives>,
<aspect ratio>, --ar 16:9
```

### Editorial illustration

```
editorial illustration, <subject>,
<composition + symbolic element>,
<color treatment — limited palette of N>,
<style reference — movement or era>,
flat shapes, <line weight>,
<aspect ratio>, --ar 4:5
```

### Product photograph

```
<medium: studio photograph / film / phone>,
<product> on <surface>,
<lens + aperture>,
<light setup: key + fill + rim, or single source>,
<background — color and texture>,
sharp focus on <part>, shallow depth elsewhere,
<aspect ratio>
```

### Character portrait

```
<medium>, <character: age, build, features that matter>,
<wardrobe: 3 specific items>,
<expression — verb, not adjective. "looking past camera" not "happy">,
<location implied by background>,
<lens — 50mm or 85mm for natural>,
<light — describe key>,
<color story>
```

## Negative prompts

Many tools support negative prompts. Use them to fight default-AI-aesthetic:

```
--no: blurry, oversaturated, plastic skin, extra fingers, distorted hands,
       generic AI art, deviantart, instagram filter, hdr fake,
       watermarks, text artifacts
```

For Midjourney: include `--no` flag; for Flux: list at the end.

## Tool-specific tweaks

| Tool | Style |
|---|---|
| Midjourney v7+ | Excellent at painterly, atmospheric, cinematic. Use `--style raw` for less default-stylization. `--ar` for aspect ratio. |
| Flux | Best for photorealism + text. Long natural-language prompts work better than tag-soup. |
| Nano Banana / Gemini Image | Great for editing existing images and faithful prompt following. Be specific. |
| DALL-E / GPT Image | Strong with text, weaker on photoreal. Wrap in conversational instruction. |
| Sora Image | Cinematic by default. Lean into composition + light language. |
| Stable Diffusion XL | Tag-soup still works. Mix natural language + comma-separated tags. |

## What not to do

- ❌ Don't ask for "stunning", "beautiful", "highly detailed", "8k", "trending on artstation". Empty calories.
- ❌ Don't list 12 famous artists. The model averages them into mush.
- ❌ Don't ask for "high quality" — you're not telling it anything.
- ❌ Don't expect text inside images to render reliably (Flux/Nano Banana excepted).
- ❌ Don't say "vibrant colors" or "moody" — name the colors and the mood.
- ❌ Don't use "photorealistic" as a magic word. Specify the camera/film/lens.
- ❌ Don't generate a portrait of a real, identifiable, living person without consent.
