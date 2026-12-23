<div align="center">

# Marwan Elmallah

### Customer Delivery & IT Coordination · Backend Engineer · SaaS Builder

Dubai, United Arab Emirates · Arabic (native) · English (proficient)

[![Portfolio](https://img.shields.io/badge/Portfolio-marwanelmallah.com-C9A84C?style=for-the-badge)](https://marwanelmallah.com)
[![Kasbio](https://img.shields.io/badge/Kasbio-kasbio.com-16A34A?style=for-the-badge)](https://kasbio.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-marwan--elmallah-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/marwan-elmallah)
[![Email](https://img.shields.io/badge/Email-me%40marwanelmallah.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:me@marwanelmallah.com)

</div>

Engineer with **6+ years** across enterprise delivery, IT infrastructure, and backend software in Egypt and the UAE. I lead customer onboarding and multi-stakeholder coordination for BIM/VDC SaaS at **IPS Energy ME**, and build production software for retail, healthcare, fintech, LMS, and IoT.

## Featured work

### [Kasbio](https://kasbio.com) — Arabic-first ERP & point of sale
Founder and developer of cloud business software for small Arabic-speaking shops.

- Sales/POS, inventory, purchases, expenses, returns/exchange, and daily net-profit reporting
- Online store, table QR ordering, multi-branch operations, and granular employee-role permissions
- Arabic (RTL) and English across workspace, admin, storefront, and transactional email
- **Stack:** Next.js, TypeScript, Node.js, PostgreSQL, Cloudflare, Linux VPS

### EvoSmart Medical Center Management SaaS
Multi-tenant clinical platform covering scheduling, billing, medical history, and real-time workflow notifications.

- Three-tier RBAC (`admin` / `reception` / `doctor`) with JWT and per-role middleware
- Server-Sent Events, centralized audit logging, Docker, and Cloudflare WAF
- Isolated clinic workspaces and custom tenant domains from one deployment

### EvoSmart Finance Management SaaS
Multi-tenant finance platform with double-entry accounting, payroll, assets, and billing.

- Idempotent payment APIs with reconciliation trails
- Employee salary, payslip, overtime, and deduction workflows
- MVP delivered with **15+ REST endpoints in 2 weeks**

### Moodle LMS platforms
Full-cycle Moodle administration and development: deployment, configuration, custom PHP plugins, Boost-based themes, REST API bridges, and SSO integration.

<details>
<summary><strong>Earlier projects</strong></summary>

- **Fatema Center Clinical Backend** — three-tier RBAC, medical-history schema, session lifecycle, and document uploads.
- **n8n Telegram Automation** — Egyptian bank SMS parsing, account inference, Telegram workflow, and Supabase storage.
- **Sales Workflow Web App** — internal lead tracking and reporting; Excel/VBA automation cut manual reporting time by **40%**. [Repository](https://github.com/Marwan-Elmallah/Opportunity-Back)
- **Real-Time Chat Group App** — Socket.io rooms, presence, typing indicators, and MongoDB. [Backend](https://github.com/Marwan-Elmallah/Chat-Group-Back) · [Demo](https://marwan-elmallah.github.io/Chat-Group-Front)
- **Portfolio Builder Backend** — JWT-authenticated REST API with Joi validation and Supabase. [Repository](https://github.com/Marwan-Elmallah/Portfolio_Builder) · [API docs](https://marwan-elmallah.github.io/Own_Portfolio)

</details>

## Core skills

| Area | Technologies & practice |
|---|---|
| Backend | Node.js, NestJS, Express.js, TypeScript, PHP, REST APIs, JWT, RBAC, audit logging, SSE, Socket.io |
| Product & frontend | Next.js, React, Tailwind CSS, Arabic/English i18n, RTL interfaces, ERP/POS workflows |
| Data | PostgreSQL, MySQL, MongoDB, Redis, BullMQ, Sequelize, Supabase, multi-tenant architecture |
| Cloud & DevOps | AWS EC2/S3/IAM, Cloudflare, Docker, DigitalOcean, Render, cPanel, PM2, GitHub Actions, Linux VPS/aaPanel, n8n |
| LMS & integrations | Moodle administration, custom PHP plugins, theming, REST API, SSO/OAuth |
| IT & IoT | Linux, Windows Server, Active Directory, SCCM, Ivanti, Jamf, Teltonika GPS, ZKTeco biometrics, Excel/VBA |
| Networking | CCNA-level networking, fiber-optic/ONT deployment, router and switch configuration |

## Experience

| Period | Role | Company | Location |
|---|---|---|---|
| Sep 2026 – Present | Customer Delivery & IT Coordination Specialist | IPS Energy ME FZCO | Dubai, UAE |
| May 2026 – Sep 2026 | Senior Technical Support Engineer | Bayanat Smart Systems | Ras Al Khaimah, UAE |
| Nov 2025 – Sep 2026 | Backend Engineer (part-time) | EVO Smart Control | UAE |
| Mar 2025 – May 2026 | Technical Support Engineer | Bayanat Smart Systems | Ras Al Khaimah, UAE |
| Feb 2024 – Aug 2024 | Backend Engineer (remote) | Smart Serve | Jordan |
| Nov 2020 – Jan 2025 | Technical Support Engineer | Telecom Egypt | Alexandria, Egypt |

## Selected outcomes

- **98% SLA compliance** supporting 100+ enterprise users
- **30% lower system downtime** through proactive root-cause analysis
- **40% less manual reporting time** through Excel/VBA automation
- **85% first-contact resolution** in advanced network troubleshooting
- **200+ fiber-optic installations**, including ONT and static-IP deployment
- Promoted to **Senior Technical Support Engineer** in May 2026
- **GRA-accredited** in vehicle tracking by the UAE General Regulatory Authority

## Education & certifications

- **B.Sc. Electronics & Communications Engineering** — Alexandria Institute of Engineering & Technology (AIET), 2020
- **Vehicle Tracking System Accreditation** — UAE General Regulatory Authority (GRA), active
- **CCNA-level networking** — Cisco curriculum

## Contact

Open to customer delivery / IT coordination, backend engineering, Moodle/LMS development, technical consulting, and SaaS collaboration.

[Portfolio](https://marwanelmallah.com) · [Kasbio](https://kasbio.com) · [LinkedIn](https://www.linkedin.com/in/marwan-elmallah) · [Email](mailto:me@marwanelmallah.com) · [WhatsApp](https://wa.me/971588120178)

---

<details>
<summary><strong>Portfolio site deployment</strong></summary>

From the repository root on the Linux host, set `PORT` in `.env` to the portfolio port configured in the reverse proxy, then run:

```sh
npm ci
npm run build:start
```

The command starts the production server only if the build succeeds. Keep it running under the host's process manager. Production `start` preloads the repo-root `.env` before Next.js runs and ignores any inherited `PORT` from the process manager. Use `npm run dev` only for development. If using the contact form, set the `NEXT_PUBLIC_EMAILJS_*` variables before building.

After deployment, verify the `marwanelmallah.com` property in [Google Search Console](https://search.google.com/search-console/), submit `https://marwanelmallah.com/sitemap.xml`, then use URL Inspection on `https://marwanelmallah.com/` to check the canonical and request indexing. The homepage is the indexable page; the downloadable CV remains publicly available but is marked `noindex` separately. `/llms.txt` is an optional plain-text guide, not a requirement for Google Search or a guarantee of citations.

</details>
