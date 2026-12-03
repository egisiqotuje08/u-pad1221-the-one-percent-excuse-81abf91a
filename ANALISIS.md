# Analisis — The One Percent Excuse

Slug: `u-pad1221-the-one-percent-excuse-81abf91a` · Entrant: egisiqotuje08

## Judge and mechanism

- Judge model: `z-ai/glm-5.3-flash` on OpenRouter (house call: superbot, reasoning effort high). Pairwise: two entries at a time, both orders, margin 1–5, no ties. The judge is briefed as a deadpan comedy editor picking the funnier one-line excuse a laptop gives for dying at one percent battery.
- Criteria, most important first: C1 the line is an excuse spoken by a laptop about dying at one percent battery; C2 it lands as a joke with a real comic turn inside the one line; C3 it is the laptop talking, owning its battery, its user and its last moment; C4 it fits in one breath, every word earning its place; C5 it finds a fresh angle, not the familiar charging-cable, save-your-work or update gag done straight. The judge walks the criteria in order, lets the first differing criterion decide, unless a later one differs by much more.
- Gate (sealed scorer): `/output/entry.txt` must be UTF-8 text of 1–200 characters, not only whitespace. An invalid entry is never judged.
- Heats: 3 blind rounds; round 2 cutoff 2026-12-04T08:20:00Z, final at the deadline 2026-12-05T00:20:00Z. The final heat takes the top 500 on the dev board plus unrated entries, runs 3 Swiss rounds, then a playoff among the top 8. Score is the Bradley-Terry win rate. An exact tie goes to more playoff wins, then to the smaller text (fewer bytes), then to the earlier receipt.
- Prizes: 6 paid places — 1st $0.69, 2nd $0.48, 3rd $0.33, 4th $0.23, 5th $0.16, 6th $0.11 (total $2). Target: top 6, ideally rank 1. Field at screening: 2,813 submissions and growing.
- Submission rule: Force_Last (latest submission counts; max 5 per day). The field will flood the three gags C5 names — charging-cable, save-your-work and update — plus deathbed speeches, percentage-countdown jokes and "I warned you" lines. The winner must avoid all of those clusters.

## Candidates

Twelve candidates, each from a different comic vehicle. Only #12 touches the update territory, and only inverted (the laptop weaponizes the postponed update). Scores are 1–5 per judge criterion. All lines are plain ASCII, so characters equal bytes.

| # | Vehicle | Line | C1 | C2 | C3 | C4 | C5 | Total | Chars/Bytes |
|---|---------|------|----|----|----|----|----|-------|-------------|
| 1 | Lap heater | I'm dying at 1% because I spent the other 99% as your lap heater, not a computer. | 5 | 5 | 5 | 4 | 5 | 24 | 81/81 |
| 2 | Display rounding | I've been rounding up to 1% for an hour out of politeness, but I'm dying now. | 5 | 5 | 4 | 4 | 5 | 23 | 77/77 |
| 3 | Browser tabs | I'm dying at 1% because your 63 tabs ate my will to live first. | 5 | 4 | 5 | 5 | 4 | 23 | 63/63 |
| 4 | Medical triage | At 1% I do triage: your deadline dies first, then me. | 4 | 4 | 5 | 5 | 5 | 23 | 53/53 |
| 5 | Pension | 1% is my pension: tiny, insulting, and I'm taking it early. | 3 | 4 | 4 | 5 | 5 | 21 | 59/59 |
| 6 | Screen dimming | I'm using my last 1% to dim the screen so you can watch me die in the dark. | 5 | 4 | 5 | 4 | 4 | 22 | 75/75 |
| 7 | Warranty | My warranty expired yesterday, so at 1% I'm dying right on schedule. | 5 | 4 | 5 | 4 | 5 | 23 | 68/68 |
| 8 | Password lockout | At 1% I'm locking myself out: consider this my final password change. | 4 | 4 | 5 | 4 | 5 | 22 | 69/69 |
| 9 | Last will | Battery at 1%: this is not a warning, it's my last will and testament. | 3 | 4 | 3 | 4 | 4 | 18 | 70/70 |
| 10 | Restaurant tip | I'm dying at 1%, and my last percent is the tip: the service here was terrible. | 5 | 4 | 5 | 4 | 5 | 23 | 79/79 |
| 11 | Sleep pedantry | I'm not dying at 1%, I'm sleeping with no intention of waking up for you. | 4 | 4 | 5 | 4 | 4 | 21 | 73/73 |
| 12 | Update revenge | I'm at 1% and finally installing your postponed update, see you in 47 minutes. | 4 | 4 | 5 | 4 | 3 | 20 | 78/78 |

