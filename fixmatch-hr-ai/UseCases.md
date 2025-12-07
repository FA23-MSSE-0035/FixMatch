# FixMatch - Use Cases & Design

## Use Case 1: Recruiter Analyzes Candidate Resume

### Overview
| Attribute | Description |
|-----------|-------------|
| **Actor** | HR Recruiter |
| **Trigger** | Recruiter receives a new job application and wants to evaluate candidate fit |
| **Preconditions** | - Recruiter has access to candidate's resume text<br>- Job description is defined<br>- System is accessible via browser |

### Main Flow

```
1. Recruiter opens FixMatch application
2. Recruiter pastes the candidate's resume text in the "Resume" field
3. Recruiter pastes the job description in the "Job Description" field
4. Recruiter clicks "Analyze Match" button
5. System displays loading indicator while processing
6. System shows analysis results with:
   - Overall match percentage
   - Education score and details
   - Skills score with matched/missing/additional skills
   - Experience score with gaps and strengths
7. Recruiter reviews the detailed breakdown
8. Recruiter clicks "Download PDF Report" to save analysis
```

### Alternate Flows

| Scenario | Flow |
|----------|------|
| **Empty Input** | System shows error toast: "Please enter both resume and job description" |
| **AI Service Error** | System displays error message and allows retry |
| **Network Failure** | System shows connection error with retry option |

### Postconditions
- Recruiter has clear understanding of candidate-job fit
- PDF report is downloaded for record-keeping

---

## Use Case 2: Candidate Self-Evaluates Job Fit

### Overview
| Attribute | Description |
|-----------|-------------|
| **Actor** | Job Candidate |
| **Trigger** | Candidate wants to know if they should apply for a specific job |
| **Preconditions** | - Candidate has their resume ready<br>- Candidate has found a job posting they're interested in |

### Main Flow

```
1. Candidate opens FixMatch application
2. Candidate pastes their resume text
3. Candidate copies job description from job posting
4. Candidate pastes job description into the system
5. Candidate clicks "Analyze Match"
6. System processes and displays match analysis
7. Candidate reviews:
   - Overall compatibility score
   - Which skills they have vs. what's required
   - Experience alignment with requirements
   - Education match status
8. Candidate identifies skill gaps to address
9. Candidate downloads PDF for reference
```

### Alternate Flows

| Scenario | Flow |
|----------|------|
| **Low Match Score** | System still provides constructive feedback on gaps |
| **Missing Sections** | AI handles incomplete resumes gracefully |

### Postconditions
- Candidate understands their fit level
- Candidate knows which skills to develop
- Candidate can make informed decision about applying

---

## Use Case 3: Hiring Manager Reviews Shortlist

### Overview
| Attribute | Description |
|-----------|-------------|
| **Actor** | Hiring Manager |
| **Trigger** | Manager needs to justify candidate selection for interview |
| **Preconditions** | - Manager has narrowed candidates to a shortlist<br>- Each candidate's resume is available |

### Main Flow

```
1. Manager opens FixMatch
2. For each candidate in shortlist:
   a. Paste candidate resume
   b. Paste same job description
   c. Click "Analyze Match"
   d. Download PDF report
   e. Clear inputs for next candidate
3. Manager compiles PDF reports
4. Manager uses reports to justify interview selections
5. Manager shares reports with HR team
```

### Alternate Flows

| Scenario | Flow |
|----------|------|
| **Comparing Candidates** | Manager saves multiple PDFs with candidate names |
| **Unexpected Results** | Manager can re-run analysis to verify |

### Postconditions
- Manager has documented evidence for candidate selection
- Hiring decision is data-driven and defensible

---

## High-Level System Design

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                          │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                     React Application                        ││
│  │  ┌───────────┐  ┌───────────┐  ┌───────────────────────────┐││
│  │  │  Header   │  │   Input   │  │     Results Section       │││
│  │  │ Component │  │  Section  │  │  ┌─────┐ ┌─────┐ ┌─────┐  │││
│  │  └───────────┘  │           │  │  │Edu  │ │Skill│ │ Exp │  │││
│  │                 │ Resume    │  │  │Card │ │Card │ │Card │  │││
│  │                 │ + JD      │  │  └─────┘ └─────┘ └─────┘  │││
│  │                 │ TextAreas │  │                           │││
│  │                 └───────────┘  │  ┌─────────────────────┐  │││
│  │                                │  │   PDF Generator     │  │││
│  │                                │  └─────────────────────┘  │││
│  │                                └───────────────────────────┘││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS POST
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SUPABASE EDGE FUNCTION                        │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                   analyze-resume                             ││
│  │                                                              ││
│  │  1. Receive resume + JD                                      ││
│  │  2. Construct AI prompt                                      ││
│  │  3. Call Lovable AI (Gemini 2.5 Flash)                       ││
│  │  4. Parse JSON response                                      ││
│  │  5. Return structured analysis                               ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ API Call
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      LOVABLE AI SERVICE                          │
│                   (Google Gemini 2.5 Flash)                      │
│                                                                  │
│  - Analyzes resume content                                       │
│  - Extracts skills, experience, education                        │
│  - Compares against job requirements                             │
│  - Generates match scores and insights                           │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  User    │────▶│  React   │────▶│  Edge    │────▶│    AI    │
│  Input   │     │   App    │     │ Function │     │  Model   │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
     │                │                │                │
     │   Resume +     │   HTTP POST    │   Prompt +     │
     │   Job Desc     │   Request      │   Context      │
     │                │                │                │
     ▼                ▼                ▼                ▼
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  Text    │     │  State   │     │  JSON    │     │ Analysis │
│  Input   │     │  Update  │     │ Response │     │  Result  │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
                      │                │
                      │◀───────────────┘
                      │
                      ▼
               ┌──────────┐
               │  Render  │
               │ Results  │
               │ + PDF    │
               └──────────┘
```

### Component Structure

```
src/
├── pages/
│   └── Index.tsx           # Main page with state management
├── components/
│   ├── Header.tsx          # App header with branding
│   ├── InputSection.tsx    # Resume + JD text inputs
│   ├── ResultsSection.tsx  # Analysis results display
│   ├── ScoreCircle.tsx     # Circular progress indicator
│   └── AnalysisCard.tsx    # Individual analysis cards
├── utils/
│   └── pdfGenerator.ts     # PDF report generation
├── types/
│   └── analysis.ts         # TypeScript interfaces
└── supabase/
    └── functions/
        └── analyze-resume/ # Edge function for AI analysis
```

### Key Data Structures

```typescript
interface ResumeAnalysis {
  overallScore: number;
  summary: string;
  education: {
    score: number;
    details: string;
    matches: string[];
    gaps: string[];
  };
  skills: {
    score: number;
    matched: string[];
    missing: string[];
    additional: string[];
  };
  experience: {
    score: number;
    details: string;
    strengths: string[];
    gaps: string[];
  };
  keyInsights: string[];
}
```
