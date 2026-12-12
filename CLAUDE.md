# PROJECT REQUIREMENT DOCUMENT

## Nishang & Naiya – Bilingual Personalized Wedding Invitation Website

**Project Type:** Frontend-only static website
**Couple:** Nishang & Naiya
**Wedding Date:** Thursday, 11 February 2027
**Languages:** English and Gujarati
**Primary Colors:** Beige and Burgundy

---

# 1. PROJECT OVERVIEW

Develop an elegant, premium, mobile-responsive wedding invitation website for Nishang and Naiya.

The website will be completely frontend-only.

**Important technical restrictions:**

- No backend.
- No database.
- No server-side APIs.
- No admin dashboard.
- No user authentication.
- No paid third-party services required.

All guest personalization and language selection will be handled through URL parameters/path segments.

The website should replicate the traditional wedding invitation while providing an interactive digital experience.

### Available Assets

The following materials are provided:

1. English wedding invitation PDF.
2. Gujarati wedding invitation PDF.
3. Nishang Weds Naiya logo.
4. Guest list in Excel format (to be provided).

Use these assets as the primary reference for content and design.

# 2. DESIGN GUIDELINES

### Color Palette

| Color      | Hex Code | Usage                   |
| ---------- | -------- | ----------------------- |
| Burgundy   | #681D32  | Hero, accents, buttons  |
| Beige      | #F5EFE3  | Primary background      |
| Ivory      | #FFFDF8  | Cards and content       |
| Muted Gold | #B69A65  | Borders and decorations |
| Dark Brown | #35251F  | Text                    |

### Typography

**English:**

- Elegant calligraphy font for couple names.
- Serif font for headings.
- Readable font for body text.

**Gujarati:**

- Proper Gujarati Unicode font.
- Consistent typography across devices.

### Design Style

- Premium and traditional.
- Minimal and elegant.
- Subtle floral and Indian wedding motifs.
- Gold ornamental borders.
- Smooth scrolling.
- Subtle animations.
- Mobile-first layout.

# 3. WEBSITE STRUCTURE

Create a single-page scrolling website with five main sections.

Both language versions must have identical layouts, with translated content.

## SECTION 1 – HERO

**Background:** Deep Burgundy.

Content:

- Nishang Weds Naiya logo.
- Wedding date: 11 February 2027.
- Thursday.
- Subtle entrance animation.
- Scroll-down indicator.

The supplied logo should be the main visual focus.

## SECTION 2 – PERSONALIZED INVITATION

**Background:** Beige / Ivory.

### Personalized Guest Name

Display the guest's name dynamically based on the URL.

Example:

Dear Amit Patel & Family

The name should be extracted from the URL slug and formatted for display.

If no guest name is provided, show:

"Dear Family & Friends"

### Invited By

**Shri Naresh Babubhai Patel**
Smt. Jyoti Naresh Patel
Kharghar, Navi Mumbai
M. 8080799199

**Shri Ramesh Babubhai Patel**
Smt. Sushila Ramesh Patel
Subhanpura, Vadodara
M. 9726299199

**Family Address:**

Jagmer Kampa, Khedbrahma,
Sabarkantha, Gujarat.

**With Best Wishes From:**

Kalp Group | Laxmi Shrof | Mionaa Eco Energy

## SECTION 3 – AUSPICIOUS CEREMONIES

**Background:** Beige / Ivory.

Recommended design: Two separate day-wise event cards with vertical timelines.

### Tuesday, 9 February 2027

| Event         | Time     |
| ------------- | -------- |
| Shree Ganesh  | 11:30 AM |
| Priti-Bhoj    | 12:00 PM |
| Sangeet       | 8:00 PM  |
| Swaruchi-Bhoj | 7:00 PM  |

### Wednesday, 10 February 2027

| Event         | Time     |
| ------------- | -------- |
| Mamera Pujan  | 9:00 AM  |
| Atithi-Bhoj   | 11:30 AM |
| Varyatra      | 5:00 PM  |
| Bhoj Prasadam | 7:00 PM  |

**Venue:** Jagmer Kampa, Khedbrahma, Sabarkantha, Gujarat.

Add a View Location button.

Preserve the supplied event timings and ordering.

## SECTION 4 – WEDDING INVITATION