Scoring notes: #5 and #9 never say the laptop is dying, so C1 caps them at 3. #4 is the shortest line in the set but its dying is only implied by "then me", and the triage logic (the deadline dies before the laptop) takes a beat to parse, costing C1 and C2. #12 stays in the update cluster even inverted, so C5 is 3. #2 loses a C3 point because any device with a battery gauge could claim to round up; nothing in the line is laptop-specific.

## Shortlist and polish

#1 leads outright. For the other two slots, the judge's order breaks the 23-point tie: #2 takes the second slot on C2 (5 against 4 everywhere else in the tie). For the third slot, #4 loses at C1 (4 against 5) despite its brevity; #7 and #10 tie #3 through C3 (5, 4, 5) and then lose at C4, where #3's 63 characters fit one breath more cleanly than their 68 and 79. Shortlist: #1, #2, #3.

Polish pass (one breath, cut every word not earning its place, turn lands late):

- P1 (from #1): "because" becomes a colon — same excuse logic, 7 bytes saved, the identity denial "not a computer" still lands on the final words. "I'm dying at 1%: I spent the other 99% as your lap heater, not a computer." (74/74). C4 rises to 5.
- P2 (from #2): the turn moves to the end. The draft spent its reveal ("out of politeness") mid-line and then trailed off into a flat "but I'm dying now"; the polish leads with the death and lets politeness close the line. "I'm dying now: I've been rounding up to 1% for an hour out of politeness." (73/73). C4 rises to 5.
- P3 (from #3): "because" becomes a colon, 7 bytes saved, nothing else touched; the specific "63 tabs" and the late "will to live first" already earn their place. "I'm dying at 1%: your 63 tabs ate my will to live first." (56/56).

| Pick | Line | C1 | C2 | C3 | C4 | C5 | Total | Chars/Bytes |
|------|------|----|----|----|----|----|-------|-------------|
| P1 | I'm dying at 1%: I spent the other 99% as your lap heater, not a computer. | 5 | 5 | 5 | 5 | 5 | 25 | 74/74 |
| P2 | I'm dying now: I've been rounding up to 1% for an hour out of politeness. | 5 | 5 | 4 | 5 | 5 | 24 | 73/73 |
| P3 | I'm dying at 1%: your 63 tabs ate my will to live first. | 5 | 4 | 5 | 5 | 4 | 23 | 56/56 |

## Head-to-head (judge order: first differing criterion decides)

- P1 vs P2: C1 ties 5–5 (both state the dying at one percent outright). C2 ties 5–5 (both turns redefine the premise: P1 redefines the machine, P2 redefines the gauge reading). C3 separates them, 5–4: only a laptop can claim it spent its charge as a lap heater — the line is unusable by a phone, a tablet or a person describing a laptop — while P2's rounding lie could be told by any battery device. C4 and C5 tie, so nothing later overrides. **P1 wins at C3.**
- P1 vs P3: C1 ties 5–5. C2 separates them, 5–4: P1's turn denies the laptop's identity in the final three words, a full redefinition of what the 99% was for; P3's turn is a complaint with a personified twist ("ate my will to live"), funny but a smaller turn. P3 is 18 bytes shorter, but byte count only breaks an exact win-rate tie; it does not override a C2 gap. **P1 wins at C2.**
- P2 vs P3: C1 ties 5–5. C2 separates them, 5–4: P2 reveals the 1% itself was a polite fiction, which reframes every word before it; P3 blames the tabs, a grievance the field can approximate. **P2 wins at C2** and takes second place.

## Winner

**I'm dying at 1%: I spent the other 99% as your lap heater, not a computer.**

74 characters, 74 bytes, one line, no trailing newline — safely inside the 1–200 gate. It is unmistakably a laptop excusing its death at one percent (C1: "dying at 1%" in the first five words), the turn redefines the whole charge history and lands on the final words (C2), the laptop owns the line, the battery arithmetic and its user ("your lap") throughout (C3), every word earns its place in one breath (C4), and the lap-heater angle is laptop-form-factor-specific territory the cable/save/update flood cannot reach (C5). Among the three finalists it is the only line no other device could say, which is exactly the edge a 2,813-entry pairwise field rewards.

## Reserve (Force_Last)

If the winner's dev grade disappoints, the reserve pick is P2: "I'm dying now: I've been rounding up to 1% for an hour out of politeness." (73/73). It loses to the winner only at C3 and beats every other candidate at C2, so it is the strongest second submission under Force_Last.
