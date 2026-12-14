# StoryCV - Professional Resume Writer Powered by AI

## Overview
StoryCV is an AI-powered professional resume writing application designed to help users create compelling resumes. It aims to make expert resume writing accessible to everyone, providing a solution that is both efficient and high-quality, differentiating itself from generic AI builders or traditional human writers. The project focuses on a modern, responsive web application with a clean user interface.

## Recent Changes
- **April 27, 2026**: Added image conversion failure tracking. New `image_conversion_failures` JSONB column on `blog_posts` (idempotent `ADD COLUMN IF NOT EXISTS` migration). Backfill now uses `process_image_url_tracked()` which returns `(url, error_or_None)` instead of silently falling back. Per-image failures (URL, type, error message, timestamp) are written to the column on each attempt and cleared on success. `GET /admin/image-status` now returns `total_failed_images` count and `articles_with_failures` list with full failure details.
- **April 27, 2026**: Fixed image pipeline to convert ALL external blog images (any CDN) to WebP, not just `cdn.outrank.so`. Root cause: Outrank changed their CDN to `cdnimg.co`; ~50 articles published after the switch kept raw `.jpg` featured images and inline content images. Fix: (1) `EXTERNAL_IMAGE_PATTERN` in `image_processor.py` now matches any `https?://...jpg|jpeg|png|gif` URL; (2) `process_featured_image()` now converts any external non-WebP URL, not just `cdn.outrank.so`; (3) startup background task `_run_image_backfill()` runs on every restart, finds published articles with unconverted external images, converts them to WebP in object storage, and updates both `markdown_body`/`html_body` and `featured_image` in the DB. Backfill is async (non-blocking), idempotent (only acts on unconverted images), commits per-article so progress survives restarts.
- **April 7, 2026**: Published maternity leave article ("How to write maternity break (without underselling yourself)") at `/blog/articles/maternity-leave-on-resume`. Added `subtitle`, `author_byline`, `image_alt` fields to Outrank webhook schema. Article H1 now uses `post.subtitle or post.title` in article template. Added startup migration to fix metadata for manually-published articles.
- **April 2, 2026**: Comprehensive blog SEO optimization applied to all articles. Template changes (auto-apply to every article): enriched OG tags (`og:image:alt`, `og:image:width/height`, `og:locale`), Twitter tags (`twitter:site @story_cv_`, `twitter:creator`, `twitter:image:alt`), `article:tag` per-tag meta, `title` attribute on featured image. Enriched Article JSON-LD (image as ImageObject 1200×675, author as Person with URL, publisher as Organization with logo, `wordCount`, `keywords`, `articleSection`, `inLanguage`), BreadcrumbList JSON-LD on every article. Global WebSite + Organization schemas added to `templates/base.html`. FAQPage JSON-LD rendered conditionally when `post.faq_items` is present. Added `faq_items` JSONB column to `blog_posts` (safe `ADD COLUMN IF NOT EXISTS` migration runs at startup). Added `extract_faq_items()` utility in `src/utils.py` that parses bold-question and `###` heading FAQ formats. Outrank webhook now auto-extracts and stores FAQ items on every article ingest. Startup backfill populates `faq_items` for existing posts (backfilled 1 of 4 existing posts).
- **January 28, 2026**: Created dedicated pricing page (`/pricing`) with SEO meta tags, Product schema structured data, H1 "Hire a world-class resume writer, for the price of a template", two-tier pricing cards with founding user price animation ($59→$39), Famewall testimonial embed, and CTA section. Created sitemap.xml with all site pages. Testimonial styles scoped with `.pricing-page` parent class to avoid collisions.
- **January 21, 2026**: Added Product Hunt launch banner to all pages (via header.js) with brand color #ee4e34, rocket emoji, "Support Us!" button linking to Product Hunt page, and dismissible via localStorage. Added Product Hunt embed widget to blog article template (with clear comments for easy removal after launch campaign). Removed " | StoryCV Blog" suffix from blog article page titles.
- **January 7, 2026**: Created modular base HTML template (`templates/base.html`) with Jinja2 template inheritance. Blog templates now extend the base template for consistent favicon, fonts, stylesheets, and analytics. Standardized favicon links across all static HTML pages to use `/favicon.svg` with `/favicon.ico` fallback.
- **January 5, 2026**: Added storage image serving API endpoint (`GET /api/storage/{path}`) to serve images from Replit Object Storage bucket. Updated image processor to return API-based URLs (`/api/storage/blog-images/{slug}/{filename}.webp`) instead of direct GCS URLs. Images are served with proper content-type headers and 1-year cache control.
- **December 23, 2025**: Implemented database-backed blog system with FastAPI backend. Blog posts stored as Markdown in PostgreSQL, converted to HTML at save time. Features include: Outrank webhook endpoint for automated content publishing (POST /api/webhooks/outrank with HMAC signature verification), dynamic blog listing page (/blog), article detail pages (/blog/articles/{slug}), dynamic RSS feed generation. Migrated 3 existing static articles to database. All static pages (landing, about, etc.) now served via FastAPI with clean URLs.
- **December 4, 2025**: Added wiggly hand-drawn underline animation to "your story" in hero headline. Uses inline SVG with stroke-dasharray/dashoffset animation technique for "writing" effect on page load (1.5s ease-out, 800ms delay). Fully responsive with reduced stroke-width on mobile. Respects prefers-reduced-motion preference.
- **November 27, 2025**: Implemented floating card design system across all major sections (except hero). Each section now features visually distinct, self-contained cards with rounded corners (1.5rem), subtle borders, soft shadows, and generous padding. Section backgrounds reset to white with cards retaining original background colors (cream #FCEDDA, gray #f8fafc, or white) to create floating appearance inspired by typeless.com
- **November 27, 2025**: Added scroll-triggered reveal animations using Intersection Observer API with fade-in effects (0.7s transitions, 32px translateY) across all major sections
- **November 25, 2025**: Reinstated Kavya's founder information - added circular photo signature in homepage "Resume writing became a game of keywords" section, and full founders section on About Us page with bio and links to Resumey.Pro and StoryCV
- **November 25, 2025**: Implemented clean URL structure (moved about-us.html, privacy-policy.html, etc. to folder/index.html format), updated all navigation links to use absolute paths without .html extensions
- **November 24, 2025**: Added trust badges section below hero featuring Product Hunt, Twelve Tools, OpenHunts, and Tiny Launches badges with modular CSS Grid layout (auto-fit), grayscale-to-color hover effects, and staggered fade-in animations
- **November 4, 2025**: Redesigned Pricing section with storytelling 2-tier card layout ("The First Chapter" free tier and "The Full Story" $29/month with Founding User Price badge), using brand color #ee4e34 for premium tier accents and hover effects
- **November 3, 2025**: Redesigned FAQ section with modern two-column layout (left: title/CTA panel, right: accordion), using brand color #ee4e34 for accents and left border highlights, with full ARIA accessibility support
- **October 22, 2025**: Updated all CTA buttons across the website from "Join the waitlist" to "Write my resume" with new link to https://write.story.cv
- **October 17, 2025**: Integrated Twelve Tools badge in footer with mobile-responsive styling

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology**: Vanilla HTML, CSS, and JavaScript.
- **Design System**: Custom CSS with CSS custom properties for theming, a comprehensive color system (primary #ee4e34 orange-red, secondary slate, accent amber), a consistent spacing system (4px-24px), and a four-tier shadow system.
- **Typography**: Onest font family from Google Fonts.
- **Responsive Design**: Mobile-first approach using viewport meta tag.
- **Theming**: Light mode only.
- **Key Sections**: Includes a hero section, trust badges section (Product Hunt, Twelve Tools, OpenHunts, Tiny Launches), "Why Your Resume Will Finally Stand Out," "Why we're better than a human resume writer" (advantages), a 6-step ChatGPT timeline, a 3-step process flow, a mini hero section for emotional clarity, a tabbed comparison section (Traditional vs. StoryCV, Generic AI vs. StoryCV), two-tier pricing with narrative "chapter" theme, about us, and FAQ sections.
- **Interactive Elements**: Modular trust badges grid with grayscale hover effects and scroll-triggered staggered animations, two-column FAQ layout with sticky left panel and accordion questions, two-card pricing layout with hover effects and featured badge, scroll-triggered animations.
- **Floating Card Design**: All major sections (except hero) wrapped in floating card containers with 1.5rem border-radius, subtle gray border (#e5e7eb), soft shadow (shadow-xl equivalent), generous internal padding, and section backgrounds reset to white for contrast. Cards use `.floating-card`, `.floating-card-cream`, `.floating-card-gray`, `.floating-card-white` classes.

### Backend Architecture
- **Framework**: FastAPI (Python 3.11) with uvicorn server
- **Database**: PostgreSQL (Replit-managed) with SQLAlchemy ORM
- **Blog System**: Database-backed blog with Markdown storage
  - `blog_posts` table: id, slug, title, description, markdown_body, html_body, category, tags, featured_image, status, published_at, etc.
  - Markdown converted to HTML using python-markdown library on save
  - Clean URLs: `/blog/articles/{slug}` (no .html or trailing slashes required)
- **Webhook Integration**: POST `/api/webhooks/outrank` for automated content publishing
  - Bearer token authentication using `OUTRANK_ACCESS_TOKEN` environment variable (Header: `Authorization: Bearer <token>`)
  - Accepts Outrank webhook format: `{event_type, timestamp, data: {articles: [...]}}`
  - Each article: `{id, title, content_markdown, content_html, meta_description, created_at, image_url, slug, tags}`
  - Auto-generates excerpt and read time from content_markdown
  - Publishes articles immediately (status: published)
- **Image Processing**: Automatic image optimization for Outrank-hosted images
  - Downloads images from Outrank CDN (`cdn.outrank.so`)
  - Converts JPG/PNG to WebP format using Pillow (quality: 80)
  - Uploads to Replit App Storage (Google Cloud Storage)
  - Updates image URLs in featured_image and markdown content
  - Storage path: `blog-images/{slug}/{filename}.webp`
- **Templates**: Jinja2 templates in `/templates/blog/` for dynamic blog pages
- **Static Files**: All existing static pages served via FastAPI catch-all route

### Technical Implementations
- **SEO Optimization**: Comprehensive meta tags, structured data (WebSite, Organization, WebApplication, and FAQPage schema markup), and social media meta tags.
- **Accessibility**: Focus on clean typography, readable font sizes, mobile-friendly interactions, and full ARIA support for accordion elements (aria-expanded, aria-controls).

## Blog Image Specifications

Standard aspect ratios and dimensions for all blog imagery:

| Type | Resolution (px) | Aspect Ratio | Use Case |
|------|-----------------|--------------|----------|
| Feature / Hero | 1200 × 675 | 16:9 | Top of post, wide header, OG image |
| Blog Card Thumbnail | 800 × 600 | 4:3 | Article cards on /blog listing page |
| Social / Quote Card | 1080 × 1080 | 1:1 | Instagram, LinkedIn, or square embeds |
| Annotated Screenshot | 1200 × 800 | 3:2 | Step-by-step tutorials, UI examples |
| Infographic / Data Visual | 1200 × auto | Flexible (maintain legibility) | Charts, diagrams, data visuals |
| In-Body Content Image | 1200 × 800 | 3:2 | Standard images within article content |

### File Guidelines
- **Format**: WebP preferred, JPG fallback; PNG only for transparency
- **Max file size**: 100-150 KB for standard images, 200 KB max for hero/feature
- **Resolution**: 72 PPI (web standard)
- **Naming**: Use descriptive filenames (e.g., `student-resume-example-2025.webp`)
- **Compression**: Always compress before upload using TinyPNG, Squoosh, or similar

### CSS Implementation
- `.blog-post-body img`: Auto-constrained to max-width 100%, centered, with rounded corners and subtle shadow
- `.related-post-image`: Enforces 4:3 aspect ratio with object-fit: cover for consistent related article cards
- `.post-featured-image`: Enforces 16:9 aspect ratio (max-width 800px) with object-fit: cover for article hero images
- `.featured-article-image`: Enforces 4:3 aspect ratio for blog listing featured article thumbnail

## External Dependencies

- **Google Fonts**: Onest font family.
- **SVG Assets**: Logos and icons.