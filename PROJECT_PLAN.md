# SATMaster Project Plan

## 1. Project Initialization

### Objective
Establish a [`Next.js`](package.json) 15 application foundation with [`TypeScript`](package.json), [`Tailwind CSS`](package.json) v4, [`shadcn/ui`](PROJECT_PLAN.md), and a Supabase-backed data layer, aligned to a Deep Blue enterprise visual system.

### Initialization Steps
1. Create the app with the App Router, TypeScript, ESLint, and src directory enabled.
   - Command flow:
     - `npx create-next-app@latest satmaster`
     - Choose App Router
     - Choose TypeScript
     - Choose ESLint
     - Choose src directory
2. Install and verify styling dependencies.
   - Ensure [`tailwindcss`](package.json:7) is aligned to v4.
   - In a Next.js setup, prefer the official PostCSS-based or framework-native Tailwind integration rather than the currently installed [`@tailwindcss/vite`](package.json:4), because Vite-specific integration is not the standard path for Next.js.
3. Initialize [`shadcn/ui`](PROJECT_PLAN.md).
   - Run `npx shadcn@latest init`
   - Configure style base, alias mapping, and component output paths
   - Add initial components such as Button, Card, Input, Badge, Progress, Tabs, and Sheet
4. Configure design tokens for the Deep Blue theme.
   - Primary background: deep navy
   - Secondary background: blue-black glass surface
   - Accent: electric blue and cyan
   - Text: cool white and slate-blue hierarchy
   - Effects: subtle blur, glass panels, soft border glow, enterprise-grade contrast
5. Configure shared application structure.
   - [`src/app`](PROJECT_PLAN.md) for routes and layouts
   - [`src/components`](src/components) for reusable UI
   - [`src/services`](src/services) for Supabase client utilities
   - [`src/types`](src/types) for database and domain typings
6. Add environment configuration.
   - [`NEXT_PUBLIC_SUPABASE_URL`](.env.example)
   - [`NEXT_PUBLIC_SUPABASE_ANON_KEY`](.env.example)
7. Establish baseline pages.
   - Landing page route
   - Student dashboard route
   - Test interface route

### Recommended Initialization Deliverables
- Next.js 15 app scaffolded
- Tailwind v4 wired for Next.js
- shadcn/ui initialized and tokenized for Deep Blue branding
- Supabase client configured in [`src/services/supabaseClient.ts`](src/services/supabaseClient.ts)
- Typed database contract maintained in [`src/types/database.ts`](src/types/database.ts)

## 2. Database Schema - Supabase

### Design Goals
- Support authenticated student accounts
- Store SAT-style multiple-choice questions
- Record and query student performance over time
- Keep schema straightforward for early product iteration

### Table: `users`
Purpose: store platform user profile data associated with Supabase Auth.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key, references auth user id |
| `email` | `text` | Unique, indexed |
| `full_name` | `text` | Student display name |
| `role` | `text` | Default `student`, allows future `admin` |
| `target_score` | `integer` | Optional goal tracking |
| `created_at` | `timestamptz` | Default `now()` |
| `updated_at` | `timestamptz` | Default `now()` |

### Table: `questions`
Purpose: store SAT question bank entries for practice and testing.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `section` | `text` | Example: `math`, `reading`, `writing` |
| `difficulty` | `text` | Example: `easy`, `medium`, `hard` |
| `prompt` | `text` | The question stem |
| `option_a` | `text` | Multiple-choice option A |
| `option_b` | `text` | Multiple-choice option B |
| `option_c` | `text` | Multiple-choice option C |
| `option_d` | `text` | Multiple-choice option D |
| `correct_answer` | `text` | Allowed values should map to `A`, `B`, `C`, or `D` |
| `explanation` | `text` | Optional answer explanation |
| `created_at` | `timestamptz` | Default `now()` |

### Table: `test_results`
Purpose: store completed test attempts and summary scoring data.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `user_id` | `uuid` | Foreign key to `users.id` |
| `score` | `integer` | Overall scaled or mock score |
| `correct_answers` | `integer` | Count of correct responses |
| `total_questions` | `integer` | Total answered questions |
| `section` | `text` | Optional per-section tracking |
| `completed_at` | `timestamptz` | Timestamp of submission |
| `created_at` | `timestamptz` | Default `now()` |

### Relationship Summary
```mermaid
erDiagram
    users ||--o{ test_results : owns
    users {
        uuid id
        text email
        text full_name
        text role
    }
    questions {
        uuid id
        text prompt
        text option_a
        text option_b
        text option_c
        text option_d
        text correct_answer
    }
    test_results {
        uuid id
        uuid user_id
        int score
        int correct_answers
        int total_questions
    }
```

### Schema Implementation Notes
- Use Row Level Security on all tables
- Allow users to read and update only their own profile row
- Allow students to read approved question records
- Allow users to insert and read only their own test results
- Generate TypeScript types from Supabase and sync them into [`src/types/database.ts`](src/types/database.ts)

## 3. Core UI Components

### A. Landing Page Hero
Purpose: convert visitors into trial users with a polished, enterprise SAT-prep first impression.

#### Required Content Blocks
- Clear value proposition headline
- Supporting copy focused on score improvement and structured preparation
- Primary CTA for starting practice
- Secondary CTA for viewing dashboard or demo flow
- Visual proof area with mock stats, trust indicators, or score uplift callouts

#### Visual Direction
- Full-width navy gradient background
- Cyan accent glow around CTA and key metrics
- Glassmorphism card overlay with subtle blur and border transparency
- Professional spacing and premium typography hierarchy

### B. Student Dashboard
Purpose: provide a concise performance overview after login.

#### Required Widgets
- Welcome card with user name
- Mock score summary card
- Progress indicator toward target score
- Recent test result list or summary tiles
- CTA to begin another practice test

#### Example Mock Data
- Current score: 1280
- Target score: 1450
- Tests completed: 6
- Accuracy: 78 percent

### C. Test Interface
Purpose: present an SAT-style question interaction with minimal friction.

#### Required Elements
- Section label and question number
- Question prompt area
- Four answer choices displayed as selectable cards or radio options
- Submit button
- Optional explanation or feedback panel after submission

#### Interaction Expectations
- Only one answer can be selected at a time
- Submit remains disabled until a choice is selected
- On submit, capture whether the answer is correct
- Result can later be persisted to `test_results`

## 4. Suggested Implementation Sequence

1. Scaffold Next.js 15 application and verify TypeScript setup.
2. Replace Vite-oriented Tailwind integration with the correct Next.js Tailwind v4 configuration.
3. Initialize shadcn/ui and define Deep Blue design tokens.
4. Configure Supabase environment variables and shared client.
5. Create Supabase tables and policies.
6. Generate database typings into [`src/types/database.ts`](src/types/database.ts).
7. Build the Landing Page Hero.
8. Build the Student Dashboard with mock score data.
9. Build the Test Interface using a single mock question with four options.
10. Connect dashboard and test flow to real Supabase data.

## 5. Initial Deliverable Scope

The first implementation milestone should produce:
- A branded landing page matching the Deep Blue enterprise theme
- A dashboard with mock analytics presentation
- A question interface with four answer options and submit behavior
- A Supabase schema ready for users, questions, and test results
- A typed foundation that supports later authentication, analytics, and adaptive testing
