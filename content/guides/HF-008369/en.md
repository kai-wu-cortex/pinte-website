---
topic_id: HF-008369
lang: en
slug: why-register-shift-hologram-placement-error-happens-film-label-facestock-narrow-web-co-0gwjhwv
status: published
cluster: troubleshooting
intent: troubleshooting
title: "Cold Foil Register Drifts After a Label Press Restart"
description: "Track signed offsets before and after a press stop. Use print references and web direction to separate a constant shift from accumulating register error."
primary_keyword: "Film label register drift"
related_products: ["DIGITAL"]
related_guides: ["uv-cold-foil-troubleshooting","hot-stamping-foil-substrate-compatibility-and-compliance"]
author: PINTE Technical Team
reviewer: PINTE Application Engineer
date_published: '2026-07-16'
date_modified: '2026-12-26'
hero_image: /images/guides/inline/narrow-web-cold-foil-label-printing-1200x675.webp
hero_alt: "Silver carrier and printed labels on a narrow-web line"
answer: "Do not centre the foil using a single label from the restart ramp. A fixed offset and a pitch mismatch can look alike on one repeat but need different corrections."
faqs:
  - question: "Does the whole job need a new plate?"
    answer: "Compare an adhesive-only proof to the print mark first. Recutting a correctly placed image will not stabilise a drifting web."
sources:
  - label: "UNIVACCO"
    title: "Narrow-web cold foil process notes"
    url: "https://www.univacco.com/narrow-web-cold-foil.htm"
  - label: "K Laser Technology"
    title: "Flexo cold foil troubleshooting"
    url: "https://coldfoil.com/2026/04/13/cold-foil-troubleshooting-for-flexo-printers/"
---

## Make a signed sequence

Keep an approved strip before the stop, the first repeats after restart and a stable-speed strip. Choose one print cross as zero. Record forward and backward errors with opposite signs, then do the same across the web. Always measure the transferred boundary, not a moving rainbow highlight.

## Use the shape of the drift

A stable offset warrants checking the station reference. A steadily increasing error warrants checking repeat settings and web stretch. A short excursion that recovers after acceleration calls for a review of the restart and tension records.

Final settings require a trial with the actual substrate, production press, approved artwork and target speed. [UV cold foil trial record (PDF)](/resources/uv-cold-foil-trial-en.pdf)

Related check: [Hologram Off Centre? Check the Glue Outline and Foil Motif](/en/guides/why-register-shift-hologram-placement-error-happens-film-label-facestock-narrow-web-co-1fums44/)