**Background:** Ivory / Beige.

Invitation content:

Smt. Jyotiben Patel & Shri Nareshbhai Patel

With hearts full of joy, we invite you to celebrate this beautiful beginning and bless the newlyweds.

**[Nishang Weds Naiya Logo]**

Nishang
weds
Naiya

D/o. Smt. Shilpaben & Shri Manishbhai Patel

**Thursday, 11th February, 2027**

**6:00 PM onwards**

Design this section to resemble the supplied physical wedding invitation.

## SECTION 5 – RSVP, LOCATION & COUNTDOWN

**Background:** Burgundy / Beige.

### Wedding Countdown

Target date: 11 February 2027
Target time: 6:00 PM
Timezone: Asia/Kolkata (IST).

Display:

- Days
- Hours
- Minutes
- Seconds

After the wedding, replace the countdown with a celebration message.

### RSVP – WhatsApp Integration

Add a prominent button:

"Confirm Your Presence"

Use the WhatsApp click-to-chat URL format:

[https://wa.me/WHATSAPP_NUMBER?text=ENCODED_MESSAGE](https://wa.me/WHATSAPP_NUMBER?text=ENCODED_MESSAGE)

The website should dynamically generate a personalized WhatsApp message.

Example:

Hello, I have received the wedding invitation of Nishang & Naiya. I am pleased to confirm my presence.

Regards, Amit Patel.

Requirements:

- Guest name should be dynamically populated.
- Message should be URL-encoded correctly.
- WhatsApp should open with the message prefilled.
- Support English and Gujarati messages.
- Open WhatsApp in the application or WhatsApp Web, depending on the device.

The guest must manually press Send in WhatsApp.

No WhatsApp Business API or backend integration is required.

The WhatsApp contact number should be configurable in the frontend configuration.

### Wedding Location

Display the confirmed wedding venue.

Include:

- Google Maps embed.
- Get Directions button.
- Open in Google Maps link.

The final venue and map coordinates must be confirmed before deployment.

# 4. URL-BASED PERSONALIZATION SYSTEM

This is the most important functional requirement.

The website must identify the guest and language entirely from the URL.

### URL Structure

**English:**

domain.com/en/guest-name

**Gujarati:**

domain.com/gu/guest-name

### Examples

| URL              | Language | Guest        |
| ---------------- | -------- | ------------ |
| /en/amit-patel   | English  | Amit Patel   |
| /gu/amit-patel   | Gujarati | Amit Patel   |
| /en/naresh-patel | English  | Naresh Patel |
| /gu/naresh-patel | Gujarati | Naresh Patel |

### Implementation Requirements

1. Read the language from the first URL segment.
2. Read the guest slug from the second URL segment.
3. Convert hyphens into spaces.
4. Format the guest name appropriately for display.
5. Dynamically display the name in the invitation.
6. Preserve the guest slug when switching languages.
7. Provide a generic invitation when no guest slug is provided.
8. Handle invalid language routes gracefully.
9. Handle invalid or missing guest names gracefully.

### Example

When someone opens:

domain.com/en/amit-patel

The website displays the English invitation with:

"Dear Amit Patel"

When the same visitor clicks ગુજરાતી:

Redirect to:

domain.com/gu/amit-patel

The invitation language changes, but the guest name remains the same.

### Important Routing Requirement

Since this is a frontend-only website, configure the hosting provider to serve the main application entry point for valid invitation routes.

Directly opening or refreshing a URL such as:

domain.com/en/amit-patel

must work correctly.

Do not require a backend route for each guest.

# 5. LANGUAGE SWITCHING

Add a clearly visible language-switching button.

Suggested placement:

- Top-right corner of the website.
- Visible on mobile and desktop.
- Consistent across all sections.

Display:

EN | ગુજરાતી

### Functionality

If the visitor is on:

/en/amit-patel

Clicking Gujarati should navigate to:

/gu/amit-patel

If the visitor is on:

/gu/amit-patel

Clicking English should navigate to:

/en/amit-patel

Requirements:

- Preserve guest name.
- Preserve current invitation.
- Switch all headings, event names, dates, buttons and messages.
- Use the supplied Gujarati invitation as the source for Gujarati wording.
- Do not use automatic translation for traditional Gujarati terminology.

# 6. GUEST LIST & INVITATION LINK GENERATION

We have an Excel sheet containing the guest names.

Since there is no backend or admin panel, guest management will happen outside the website.

The developer should provide a simple script or utility to process the Excel guest list and generate personalized invitation URLs.

### Suggested Excel Format

| Guest Name   | Mobile Number | Language |
| ------------ | ------------- | -------- |
| Amit Patel   | 9876543210    | English  |
| Naresh Patel | 9876543211    | Gujarati |
| Rajesh Patel | 9876543212    | English  |

### Expected Output

| Guest Name   | English URL      | Gujarati URL     |
| ------------ | ---------------- | ---------------- |
| Amit Patel   | /en/amit-patel   | /gu/amit-patel   |
| Naresh Patel | /en/naresh-patel | /gu/naresh-patel |
| Rajesh Patel | /en/rajesh-patel | /gu/rajesh-patel |

The utility should:

- Read the Excel file.
- Convert guest names into URL-friendly slugs.
- Generate both English and Gujarati links.
- Export the generated links into a new Excel file.
- Handle duplicate slugs appropriately.

This process does not need to be integrated into the deployed website.

### Important

The website must not depend on a predefined guest database.

Any valid guest name in the URL should work dynamically.

# 7. TECHNICAL REQUIREMENTS

Suggested technology stack:

**Frontend**

- React.js / Next.js.
- Tailwind CSS.
- Framer Motion for animations.

**Hosting**

- Vercel / Netlify / equivalent static hosting.

**Routing**

- Client-side URL parsing or static-compatible routing.
- Hosting rewrite/fallback configuration for direct URL access.

**Data**

- Static frontend configuration.
- No database.
- No backend APIs.

**WhatsApp**

- Official wa.me click-to-chat URL.

**Maps**

- Google Maps embed and directions URL.

**Countdown**

- JavaScript-based live countdown.
- Asia/Kolkata timezone.

The website should be deployable as a static frontend application.

# 8. RESPONSIVE DESIGN & PERFORMANCE

Must support:

- Android.
- iPhone.
- Tablets.
- Desktop.
- Laptops.

Requirements:

- Mobile-first design.
- Fast loading.
- Optimized images.
- Smooth scrolling.
- Readable Gujarati typography.
- No horizontal overflow.
- Proper WhatsApp integration.
- Consistent design across languages.

# 9. ADDITIONAL FEATURES

Recommended enhancements:

1. Background instrumental music with mute/unmute control. Do not force autoplay.
2. Smooth scrolling animations.
3. Traditional wedding decorative motifs.
4. Subtle ornamental animations.
5. Animated wedding countdown.
6. Custom favicon using wedding logo.
7. WhatsApp/social sharing preview.
8. Personalized browser page title.
9. Elegant footer with couple branding.

# 10. DELIVERABLES

The developer must provide:

1. Complete English invitation website.
2. Complete Gujarati invitation website.
3. URL-based guest personalization.
4. Language-switching functionality.
5. WhatsApp RSVP integration.
6. Wedding countdown.
7. Google Maps integration.
8. Responsive mobile and desktop layouts.
9. Excel-to-personalized-URL generation utility.
10. Static hosting deployment.
11. Complete source code.
12. Deployment and maintenance documentation.

# 11. FINAL ACCEPTANCE CRITERIA

The project will be considered complete when:

- [ ] English invitation works at /en/guest-name.
- [ ] Gujarati invitation works at /gu/guest-name.
- [ ] Guest names appear dynamically.
- [ ] Language switching preserves guest identity.
- [ ] Direct URL access and page refresh work.
- [ ] All five website sections are implemented.
- [ ] WhatsApp RSVP opens with a personalized prefilled message.
- [ ] Countdown displays the correct IST time.
- [ ] Google Maps navigation works.
- [ ] Website is responsive on mobile and desktop.
- [ ] Excel utility generates personalized invitation URLs.
- [ ] No backend or database dependency exists.

**FINAL OBJECTIVE**

Build a beautiful, premium, bilingual digital wedding invitation that combines the traditional charm of an Indian wedding card with modern URL-based personalization.

The website should be simple to host, inexpensive to maintain, and easy to share with hundreds of guests through WhatsApp.
