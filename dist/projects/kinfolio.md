# Kinfolio — Applying AI to the Family Tree — Tucker Craig

> Inside Tucker Craig’s private family tree, from QR invitations and a drop box for original photos to AI searches across 162,608 newspaper pages.

Canonical: https://btuckerc.dev/projects/kinfolio

## Kinfolio

By [Tucker Craig](https://btuckerc.dev/about)

I built Kinfolio so my family could go through old photos together, put names to faces and record what they remember. I use AI to help me find the newspaper articles, census pages and other records that go with those stories.

## Inviting the family

![Sample 5 by 7 inch Kinfolio invitation with a dogwood illustration and a QR code](https://btuckerc.dev/media/kinfolio/invite.webp)

This sample code opens this page.

One card works for a whole household. For my cousins, I can set it to open the tree on our grandparents. The QR code holds a random link with no family names or email addresses.

- Scan the card
- Sign in with Google
- I approve the request and choose what to share

By default, nobody sees the tree until I approve them. For a reunion I can let up to 20 new guests in automatically, then the card goes back to asking for approval.

## What each person can see

Compare family permissions

- Family tree allowed
- Albums and records unavailable
- Add to a profile unavailable

**Tree only.** The server sends names and relationships. Dates, photos, documents and research notes stay off the device.

- Family tree allowed
- Albums and records allowed
- Add to a profile unavailable

**View only.** They can explore the whole family, read biographies, flip through albums, see places on the map and download original records.

- Family tree allowed
- Albums and records allowed
- Add to a profile allowed

**View and add.** They can also add photos, recordings, dates and memories to a person’s profile. They can edit or take back their own contributions.

Cloudflare Access handles sign-in. The Rust server checks permissions for each family on every request. Choosing where the tree opens doesn’t restrict someone to that branch.

Pausing a printed invitation stops new requests. I can revoke an existing member’s access separately. Only I can manage accounts, see the private research files or edit the original interview.

## Photos, recordings and documents

![Kinfolio’s owner-only drop box showing a reunion video and a scanned photo album in the inbox](https://btuckerc.dev/media/kinfolio/box.webp)

My drop box with sample files.

### My private inbox

If someone hands me a stack of photos, I can scan the whole thing, drop the files into Kinfolio and add a note about where they came from. The originals stay private while I sort them out. Each file can be up to 2 GiB.

### What relatives can add

Someone with permission can put a recording or a photo right on a relative’s page. Kinfolio strips location and device details from shared recordings. If the person on the page isn’t known to be an adult, I review the addition first.

I can also send a question to one relative. They get a link to just that question and can answer it from their phone.

## Searching 162,608 newspaper pages

I download public newspapers in bulk. My agents search the text on my machine, so the newspaper site never sees the names I look up.

Time to search the collection

- **Before**: 4.4 min

- **Now**: 2 sec

Known articles found

- **Before**: 31 of 54

- **Now**: 42 of 54

That saves a little over four minutes per search. I tested it on 54 articles I’d already found. Searching for initials and abbreviated names picked up 11 more of them.

### How I check a match

One agent finds the record. I give another agent just the scan and the entry number so it can read the handwriting without seeing the first agent’s guess. I compare both readings with the original before I add the relationship.

Kinfolio keeps the citation with the relationship. If I take it out, I can see which other conclusions depended on it.

## Working with old photographs

I can bring out faint writing, enlarge a print with Swin2SR or colorize it with DDColor. I can flip back to the original at the same zoom to check what the model filled in. I keep the original as the source.

Preparing 100 image tiles for enlargement

- **Before**: 12.53 ms

- **Now**: 7.94 ms

Using Blood cut the time to prepare those tiles by 37% in a development test. The model still takes most of the time. For small tiles I kept NumPy.

- [Kinfolio’s Rust and Blood benchmarks](https://btuckerc.dev/projects/blood#kinfolio)

- [all projects](https://btuckerc.dev/projects)
