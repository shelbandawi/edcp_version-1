# Episcopal Diocese of Central Philippines (EDCP) Web Portal v1.0

[![Frontend Stack](https://img.shields.io/badge/Frontend-100%25%20Vanilla%20HTML5%20%7C%20CSS3%20%7C%20JS-blue.svg)](#technology-stack)
[![Release Version](https://img.shields.io/badge/Version-v1.0-gold.svg)](#version-information)
[![Diocese](https://img.shields.io/badge/Diocese-Central%20Philippines-burgundy.svg)](#about-edcp)
[![License](https://img.shields.io/badge/License-Proprietary-darkgreen.svg)](#license)

Welcome to the official repository for the **Episcopal Diocese of Central Philippines (EDCP) Web Portal v1.0**. 

> ⚡ **Important Architecture Note (v1.0):**  
> This version is built **100% in Vanilla HTML5, CSS3, and JavaScript (ES6)** without external heavy frameworks (No React, Angular, or Vue). It features a clean, responsive modular component architecture, zero build steps, ultra-fast page load speeds, and pure native web standards.

---

## 📌 Executive Summary

The EDCP Web Portal v1.0 provides a comprehensive digital platform serving the Episcopal Diocese of Central Philippines. The system is split into two primary experiences:

1. **Public Viewer Website**: A modern, mobile-first web portal for parishioners, visitors, and researchers to explore diocesan history, find local churches/parishes, view service schedules, read episcopal updates, register for events, access catechism/canon documents, and engage with diocesan ministries.
2. **Diocesan Admin Control Panel**: A multi-role administrative suite for diocesan officers, bishops' office staff, and parish administrators to manage content, news releases, parish directory entries, event calendars, gallery archives, messages, and canonical documents.

---

## 🎨 Design System & Aesthetics

- **Color Palette**: Deep Royal Navy (`#0C203B`), Sacred Gold (`#A48060`), Pure Off-White (`#F2EADE`), Crisp White (`#FFFFFF`), and Charcoal Dark Mode tokens.
- **Typography**: Modern, readable Google Fonts typography (`Wittgenstein`, `Albert Sans`, `Inter`).
- **UI & UX Highlights**: Glassmorphism cards, micro-animations, accessible high-contrast text, interactive modal dialogues, filterable data tables, and print-ready CSS engine for PDF exports (formatted for 8.5" x 13" Long Bond paper).

---

## 🌐 Public Viewer Modules

| Module Name | File Reference | Key Functionality & Features |
| :--- | :--- | :--- |
| **Home Page** | [`index.html`](file:///c:/Projects/Cen%20Dio/index.html) | Interactive Hero Banner, Bishop's Message snippet, Featured News, Upcoming Events preview, Diocesan Statistics, Quick Navigation Cards. |
| **Parish Directory & Locator** | [`churches.html`](file:///c:/Projects/Cen%20Dio/churches.html) | Interactive search and filter system for 55+ Parishes, Aided Parishes, Organized Missions, and Deaneries with Google Maps location links & service schedules. |
| **Bishop's Profile** | [`bishop.html`](file:///c:/Projects/Cen%20Dio/bishop.html) | Biography, pastoral letter archive, photo gallery, episcopal coat of arms, and official jurisdiction details of the incumbent Diocesan Bishop. |
| **Succession of Bishops** | [`bishop_succession.html`](file:///c:/Projects/Cen%20Dio/bishop_succession.html) | Historical timeline of past and present Diocesan Bishops of EDCP from 1972 to present with bio highlights and consecration dates. |
| **News & Announcements** | [`news.html`](file:///c:/Projects/Cen%20Dio/news.html) | Press releases, pastoral guidelines, category filters (Diocesan, Youth, Social Action, Liturgical), and detailed article view modals. |
| **Events & Calendar** | [`events.html`](file:///c:/Projects/Cen%20Dio/events.html) | Monthly/List calendar of conventions, youth camps, liturgical feast days, clergy retreats, with Google Calendar export buttons. |
| **Diocesan History** | [`history.html`](file:///c:/Projects/Cen%20Dio/history.html) | Interactive chronological history of the diocese from its creation in October 1971 under Rt. Rev. Benito C. Cabanban to the present day. |
| **Vision & Mission** | [`vision_mission.html`](file:///c:/Projects/Cen%20Dio/vision_mission.html) | Core diocesan vision statements, strategic goals, 10-year growth plans, and episcopal mission pillars. |
| **Diocesan Ministries** | [`ministries.html`](file:///c:/Projects/Cen%20Dio/ministries.html) | Program highlights for Episcopal Youth Movement (EYM), Episcopal Church Women (ECW), Social Action, Liturgical Commission, and Education. |
| **Photo & Video Gallery** | [`gallery.html`](file:///c:/Projects/Cen%20Dio/gallery.html) | Filterable photo albums (Conventions, Worship Services, Outreach, Youth Activities) with responsive lightbox viewer. |
| **Catechism & Faith** | [`catechism.html`](file:///c:/Projects/Cen%20Dio/catechism.html) | Searchable Anglican & Episcopal catechism reader, Q&A sections, sacraments guide, and liturgical resources. |
| **Constitution & Canons** | [`constitution_canons.html`](file:///c:/Projects/Cen%20Dio/constitution_canons.html) | Digital reader for Diocesan Constitution and Canonical By-Laws with fast article search and PDF download links. |
| **Contact & Media Inquiry** | [`contact.html`](file:///c:/Projects/Cen%20Dio/contact.html) | Interactive contact form, diocesan office address, contact directory, and Google Drive media submission instructions. |

---

## 🔒 Diocesan Admin Portal Modules

The admin suite provides an intuitive control panel for managing every section of the public website without needing to touch code.

| Admin Module | File Reference | Features & Administrative Capabilities |
| :--- | :--- | :--- |
| **Admin Login** | [`admin_login.html`](file:///c:/Projects/Cen%20Dio/admin_login.html) | Secure authentication portal with 3D glassmorphic card design and role-based access handling. |
| **Executive Dashboard** | [`admin_dashboard.html`](file:///c:/Projects/Cen%20Dio/admin_dashboard.html) | Real-time analytics, total parish counts, recent form submissions, pending news drafts, and system activity logs. |
| **Church Directory Manager** | [`admin_churches.html`](file:///c:/Projects/Cen%20Dio/admin_churches.html) | CRUD interface to add, edit, or archive Parishes, Rectors, service times, and map addresses. |
| **Bishop Profile Editor** | [`admin_bishop.html`](file:///c:/Projects/Cen%20Dio/admin_bishop.html) | Manage incumbent Bishop's message, bio, pastoral letters, and official photograph. |
| **Succession Manager** | [`admin_succession.html`](file:///c:/Projects/Cen%20Dio/admin_succession.html) | Update historical records of previous Diocesan Bishops and consecration metadata. |
| **News & Press Manager** | [`admin_news.html`](file:///c:/Projects/Cen%20Dio/admin_news.html) | Rich text editor to publish press releases, upload featured images, and set publication dates. |
| **Event Calendar Manager** | [`admin_events.html`](file:///c:/Projects/Cen%20Dio/admin_events.html) | Schedule diocesan events, set venue locations, ticket/registration parameters, and RSVP tracking. |
| **Media Gallery Manager** | [`admin_gallery.html`](file:///c:/Projects/Cen%20Dio/admin_gallery.html) | Upload image albums, tag photo categories, manage captions, and curate featured galleries. |
| **Messages & Form Inbox** | [`admin_messages.html`](file:///c:/Projects/Cen%20Dio/admin_messages.html) | Manage contact form submissions, parish data updates, and media submission links sent to clergy email. |
| **Catechism Content Editor** | [`admin_catechism.html`](file:///c:/Projects/Cen%20Dio/admin_catechism.html) | Update catechism Q&A topics, liturgical guides, and faith formation articles. |
| **Constitution & Canons Editor**| [`admin_constitution_canons.html`](file:///c:/Projects/Cen%20Dio/admin_constitution_canons.html) | Upload canonical amendments, update article titles, and manage downloadable PDF releases. |
| **User Role Management** | [`admin_users.html`](file:///c:/Projects/Cen%20Dio/admin_users.html) | Grant permissions to Diocesan Staff, Rectors, and Content Editors with activity audit trails. |

---

## 📑 Generated PDF Documentation & Client Deliverables

This repository contains fully formatted, high-resolution PDF deliverables generated directly from HTML/CSS print engines:

- **[EDCP_Website_Structure_Hierarchy.pdf](file:///c:/Projects/Cen%20Dio/EDCP_Website_Structure_Hierarchy.pdf)**: Complete 2-page visual site map and navigation flowchart for Diocesan approval.
- **[EDCP_Client_Information_Checklist.pdf](file:///c:/Projects/Cen%20Dio/EDCP_Client_Information_Checklist.pdf)**: 8.5" x 13" Long Bond client content collection guide for all website sections.
- **[EDCP_Content_Submission_Format.pdf](file:///c:/Projects/Cen%20Dio/EDCP_Content_Submission_Format.pdf)**: Submission templates for Parishes, News, Events, and Ministries.
- **[EDCP_Parish_Information_Submission_Form.pdf](file:///c:/Projects/Cen%20Dio/EDCP_Parish_Information_Submission_Form.pdf)**: 10-page 8.5" x 13" autofilled form with all 55 central diocese congregations and fillable lines for Rectors, Addresses, Contact Details, and Schedules.
- **[EDCP_Database_Mapping_Documentation.pdf](file:///c:/Projects/Cen%20Dio/EDCP_Database_Mapping_Documentation.pdf)**: Complete backend database schema and SQL mapping for v2 expansion.

---

## 🛠 Tech Stack Details

- **Markup**: Semantic HTML5 with strict accessibility structures (`aria-*` labels, WCAG compliant contrast).
- **Styling**: Vanilla CSS3 using CSS Custom Properties (Variables), Flexbox, CSS Grid, and `@media print` query rules for 8.5" x 13" Folio/Long Bond exports.
- **Scripting**: Pure JavaScript (ES6+) with modular component loading (`navbar.js`, `sidebar.js`, `footer.js`), dynamic DOM manipulation, and local storage state persistence.
- **Iconography & Graphics**: Clean SVG graphics and optimized web media assets.

---

## 🚀 How to Run Locally

Since EDCP Web Portal v1.0 is built with **100% pure HTML/JS/CSS**, no compilation or `npm install` is required!

### Option 1: Direct File Preview
Double click on [`index.html`](file:///c:/Projects/Cen%20Dio/index.html) or [`admin_login.html`](file:///c:/Projects/Cen%20Dio/admin_login.html) to open directly in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Local Web Server (Recommended)
Using VS Code **Live Server** extension or terminal command:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```
Then visit `http://localhost:8000/index.html` in your browser.

---

## ✉️ Media & Asset Submission Guidelines

For parish entries, clergy photos, or gallery submissions:
- **Email**: `marcshelbytandawi@gmail.com`
- **Submission Note**: Media assets can be attached directly via email or uploaded to a public Google Drive folder with the link sent via email.

---

## 📜 License

Copyright © 2026 Episcopal Diocese of Central Philippines (EDCP). All rights reserved.
