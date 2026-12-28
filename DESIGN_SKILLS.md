# Design skills reference

The Claude Code skills behind the December 2026 revamp of this site, and how to reuse them. Usage is taken from the session logs of 2026-12-26.

## The skills

| Skill | Good for | How it was used here | Source |
| --- | --- | --- | --- |
| **Impeccable** | Designing, critiquing and polishing a frontend | Its craft rules were read before the first mockups | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) |
| **Hallmark** | New pages that don't look generated | Its main guidance was read before the first mockups; its commands were not run | [Nutlope/hallmark](https://github.com/Nutlope/hallmark), folder `skills/hallmark` |
| **frontend-design** | Picking a distinct visual direction | Its guidance was read before the first mockups | [anthropics/skills](https://github.com/anthropics/skills), folder `skills/frontend-design` |
| **unslop-anything** | Finding what looks AI-made | The only one run as a skill. Its criteria guided the Projects, Resume, Contact and About builds, then its automatic scan checked the code | [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything), folder `skills/unslop-anything` |

The logs show no skill being used for the Melee mode or mobile rebuilds. Those came from mockups and feedback, in the direction already set.

**Not finished:** a full, scored `/unslop-anything review` of the finished pages.

## Commands to remember

| When | Command |
| --- | --- |
| Plan a page before coding | `/impeccable shape <page>` |
| Build something new | `/hallmark <what you want>` |
| Redesign a page, keeping its content | `/hallmark redesign <path>` |
| Get a design critique | `/impeccable critique <page>` |
| Check accessibility, speed and screen sizes | `/impeccable audit <page>` |
| Score a page for AI-looking design | `/unslop-anything review <page>` |
| Fix what the review found | `/unslop-anything treat <page>` |
| Quick code-only scan | `/unslop-anything scan <path>` |
| Final pass before shipping | `/impeccable polish <page>` |

`frontend-design` has no commands. Ask Claude to use it when setting a visual direction.

## The process that worked

The skills were only part of it. These steps shaped the result just as much:

1. **Collect real references.** Here, screenshots of the actual game menus.
2. **Say what feels wrong.** "Reads as AI-generated, too many words" gave the redesign a target.
3. **Read the design guidance before drawing anything.**
4. **Mock up three options per page**, then pick one. See `design/mockups/index.html`.
5. **Build the picks** on a separate branch.
6. **Look at screenshots** at several screen sizes, and run the scan.
7. **Try it yourself and give feedback.** This caught the after-images and the unneeded contact form.

## Setting up on another computer

All four are installed in `~/.claude/skills/`, so they already work in every project on this computer. Elsewhere, give Claude Code the source link and ask:

> Read this skill and its scripts for anything unsafe, then install it for me: `<GitHub link>`

Restart Claude Code if the skill doesn't show up. These are third-party code, so keep the safety check.

## Considered but not used

- **[emilkowalski/skills](https://github.com/emilkowalski/skills)**: downloaded for review, not installed.
- **"Design with intent"**: skipped. Several projects share the name, and the other tools covered it.
- **frontend-design-audit** (plugin): installed, but the logs show no use in the revamp. It checks usability: `/frontend-design-audit:evaluate`.

Hallmark and unslop-anything came from the article [23 tools to build websites that aren't AI slop](https://aibuilderspace.substack.com/p/23-tools-to-build-websites-that-arent) by Joanna Stoffregen.
