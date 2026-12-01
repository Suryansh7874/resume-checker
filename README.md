# Resume–Job Match Checker

A smart resume analyzer that compares a candidate's resume with a job description to determine how well they fit the role. It identifies matching skills, highlights missing skills, calculates a match percentage, and prioritizes the skills candidates should learn or add to improve their chances.

## 🚀 Problem Statement

Job seekers often apply for positions without knowing how closely their resume aligns with the job requirements. They may overlook important skills, keywords, or technologies mentioned in the job description.

**Resume–Job Match Checker** solves this problem by automatically analyzing both documents and providing actionable insights instead of just a basic similarity score.

## ✨ Features

- **Match Percentage** – Calculates an overall compatibility score between the resume and job description.
- **Matched Skills** – Identifies skills and technologies present in both the resume and the job requirements.
- **Missing Skills Analysis** – Highlights skills required by the job but absent from the resume.
- **Skill Priority Ranking** – Ranks missing skills based on their importance in the job description.
- **Smart Skill Normalization** – Recognizes equivalent skill names and variations.
  - `JS` → `JavaScript`
  - `Javascript` → `JavaScript`
  - `Node.js` → `Node.js`
  - `React v18` → `React`
  - `Java 21` → `Java`
- **Case-Insensitive Matching** – Matches skills regardless of capitalization.
- **Actionable Recommendations** – Suggests which missing skills the candidate should focus on learning first.

## 🛠️ How It Works

1. **Input Collection** – The user provides their resume and the job description as text.
2. **Text Preprocessing** – Text is cleaned, tokenized, and normalized to handle different skill formats, versions, and capitalization.
3. **Skill Extraction** – Relevant technical and professional skills are extracted from both texts.
4. **Skill Matching** – The extracted skills are compared using normalized skill names and aliases.
5. **Match Score Calculation** – An overall percentage is calculated based on the overlap between resume skills and job-required skills.
6. **Gap Analysis** – Skills present in the job description but missing from the resume are identified.
7. **Priority Ranking** – Missing skills are ranked based on their relevance and importance in the job description.
8. **Final Report** – The user receives a match percentage, matched skills, missing skills, and recommendations.

## 📊 Output

The tool generates a structured report containing:

| Output | Description |
|---|---|
| **Match Percentage** | Overall resume-to-job compatibility score |
| **Matched Skills** | Skills found in both the resume and job description |
| **Missing Skills** | Skills required by the job but not detected in the resume |
| **Priority Ranking** | Missing skills ranked by importance |
| **Recommendations** | Suggestions for improving resume alignment |

### Example Output

```text
Resume–Job Match Score: 78%

Matched Skills:
✓ JavaScript
✓ React
✓ Node.js
✓ Git
✓ REST APIs

Missing Skills:
1. TypeScript       — High Priority
2. Docker          — High Priority
3. AWS             — Medium Priority
4. Redis           — Low Priority

Recommended Focus:
1. Learn TypeScript
2. Understand Docker fundamentals
3. Gain practical AWS experience
4. Explore Redis
```

## 🧠 Skill Matching Logic

The system uses **skill normalization** to avoid treating different representations of the same skill as different entities.

### 1. Normalization

Before comparison, skills are converted into a standard representation.

| Input Variations | Normalized Skill |
|---|---|
| JS, Javascript, JavaScript | JavaScript |
| React, React.js, React v18 | React |
| Node, NodeJS, Node.js | Node.js |
| Python 3, Python 3.12 | Python |
| Java 17, Java 21 | Java |
| PostgreSQL, Postgres | PostgreSQL |

### 2. Matching

After normalization:

- Skills found in both texts are classified as **Matched Skills**.
- Skills found only in the job description are classified as **Missing Skills**.
- Skills found only in the resume can optionally be classified as **Additional Skills**.

### 3. Priority Ranking

Missing skills can be prioritized using factors such as:

- Frequency in the job description.
- Explicitly mentioned required skills.
- Importance in the job requirements section.
- Whether the skill is a core technology for the role.

## 💡 Why This Project?

- Helps job seekers identify skill gaps before applying.
- Makes resume tailoring easier and more efficient.
- Provides clear and actionable feedback.
- Avoids inaccurate matching caused by capitalization, spelling variations, or technology versions.
- Encourages targeted learning rather than random skill acquisition.

## 🔮 Future Enhancements

- Resume upload support (PDF/DOCX).
- AI-powered resume improvement suggestions.
- ATS-friendly resume analysis.
- Job role recommendations based on existing skills.
- Learning roadmap for missing skills.
- Resume bullet-point optimization.
- Multiple job description comparison.
- Dashboard showing skill coverage across different job roles.

## 👨‍💻 Use Cases

- Students preparing for internships and placements.
- Fresh graduates applying for entry-level jobs.
- Professionals switching careers.
- Candidates preparing for technical interviews.
- Job seekers tailoring resumes for different roles.

---

> **Disclaimer:** The match percentage is an estimate based on detected skills and matching logic. It does not guarantee selection or accurately represent a recruiter's evaluation.

