# Premium Land Intelligence & Transaction Platform
## Product Requirements Document (PRD) & Architecture Plan

### 1. Product Structure & Vision
**Goal**: A premium, high-trust, monochrome web platform for land discovery, verification, and transactions in India. 
**Vibe**: Elite, architectural, fintech-level security, monochrome (black, white, neutral greys), ultra-fast, and trustworthy. Not a classifieds site.

**Core Pillars:**
- **Discovery**: Land Bank and Verified Parcels with precise filtering.
- **Verification**: Government land record integration (API-driven).
- **Transaction**: Best-offer negotiation and structured offer timeline.
- **Management**: Admin CRM, Seller dashboard, and Buyer tracking.

### 2. User Roles & Permissions
1. **Buyer (Consumer/Investor)**: Can browse, save, compare, view verified records, and submit/negotiate offers.
2. **Seller (Owner/Agent)**: Can create listings, upload proof documents, and respond to offers.
3. **Admin / Platform Operator**: Full access to the CRM, can approve/reject listings, verify data, monitor negotiations, and manage users.
4. **Verified Legal / Ops**: Specialized admin role focused purely on verifying documents against government records and changing parcel verification states.

### 3. Main Workflows
- **Discovery Flow**: Landing Page -> Global Search / Map View -> Parcel List -> Parcel Detail Page (PDP).
- **Verification Flow**: API Fetch of Govt Records -> Fallback to Document Upload -> Ops Team Manual Verification -> Badge Awarded (Verified/Unverified/Pending).
- **Negotiation Flow**: Buyer Submits Offer -> Seller Notified -> Seller Accepts/Rejects/Counters -> Audit Trail Logged -> Deal Closed.
- **Listing Flow**: Seller creates draft -> Uploads documents -> Platform validates -> Ops reviews -> Listing goes Live.

### 4. Database Entities (Data Model)
Using PostgreSQL with Prisma ORM.

**User**
- `id`, `email`, `phone`, `role` (BUYER, SELLER, ADMIN, OPS), `name`, `preferences` (JSON), `createdAt`, `updatedAt`

**Parcel (Listing)**
- `id`, `sellerId`, `surveyNumber`, `title`, `description`, `area`, `unit`, `askingPrice`, `status` (DRAFT, UNDER_REVIEW, VERIFIED, LIVE, OFFER_RECEIVED, CLOSED)
- `location` (JSON or PostGIS Point), `district`, `village`, `state`
- `zoning`, `usageType`

**GovernmentRecord (Linked to Parcel)**
- `id`, `parcelId`, `sourceId`, `ownerName`, `encumbranceStatus`, `mutationHistory` (JSON), `lastFetchedAt`, `verificationStatus` (VERIFIED, DISCREPANCY, UNVERIFIED)

**Document**
- `id`, `parcelId`, `uploaderId`, `type` (TITLE_DEED, ENCUMBRANCE_CERT, ID_PROOF), `fileUrl`, `status` (PENDING, APPROVED, REJECTED)

**Offer (Negotiation)**
- `id`, `parcelId`, `buyerId`, `sellerId`, `amount`, `status` (SUBMITTED, COUNTERED, ACCEPTED, REJECTED, WITHDRAWN), `message`, `createdAt`

**AuditLog / Activity**
- `id`, `userId`, `action` (VIEW, SEARCH, OFFER, STATUS_CHANGE), `entityId`, `entityType`, `metadata` (JSON), `timestamp`

### 5. API Requirements
- `GET /api/parcels` - List and filter parcels
- `GET /api/parcels/:id` - Get parcel details
- `POST /api/parcels` - Create new listing
- `GET /api/records/fetch?survey=:id` - Abstracted endpoint to fetch from Govt API
- `POST /api/offers` - Submit a new offer
- `PATCH /api/offers/:id` - Update offer status
- `POST /api/documents/upload` - Secure file upload
- `GET /api/admin/analytics` - Platform metrics

### 6. Scalable Backend Architecture
- **Framework**: Next.js (App Router) for Server-Side Rendering (SEO & Performance).
- **Database**: PostgreSQL (managed via Prisma ORM for type safety).
- **API Layer**: Next.js Route Handlers for standard operations; an Adapter Pattern for the Government API integration to easily swap/add state-specific APIs without rewriting core logic.
- **Storage**: AWS S3 (or equivalent) for document storage.
- **Auth**: NextAuth.js (session or JWT) with Role-Based Access Control (RBAC).

### 7. Premium UX System (Design Guidelines)
- **Palette**: `#000000` (Background/Text), `#FFFFFF` (Background/Text), `#F3F4F6` (Light borders/backgrounds), `#9CA3AF` (Muted text), `#111827` (Deep dark cards).
- **Typography**: Inter, Helvetica Neue, or a premium geometric sans-serif (e.g., Space Grotesk for headers, Inter for body).
- **Layout**: Architectural. Thin 1px borders (`border-gray-200` or `border-gray-800`), generous padding (`p-8`, `p-12`), stark contrasts.
- **Motion**: Framer Motion for elegant page transitions, subtle staggered list load-ins, and slow, deliberate modal reveals. No bouncy or playful animations.

### 8. Development Roadmap
- **Phase 1: Foundation**: Auth, Database Schema, Next.js Setup, UI Kit (Tailwind + Framer Motion).
- **Phase 2: Core Platform**: Parcel creation, listing page, detailed parcel view, basic search.
- **Phase 3: Intelligence & Verification**: Govt API Adapter scaffold, document upload, verification workflows.
- **Phase 4: Transactions**: Offer system, negotiation timeline UI.
- **Phase 5: Admin & Polish**: CRM dashboard, audit logs, final Framer Motion polish.
