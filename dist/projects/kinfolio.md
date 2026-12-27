# Kinfolio — How I Research My Family Tree — Tucker Craig

> Follow a family history question through Kinfolio. See how Tucker Craig uses AI to find leads, checks original records and keeps uncertainty visible in the tree.

Canonical: https://btuckerc.dev/projects/kinfolio

## Kinfolio

I built Kinfolio to research my family history. Relatives can add what they remember. I can trace a relationship to a particular page and see what changes if I misread one word.

## Was Ruth Ada’s mother?

Fictional family · Ada’s ancestors

Nell Silas June Amos

Ruth John

Ada

6 ancestors. Ada’s father is John, son of June and Amos. The dashed link to Ruth adds her parents, Nell and Silas.

Kinfolio builds a standalone HTML book from a research file. In the book I can remove a link to preview the tree. The source pages and profiles stay intact.

Each relationship is a claim with a citation and my reasoning. If I withdraw a claim, the Rust validator flags any reviewed conclusion I marked as depending on it.

## One will, three readings

I tell the search agent who I’m looking for. I give a second AI agent just the scan and an entry number. That way my guess about Ruth can’t influence how it reads the handwriting.

- **Search agent** Look for evidence that Ruth was Ada’s mother or her grandmother. Follow index entry 82 to the will, then log the volume, page and image number.
- **Independent reader** Read line 8 in the original scan. Keep the spelling and mark doubtful letters in brackets before seeing anyone else’s transcript.
- **My review** Compare the readings against the scan. When a disagreement changes the generation, keep both claims open and name the next record to check.

Fictional excerpts · compare the wording

Probate index · entry 82

Ada, daughter of Ruth

The index points to a page in Ruth’s will. I keep the page number so I can check what the clerk actually wrote.

Notebook · leaf 7

Ruth left her daughter Ada the clock.

The footnote cites entry 82. Both mentions of “daughter” trace back to the same index.

Will book B · p. 41 · line 8

To my [grand?]daughter Ada I give my clock.

Those faint letters could make Ruth Ada’s grandmother. I’d compare the clerk’s handwriting on nearby pages and look for Ada’s baptism record.

To find other mentions, Kinfolio runs Tesseract on images and indexes pages locally with SQLite FTS5. A search for names and aliases ranks pages by how many distinct phrases match. If two people share a name, both stay on the list.

## How uncertainty adds up

Where the evidence runs out, I can sketch a possible line. I assign odds to each candidate and leave room for someone I haven’t found.

Illustrative estimates · one possible line

Chance Ruth is Ada’s mother 70%

Ada → Ruth? **70%**

Ada → Ruth? → Nell? **56%**

Given that Ruth is the right person, put the chance of Nell being her mother at 80%. For both links to hold, that gives 70% × 80% = 56%.

The tree shows the odds for the whole line beside a rival explanation. Opening a name reveals the evidence for and against it and the record that could settle it. Estimates stay out of family counts and exported books.

## When did a second reader change my mind?

36 real relationships under review · one dot per estimate

Started at 40–84%

**7 of 15** moved to another range

Started at 85–99%

**0 of 21** moved to another range

I asked independent readers to assess the evidence before seeing the first estimate. All seven changes came from the less certain group. That’s where I start now. An unchanged estimate can still be wrong.

- [how I packed Kinfolio’s pages](https://btuckerc.dev/projects/blood#kinfolio)

- [all projects](https://btuckerc.dev/projects)
