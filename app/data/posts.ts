export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  body: string
}

export const posts: Post[] = [
  {
    slug: 'blue-hour-at-the-bridge',
    title: 'Blue hour at the bridge',
    excerpt: 'How we got that Dames Point shot — timing, light, and one patient driver.',
    date: '2025-10-15',
    body: `That Dames Point shot wasn’t luck — it was a tight window and a lot of coordination.

**The setup**

We had about 25 minutes of useable blue hour. The bridge, the car, and the sky had to line up. We scouted the spot the day before and marked where the car needed to sit so the pillars framed the shot.

**Light and settings**

No flash. Just the last bit of daylight and the bridge lights coming on. I shot at f/2.8, ISO 800, and let the shutter drag a bit (1/30s) to get a hint of motion in the clouds. The car was static; the mood came from the sky and the water.

**What I’d do differently**

I’d add a single LED panel on the driver’s side next time — just a kiss of fill so the car doesn’t fall into shadow. Still happy with this one as a natural-light baseline.

*Behind the shot* is a short series on how select images were made. More soon.`,
  },
  {
    slug: 'morning-motors-and-coffee',
    title: 'Morning motors and coffee',
    excerpt: 'Why we show up before the sun for car events.',
    date: '2025-09-01',
    body: `Morning Motor Events has become a regular — and for good reason. The light at 6:30 a.m. is stupid good.

**Why early**

Most car events are midday. Harsh sun, flat light, blown highlights. We started showing up at dawn to get rollers and static shots before the crowd. The organizers were into it; now we’ve got a little window where the lot is full but the sun is still low.

**Gear and approach**

Sony body, 24–70 for most of it, and a CPL to kill reflections on glass and paint. For rollers we keep the rig simple: one car, one camera, one driver who can hold 35 mph. Communication is everything — a quick briefing and we get 3–4 useable passes.

**Takeaway**

If you’re shooting cars, find the golden hour. If the event doesn’t give it to you, create a separate “sunrise run” or “blue hour” add-on. Your portfolio will thank you.`,
  },
  {
    slug: 'how-to-get-your-dream-car-photographed-in-jacksonville',
    title: 'How to get your dream car photographed in Jacksonville',
    excerpt: 'People DM me the same questions, so here are the honest answers.',
    date: '2026-12-05',
    body: `People DM me the same questions, so here are the honest answers. This is just how I do things.

## What does a shoot cost?

**TL;DR:** Essential is $150, Signature is $650, Cinematic is $2,500.

Essential is $150 — a short session up to 1 hour with 15 edited photos. Signature is $650 — a half day up to 4 hours with 40 edited photos and a 60-second highlight film. Cinematic is $2,500 — full-day coverage with a complete edited gallery, a feature film, and social cuts. Travel outside Jacksonville is quoted up front.

## How do rollers work?

**TL;DR:** You drive, I shoot from the chase car.

One car, one camera, one driver holding a steady 35 mph — we get 3–4 usable passes. Rollers are part of the motion work: Signature includes a 60-second highlight film, and Cinematic includes a feature film and social cuts.

## What should I bring?

**TL;DR:** Bring it clean.

A wash plus a wipe of glass and wheels is enough to start. If rollers are planned, come with a comfortable amount of fuel. Location and light do the rest — you don’t need a studio.

## Where in Jacksonville do we shoot?

**TL;DR:** Wherever the light is right for your ride.

Dames Point, downtown Jacksonville, Jacksonville Beach, local boat-ramp and sunrise meets, and Caffeine & Octane Jacksonville. Location is chosen for the ride and the light. If you have a spot in mind, tell me — travel across the First Coast is quoted up front.

## How long until I get my photos?

**TL;DR:** Galleries in 5 days, films in 10 days.

Edited galleries are typically delivered within 5 days, and films within 10 days, as a high-resolution Pixieset gallery. Raw files are not included.

## What if it rains?

**TL;DR:** We reschedule free if severe weather makes it impossible.

Shoots go ahead rain or shine where it is safe to do so. If severe weather makes the shoot impossible, the date is rescheduled free of charge.

Missed anything? DM me on Instagram or email me and I’ll answer it and add it here.`,
  },
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}
