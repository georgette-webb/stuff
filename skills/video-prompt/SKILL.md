---
name: video-prompt
description: Crafts video-generation prompts for Sora, Veo, Runway, Kling, Hailuo and other video models. Use when the user says "Sora prompt", "Veo prompt", "Runway prompt", "video prompt", "AI video for", or wants directed-looking shots instead of slop. Composes shot, motion, camera movement, light, duration, and continuity.
when_to_use: user says "Sora", "Veo", "Runway", "Kling", "Hailuo", "video prompt", "AI video", "generate a clip", "video shot of", "B-roll for"
argument-hint: <what the shot is>
---

# video-prompt

Image-prompt + motion + time. The two extra axes (camera movement, scene tempo) are where most prompts lose direction.

## The video prompt skeleton

Address these in order:

1. **Shot type** — wide / medium / close-up / extreme close-up / two-shot / OTS
2. **Subject + action** — what's in frame doing what
3. **Camera movement** — locked / dolly / pan / tilt / handheld / drone / push-in / pull-out / orbit / crane
4. **Motion in scene** — what moves besides the camera (subject motion, environment, particles)
5. **Light** — same as image-prompt; matters more in video because temporal flicker is a tell
6. **Lens** — focal length + aperture
7. **Duration + tempo** — 3s / 5s / 8s; calm / kinetic / staccato
8. **Color story** — palette + grade
9. **Audio cue** (if generating with audio) — diegetic / score / silent

## Camera movement vocabulary

| Move | What it does |
|---|---|
| **Locked off** | No movement. Subject moves, frame doesn't. Calm, observational. |
| **Slow push-in** | Camera dollies forward. Building tension, intimacy. |
| **Slow pull-out** | Camera dollies back. Reveal, isolation. |
| **Pan left/right** | Pivot horizontally. Surveys a scene. |
| **Tilt up/down** | Pivot vertically. Reveals scale or ground. |
| **Handheld** | Subtle organic shake. Documentary, urgent. |
| **Steadicam tracking** | Smooth follow. Cinematic, purposeful. |
| **Drone / aerial** | High mobility. Reveal, geography. |
| **Crane up / down** | Vertical sweep. Drama, scale. |
| **Orbit** | Rotate around subject. Showcase, dynamic. |
| **Dolly zoom (vertigo)** | Push in while zooming out. Disorientation. Use sparingly. |
| **Whip pan** | Fast horizontal blur. Transition or energy beat. |
| **Static + zoom** | Camera doesn't move; lens zooms. Dated; use only for period look. |

Pick **one** move per shot. Combining ("dolly in *and* orbit *and* tilt up") makes models guess.

## Tempo

Two temporal scales matter:

- **Shot duration**: most models cap at 5–10 seconds. Don't try to fit 4 actions into 5 seconds — fit *one* action that fully resolves.
- **In-shot pacing**: how fast does the world move? "Snail crossing the frame in 5 seconds" reads contemplative; "rain hitting pavement at high frame rate, droplets bouncing" reads kinetic.

Match tempo to camera movement. A slow push-in with kinetic in-frame motion is "tense build." A handheld follow with calm subject motion is "documentary."

## Templates

### Cinematic narrative shot

```
<shot type>, <subject doing single action>,
<camera move — slow and named>,
<lens, e.g. 35mm anamorphic>,
<light: key source + quality + temperature>,
palette: <3 colors>,
duration <N>s,
<grade reference, e.g. "warm filmic, slight green in shadows">,
no zoom, no cuts, no morphs
```

### Product motion shot

```
medium close-up, <product> rotating slowly on <surface>,
locked-off camera,
50mm at f/2.8, shallow depth on logo,
soft single key from upper right, gentle fill,
white seamless background,
duration 5s,
no glitches, no morphing edges
```

### B-roll / atmospheric

```
<wide / medium>, <atmospheric subject>,
<slow camera move>,
<natural light — golden hour, overcast, etc.>,
<environmental motion: leaves, water, steam, dust>,
duration 6s,
locked focal length, no zooms
```

### Interview / talking head

(Most video models still struggle with sustained dialogue + lipsync. For talking-head content, generate the *cutaway* and use real recorded audio.)

```
medium close-up, person <doing physical action that doesn't require speech>,
locked-off camera at eye level,
85mm at f/2,
window light from camera-left, soft falloff,
neutral background, slight bokeh,
duration 4s,
subtle natural motion only — blinks, breath, micro-expressions,
no speaking, no lip movement
```

### Establishing / aerial

```
wide aerial shot, <location>,
slow drone push-in, descending altitude,
<time of day + light condition>,
<weather + atmospheric>,
duration 8s,
no helicopter shake, no rapid descent
```

## Continuity (multi-shot)

When you need 3+ shots that match:

1. Define the **world bible** in a 1-paragraph preamble — palette, time of day, weather, location, key wardrobe.
2. Reuse exact phrases across prompts ("warm tungsten interior", "rain-slick pavement").
3. Keep wardrobe and prop descriptions identical across shots.
4. If the model supports image-conditioning, generate a still first, then condition video on it.

## Tool-specific tweaks

| Tool | Notes |
|---|---|
| **Sora 2** | Excels at long takes (up to 20s), complex camera moves, physics. Lean into cinematic vocabulary. Audio support — describe diegetic sound. |
| **Veo 3** | Strong at realism, native audio, character continuity across shots. Use natural-language descriptions. |
| **Runway Gen-4** | Image-to-video is the strongest mode. Generate a still first, then animate. |
| **Kling 2** | Strong on motion fluidity. Tends to over-animate — request "subtle motion" if you want stillness. |
| **Hailuo / MiniMax** | Best for quick stylized clips. Shorter outputs. |
| **Pika** | Quick iteration, good for stylized loops. |

## What not to do

- ❌ Don't ask for "amazing cinematic 4k movie quality". The model has no idea what those words mean.
- ❌ Don't combine multiple camera movements in one shot. Pick one.
- ❌ Don't ask for >10 seconds in one prompt. Most models break or repeat.
- ❌ Don't ask for synced lip-syncing dialogue from a text prompt — generate cutaways and pair with real audio.
- ❌ Don't ask for text-on-screen rendering — it morphs.
- ❌ Don't promise the model "no morphing fingers" expecting it to deliver. Negative prompts help less in video.
- ❌ Don't try to fit a story into a single shot. Storyboard, generate per shot, edit.
- ❌ Don't reference living actors or directors by name when generating commercial work.

## Workflow tip

Generate **3 variants** per shot, pick one, *then* iterate. Don't fall in love with a single generation — the cost of one more swing is small.
