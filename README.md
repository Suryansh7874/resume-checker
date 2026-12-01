# 🚀 Resume–Job Match Checker

**A lightweight, intelligent resume analyzer that measures how well a candidate's skills align with a job description.**

Resume–Job Match Checker compares resume text against job requirements, calculates a weighted compatibility score, identifies matched and missing skills, and recommends which skills to prioritize.

Built using **HTML, CSS, and Vanilla JavaScript** with no backend, database, external API, or framework.

---

## 🎯 Problem Statement

Job seekers often struggle to understand whether their resumes meet the technical requirements of a particular job.

Traditional keyword matching tools can produce inaccurate results because they:
- Treat aliases like `JS` and `JavaScript` as different skills.
- Fail to recognize technology versions.
- Count repeated mentions multiple times.
- Confuse similar skill names like `Java` and `JavaScript`.
- Treat every skill as equally important.

Our solution addresses these problems through configurable skill normalization, weighted matching, and explainable skill-gap analysis.

## ✨ Key Features

- **Resume Analysis:** Accepts resume content directly as text.
- **Job Description Analysis:** Extracts required skills from the provided job description.
- **Weighted Match Percentage:** Calculates compatibility based on the importance of each required skill.
- **Matched Skills:** Displays skills present in both the resume and job description.
- **Missing Skills:** Identifies job requirements that are absent from the resume.
- **Priority-Based Ranking:** Categorizes missing skills into High, Medium, and Low priority.
- **Actionable Recommendations:** Suggests which missing skills candidates should focus on.
- **Smart Alias Recognition:** Recognizes different names for the same technology.
- **Version Normal

## AI Usage & Prompts Used

We used AI-assisted development to accelerate the implementation of our Resume–Job Match Checker. AI was used as a development assistant for code generation, debugging, test-case creation, and understanding technical concepts.

### AI Tools Used
- **AI Development Environment:** Antigravity
- **Technologies:** HTML, CSS, Vanilla JavaScript
- **Development Approach:** AI-assisted development with manual review, testing, and modifications.

### Prompts Used

**1. Project Planning and Architecture**

> I want to build a Resume–Job Match Checker for a college-level AI Sprint. The application should allow users to paste their resume and a job description, identify matching and missing skills, calculate a match percentage, and provide improvement suggestions. Keep the implementation simple using HTML, CSS, and Vanilla JavaScript. No login, database, or deployment is required.

**2. Skill Extraction and Matching Logic**

> Create a JavaScript-based skill extraction and matching engine. Maintain a predefined skill dictionary containing canonical skill names, aliases, weights, and explanations. The system should recognise equivalent skill names such as JS and JavaScript, prevent false matches such as Java inside JavaScript, and count duplicate skill mentions only once.

**3. Weighted Match Score**

> Implement a weighted skill-matching formula. Calculate the percentage using the total weight of matched required skills divided by the total weight of all recognised skills in the job description, multiplied by 100. Extra skills in the resume should not increase the score.

**4. User Interface**

> Build a clean and responsive interface for a Resume–Job Match Checker. Include resume and job-description text areas, an Analyse button, Reset and Load Example buttons, a match-score display, matched skills, missing skills, extra skills, and improvement suggestions. Use plain HTML, CSS, and JavaScript.

**5. Testing and Edge Cases**

> Generate test cases for a rule-based resume and job-description matching system. Cover skill aliases, duplicate mentions, empty inputs, Java versus JavaScript, Node.js versus JavaScript, SQL versus NoSQL, overlapping skill names, punctuation, whitespace, and realistic resume/job-description examples.

**6. Debugging and Code Improvement**

> Review the implementation for logical errors, incorrect skill extraction, duplicate counting, false positives, and edge cases. Suggest fixes while preserving the existing project architecture and explaining the reasoning behind each change.

### How We Used AI

AI assisted us in:
- Planning the project structure.
- Developing the skill extraction and matching logic.
- Designing the user interface.
- Generating test cases and debugging issues.
- Understanding and improving the implementation.

The final implementation was tested using multiple input combinations, including edge cases, to verify the matching logic and output.

### Important Note

The current application uses a predefined, rule-based skill-matching algorithm. It does not use an LLM to evaluate resumes or generate match scores at runtime. AI was used during development, not as the application's matching engine.
