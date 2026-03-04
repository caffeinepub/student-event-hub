# Student Project Event Website

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full public-facing event website with the following sections:
  - Hero: Event title, tagline, and CTA register button
  - About the Event: Description and key details
  - Why Participate: Benefits/reasons to join
  - Registration Form: Full Name, Email, Phone Number, University/College, Department, Year of Study, plus photo upload (JPEG/PNG, max 5MB)
  - Contact Information section
  - Footer with social media links
- Registration form submission stores data in backend
- In-app confirmation message after successful registration (email is not available)
- Admin dashboard (authenticated): view all registrations, see photo, download entries as CSV
- GDPR consent checkbox on registration form
- Authorization component for admin login

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Select components: `authorization` (admin login), `blob-storage` (photo uploads)
2. Generate Motoko backend:
   - `Registration` data type: id, fullName, email, phone, university, department, yearOfStudy, photoId (blob ref), timestamp, gdprConsent
   - `submitRegistration(data)` -> returns ok or error
   - `getRegistrations()` -> admin-only, returns all registrations
   - `getRegistrationCount()` -> public count
3. Frontend:
   - Public site: Hero, About, WhyParticipate, RegistrationForm, Contact, Footer sections
   - RegistrationForm: fields + photo upload via blob-storage, GDPR checkbox, in-app success state
   - Admin dashboard: protected route, table of registrations with photo thumbnails, CSV export button
   - Smooth scroll animations, blue/black/white theme, mobile responsive
