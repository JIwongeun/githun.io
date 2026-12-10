# Wongeun Ji

An English academic CV on one scrolling page. Each cover photograph links to a CV section. Hover over Wongeun Ji’s name and the period opens into nine pixels. A white panel unfolds below the name, revealing a portrait and contact details typed beside it. Leaving folds the panel back toward the name. Keyboard focus shows the full text, and reduced motion skips the transitions. [Visit the CV](https://jiwongeun.github.io/githun.io/).

## Run locally

Use Node.js 22.23.4 or later.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. To preview the static build on this PC, run `npm run build` and then `npm run preview`.

## Editing the CV

- Edit `src/data/cv.ts` to update section titles, order, dates, and entries. The top navigation and CV body use this same list. Activities and Certifications are grouped under Others.
- For education, use `completion` for the expected graduation date and `academicFacts` for GPA and credits. Internship records use `institution`, `institutionName`, `role` and `advisor`. Put the CV’s activity bullets in `details` in their original order. They appear under that lab’s “Research activities” disclosure.
- For a scheduled internship, `statusChange` holds the start month, role and date range to show from that month in Korea. Update the month if the start moves.
- Each research topic pairs a `researchQuestion` with its description. Its `relatedExperienceIds` point to an internship’s `anchor` or a project’s `projectSlug`. Link titles come from those records.
- Project Experience shows the project description and `featuredContribution` before the expandable notes. The optional `patentApplication` record holds the official title, number, filing date, jurisdiction and contributor role.
- Edit `src/content/about.md` for the English introduction on the cover, the name, and contact information.
- The contact panel lays out each full line before typing begins, so letters keep their positions even across a line break. Hover over the contact details or focus a row to reveal the aligned copy controls. After a successful copy, that row shows “Copied” until the panel closes.
- The cover photographs use the section titles from `src/data/cv.ts` unless a caption is set in `src/components/GalleryCover.astro`. The black fabric shows “Honors & Others” and links to Honors, followed by Others. Hover over the research question to unfold a white panel. Its explanation and “Explore research interests” link type in using the same timing as the contact details. Keyboard focus and reduced motion reveal the complete text immediately. The link jumps to the research section.
- Academic records and other chapter layouts live in `AcademicSection.astro` and `EditorialSection.astro`.
- The cover, navigation, Education section and footer link to the shareable PDF at `public/documents/Wongeun-Ji-CV.pdf`. When replacing it, use a copy with only the public Gmail address as contact information. Keep the private original outside the repository.
- The public contact panel shows the portrait and email address. The development server can also show the phone number from `LOCAL_CONTACT_PHONE` and serve the private original at `/Wongeun-Ji-CV.pdf` from the Desktop documents folder or `LOCAL_CV_PATH`. This development route is excluded from production.
- Shared navigation and the contact footer live in `src/layouts/Layout.astro`. The common page width, margins, typography and reading states live in `src/styles/site.css`.

Previous chapter and project URLs forward to the corresponding anchor on the home page. These redirects replace the history entry so the browser Back button returns to the preceding page.

On desktop, sunlight crosses the stone while the wire shadows bend, a ripple travels along the fabric fold, and the loose edge of the vellum lifts. The three local WebP loops keep the background of each photograph still. Daylight and cloud shadow travel diagonally across the wall, photographs and lettering. The exposed lower and right edges of each print give it a little depth. Hover over a photograph or focus it with the keyboard to reveal its section title on a shadowless white surface. Daylight keeps moving across the rest of the gallery. The operating system’s reduced-motion setting displays a still scene.

In Others, activities are paired accounts of the work. Certifications form a separate register with dates aligned on the right. Education, Internships, and Honors use the official university marks. [Incheon National University](https://www.inu.ac.kr/inu/8599/subview.do) · [UNIST](https://www.unist.ac.kr/unist/introduction/download.do)
