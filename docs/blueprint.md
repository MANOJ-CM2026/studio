# **App Name**: MediTrack Pro

## Core Features:

- User Authentication: Secure user authentication with Firebase, supporting different roles (Admin, Doctor, Staff).
- Patient Management: CRUD operations for patient records stored in Firestore, including search and filtering.
- Doctor Management: CRUD operations for doctor profiles stored in Firestore, including specialization and consultation fees.
- Medicine Inventory: Track medicine inventory levels and display low stock warnings, manage expiry dates using Firestore.
- Billing System: Generate and manage bills, including automatic calculations of totals, taxes, and due amounts. All information stored in Firestore.
- Invoice Generation: Generate medical invoices as print-ready documents and PDF downloads, ensuring accurate reflection of billing data from Firestore.
- AI-Powered Medical Note Summarization: Summarize doctor's notes using AI, for a quicker overview of patient history. The tool can decide if notes are recent and valid enough to incorporate into a summary.

## Style Guidelines:

- Primary color: Soft teal (#74c69d) to evoke a sense of calm and healing, fitting for a hospital environment.
- Background color: Light gray (#f0f5f2) provides a clean, neutral backdrop that aligns with the professional aesthetic of a hospital application.
- Accent color: Light blue (#a7d9ed) to highlight key UI elements and actions, such as buttons and interactive components.
- Body and headline font: 'Inter', a sans-serif, will provide a clean and modern user interface. Note: currently only Google Fonts are supported.
- Code font: 'Source Code Pro' for any displayed code snippets, a monospaced font. Note: currently only Google Fonts are supported.
- Use clear, professional icons from a consistent set (e.g., Font Awesome) to represent actions and categories.
- Employ a consistent grid layout with rounded cards and subtle shadows to maintain a modern and clean design.