/**
 * Automated Test Suite for Resume–Job Match Checker.
 * Runs in Node.js (`node tests.js`) and in the browser (`tests.html`).
 */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    const matcher = require("./matcher.js");
    const { SKILL_DICTIONARY } = require("./skills.js");
    const results = factory(matcher, SKILL_DICTIONARY);
    if (require.main === module) {
      const failed = results.filter((r) => !r.passed);
      for (const r of results) {
        const icon = r.passed ? "PASS" : "FAIL";
        console.log(`[${icon}] ${r.name}${r.error ? ` — ${r.error}` : ""}`);
      }
      console.log(`\n${results.length - failed.length}/${results.length} tests passed.`);
      process.exitCode = failed.length > 0 ? 1 : 0;
    }
    module.exports = results;
  } else {
    root.TEST_RESULTS = factory(root.ResumeMatcher, root.SKILL_DICTIONARY);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (matcher, dictionary) {
  "use strict";

  const tests = [];

  function assert(condition, message) {
    if (!condition) {
      throw new Error(message || "Assertion failed");
    }
  }

  function assertEqual(actual, expected, label) {
    if (actual !== expected) {
      throw new Error(`${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
    }
  }

  function test(name, fn) {
    try {
      fn();
      tests.push({ name, passed: true, error: null });
    } catch (err) {
      tests.push({ name, passed: false, error: err.message });
    }
  }

  // 1. JS in resume and JavaScript in JD should match
  test("1. JS in resume matches JavaScript in JD", () => {
    const res = matcher.analyseMatch("Skills: JS", "Looking for JavaScript developer", dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 100, "matchPercentage");
    assertEqual(res.matchedSkills[0].canonical, "JavaScript", "canonical");
  });

  // 2. NodeJS and Node.js should match
  test("2. NodeJS in resume matches Node.js in JD", () => {
    const res = matcher.analyseMatch("Built APIs with NodeJS", "Required: Node.js", dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 100, "matchPercentage");
    assertEqual(res.matchedSkills[0].canonical, "Node.js", "canonical");
  });

  // 3. React 18 and React should match
  test("3. React 18 in resume matches React in JD", () => {
    const res = matcher.analyseMatch("Frontend: React 18 and CSS", "Required: React", dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 100, "matchPercentage");
    assertEqual(res.matchedSkills[0].canonical, "React", "canonical");
  });

  // 4. Java must NOT match JavaScript
  test("4a. Java in JD must NOT match JavaScript in resume", () => {
    const res = matcher.analyseMatch("Expert in JavaScript and React", "Required: Java", dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 0, "matchPercentage");
    assertEqual(res.matchedSkills.length, 0, "matched count");
    assertEqual(res.missingSkills[0].canonical, "Java", "missing skill");
  });

  test("4b. JavaScript in JD must NOT match Java in resume", () => {
    const res = matcher.analyseMatch("5 years of Core Java 17", "Required: JavaScript", dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 0, "matchPercentage");
    assertEqual(res.missingSkills[0].canonical, "JavaScript", "missing skill");
  });

  // 5. Repeated Python mentions count only once
  test("5. Repeated Python mentions count only once", () => {
    const resume = "Python, Python 3.12, python, PYTHON scripting, Python";
    const jd = "Required: Python, Python 3, Docker";
    const res = matcher.analyseMatch(resume, jd, dictionary);
    assert(res.ok, "Expected ok=true");
    // Python weight=5, Docker weight=4 => 5 / 9 * 100 = 55.6%
    assertEqual(res.matchedCount, 1, "matchedCount");
    assertEqual(res.requiredCount, 2, "requiredCount");
    assertEqual(res.matchedWeight, 5, "matchedWeight");
    assertEqual(res.totalRequiredWeight, 9, "totalRequiredWeight");
    assertEqual(res.matchPercentage, 55.6, "matchPercentage");
  });

  // 6. Empty resume gives 0% when JD has recognised skills
  test("6. Empty resume gives 0% when JD has recognised skills", () => {
    const res = matcher.analyseMatch("   \n\t  ", "Need Python and SQL", dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 0, "matchPercentage");
    assertEqual(res.matchedCount, 0, "matchedCount");
    assertEqual(res.missingSkills.length, 2, "missingSkills length");
    assert(res.notices.length > 0, "Expected helpful empty-resume notice");
  });

  // 7. Empty JD produces a validation message
  test("7. Empty JD produces a validation message", () => {
    const res = matcher.analyseMatch("React, Node.js", "   \n  ", dictionary);
    assertEqual(res.ok, false, "ok");
    assertEqual(res.errorType, "EMPTY_JD", "errorType");
    assert(res.message.length > 0, "Expected non-empty validation message");
  });

  // 8. No recognised skills produces a clear message
  test("8a. JD with no recognised skills produces a clear message", () => {
    const res = matcher.analyseMatch("Python, Java", "Looking for a hardworking team player", dictionary);
    assertEqual(res.ok, false, "ok");
    assertEqual(res.errorType, "NO_JD_SKILLS", "errorType");
    assert(res.message.toLowerCase().includes("no recognised skills"), "Expected clear message");
  });

  test("8b. Resume with no recognised skills gives 0% and a clear notice", () => {
    const res = matcher.analyseMatch("Hardworking fast learner", "Required: React and Docker", dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 0, "matchPercentage");
    assert(res.notices.length > 0, "Expected clear notice for unrecognised resume skills");
  });

  // 9. C++ aliases & case insensitivity
  test("9. C++ aliases (cpp, C plus plus) match C++", () => {
    const res1 = matcher.analyseMatch("Proficient in cpp", "Requires C++", dictionary);
    assertEqual(res1.matchPercentage, 100, "cpp match");
    const res2 = matcher.analyseMatch("Built engine in c plus plus", "Requires C++17", dictionary);
    assertEqual(res2.matchPercentage, 100, "c plus plus match");
  });

  // 10. MongoDB & Java Script aliases
  test("10. Mongo DB and Java Script aliases normalize properly", () => {
    const res = matcher.analyseMatch(
      "Worked with mongo db and java script",
      "Stack: MongoDB, JavaScript",
      dictionary
    );
    assertEqual(res.matchPercentage, 100, "matchPercentage");
    assertEqual(res.matchedCount, 2, "matchedCount");
  });

  // 11. Node.js does NOT falsely trigger JavaScript via '.js'
  test("11. Node.js does not falsely match JS/JavaScript", () => {
    const res = matcher.analyseMatch("Backend: Node.js", "Need Node.js and JavaScript", dictionary);
    assertEqual(res.matchedCount, 1, "matchedCount");
    assertEqual(res.matchedSkills[0].canonical, "Node.js", "matched skill");
    assertEqual(res.missingSkills[0].canonical, "JavaScript", "missing skill");
  });

  // 12. SQL does NOT falsely match NoSQL or PostgreSQL
  test("12. SQL does not falsely match inside NoSQL or PostgreSQL", () => {
    const res = matcher.analyseMatch(
      "Experience with NoSQL and PostgreSQL",
      "Required: SQL",
      dictionary
    );
    assertEqual(res.matchedCount, 0, "SQL should not match NoSQL/PostgreSQL");
    assertEqual(res.matchPercentage, 0, "matchPercentage");
  });

  // 13. Extra skills in resume do not alter score
  test("13. Extra resume skills appear separately and do not affect score", () => {
    const res = matcher.analyseMatch(
      "Python, AWS, Docker, Figma, React",
      "Required: Python, Kubernetes",
      dictionary
    );
    assertEqual(res.matchedCount, 1, "matchedCount");
    assertEqual(res.missingSkills[0].canonical, "Kubernetes", "missing skill");
    assert(res.extraSkills.some((s) => s.canonical === "Figma"), "Figma should be in extraSkills");
    assert(res.extraSkills.some((s) => s.canonical === "Docker"), "Docker should be in extraSkills");
    // Python (5) / (Python 5 + Kubernetes 4) = 55.6%
    assertEqual(res.matchPercentage, 55.6, "matchPercentage");
  });

  // 14. Missing skills ranked highest weight first with priority and whyItMatters
  test("14. Missing skills are ranked highest weight first", () => {
    const res = matcher.analyseMatch(
      "HTML",
      "Required: Bootstrap, Linux, AWS, HTML",
      dictionary
    );
    // Missing: AWS (5, High), Linux (3, Medium), Bootstrap (2, Low)
    assertEqual(res.missingSkills.length, 3, "missing length");
    assertEqual(res.missingSkills[0].canonical, "AWS", "rank 1");
    assertEqual(res.missingSkills[0].priority, "High", "rank 1 priority");
    assertEqual(res.missingSkills[1].canonical, "Linux", "rank 2");
    assertEqual(res.missingSkills[1].priority, "Medium", "rank 2 priority");
    assertEqual(res.missingSkills[2].canonical, "Bootstrap", "rank 3");
    assertEqual(res.missingSkills[2].priority, "Low", "rank 3 priority");
    assert(res.missingSkills[0].whyItMatters.length > 0, "whyItMatters populated");
  });

  // 15. Extra spaces, punctuation, and line breaks
  test("15. Handles irregular whitespace, punctuation, and line breaks", () => {
    const messyResume = "\n\n  •  REACT.JS ,  (Python 3.12);\r\n\tNode   JS / C++!  \n";
    const messyJd = "Must have:\n- React 18\n- Python\n- Node.js\n- CPP";
    const res = matcher.analyseMatch(messyResume, messyJd, dictionary);
    assert(res.ok, "Expected ok=true");
    assertEqual(res.matchPercentage, 100, "matchPercentage");
    assertEqual(res.matchedCount, 4, "matchedCount");
  });

  // 16. Compound skills do not double-extract shorter substrings
  test("16. Compound skills (Tailwind CSS, React Native) do not double-count base skills", () => {
    const res = matcher.analyseMatch(
      "Built mobile UI with React Native and Tailwind CSS",
      "Need React Native and Tailwind CSS",
      dictionary
    );
    assertEqual(res.requiredCount, 2, "Should only extract 2 required skills");
    assertEqual(res.matchedCount, 2, "Should match 2 skills");
    assertEqual(res.matchPercentage, 100, "matchPercentage");
  });

  // 17. Unseen realistic full JD & resume generates dynamic suggestions
  test("17. Realistic unseen input calculates accurate weighted score and suggestions", () => {
    const resume = "Junior Engineer: TypeScript, React 18, Git, Unit Testing (Jest), REST APIs.";
    const jd = "Seeking engineer with TypeScript, React, PostgreSQL, Docker, AWS, and Git.";
    const res = matcher.analyseMatch(resume, jd, dictionary);
    // Required: TS(5), React(5), PostgreSQL(4), Docker(4), AWS(5), Git(4) => Total = 27
    // Matched: TS(5), React(5), Git(4) => Matched = 14
    // 14 / 27 * 100 = 51.9%
    assertEqual(res.matchedWeight, 14, "matchedWeight");
    assertEqual(res.totalRequiredWeight, 27, "totalRequiredWeight");
    assertEqual(res.matchPercentage, 51.9, "matchPercentage");
    assert(res.suggestions.length >= 2, "Expected dynamic suggestions");
  });

  return tests;
});
