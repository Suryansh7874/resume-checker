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
