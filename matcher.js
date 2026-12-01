/**
 * Pure skill extraction and explainable weighted matching engine.
 * Works in both browser (<script>) and Node.js (require) environments.
 */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    const { SKILL_DICTIONARY } = require("./skills.js");
    module.exports = factory(SKILL_DICTIONARY);
  } else {
    root.ResumeMatcher = factory(root.SKILL_DICTIONARY);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (DEFAULT_DICTIONARY) {
  "use strict";

  /**
   * Collapses line breaks, tabs, non-breaking spaces, and repeated spaces
   * into single spaces so punctuation and formatting variations match reliably.
   */
  function normalizeText(text) {
    if (typeof text !== "string") {
      return "";
    }
    return text.replace(/\u00A0/g, " ").replace(/\s+/g, " ").trim();
  }

  /**
   * Escapes regex metacharacters in a literal alias and converts spaces to \s+.
   */
  function escapeRegex(str) {
    return str
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/\s+/g, "\\s+");
  }

  /**
   * Maps numeric weight (1–5) to an explainable priority label.
   */
  function getPriorityLabel(weight) {
    if (weight >= 4) return "High";
    if (weight === 3) return "Medium";
    return "Low";
  }

  /**
   * Builds a boundary-aware, case-insensitive regex for one skill alias.
   *
   * Boundary rules:
   * - Left lookbehind (?<![a-z0-9_+#.]) prevents partial matches like
   *   "JS" inside "Node.js" or "SQL" inside "NoSQL"/"PostgreSQL".
   * - Optional version suffix (?:\s*v?\d+(?:\.\d+){0,2})? handles variations
   *   such as "React 18", "Python 3.12", "Node.js v20", "C++17", or "HTML 5".
   * - Right lookahead (?![a-z0-9_+#]) prevents "Java" from matching
   *   "JavaScript" and prevents "C" from matching "C++" or "C#".
   */
  function buildAliasRegex(alias) {
    const body = escapeRegex(alias.trim());
    const versionSuffix = "(?:\\s*v?\\d+(?:\\.\\d+){0,2})?";
    const pattern = "(?<![a-z0-9_+#.])" + body + versionSuffix + "(?![a-z0-9_+#])";
    return new RegExp(pattern, "gi");
  }

  /**
   * Flattens dictionary aliases and sorts longest-first so compound skills
   * (e.g. "React Native", "Tailwind CSS", "Spring Boot") match before
   * shorter contained skills ("React", "CSS").
   */
  function compileAliasRules(dictionary) {
    if (!Array.isArray(dictionary)) {
      return [];
    }
    const rules = [];
    for (const entry of dictionary) {
      if (!entry || !entry.canonical || !Array.isArray(entry.aliases)) {
        continue;
      }
      for (const alias of entry.aliases) {
        if (typeof alias !== "string" || !alias.trim()) {
          continue;
        }
        rules.push({
          canonical: entry.canonical,
          weight: Number(entry.weight) || 1,
          whyItMatters: entry.whyItMatters || "",
          alias: alias.trim(),
          regex: buildAliasRegex(alias)
        });
      }
    }

    rules.sort((a, b) => b.alias.length - a.alias.length || a.canonical.localeCompare(b.canonical));
    return rules;
  }

  /**
   * Extracts unique canonical skills from input text.
   * Each skill is counted at most once regardless of repetition.
   */
  function extractSkills(text, dictionary = DEFAULT_DICTIONARY) {
    const normalized = normalizeText(text);
    if (!normalized) {
      return [];
    }

    const rules = compileAliasRules(dictionary);
    const foundByCanonical = new Map();
    let workingText = normalized;

    for (const rule of rules) {
      rule.regex.lastIndex = 0;
      if (!rule.regex.test(workingText)) {
        continue;
      }

      rule.regex.lastIndex = 0;
      workingText = workingText.replace(rule.regex, (matchedText) => {
        if (!foundByCanonical.has(rule.canonical)) {
          foundByCanonical.set(rule.canonical, {
            canonical: rule.canonical,
            weight: rule.weight,
            priority: getPriorityLabel(rule.weight),
            whyItMatters: rule.whyItMatters,
            matchedAs: matchedText.trim()
          });
        }
        // Mask matched span with spaces so shorter overlapping aliases cannot double-match it.
        return " ".repeat(matchedText.length);
      });
    }

    return Array.from(foundByCanonical.values());
  }

  /**
   * Generates concise, dynamic improvement suggestions based on actual gaps.
   */
  function generateSuggestions({
    cleanResume,
    matchedSkills,
    missingSkills,
    extraSkills,
    totalRequiredWeight
  }) {
    const suggestions = [];

    if (!cleanResume) {
      suggestions.push(
        "Paste your resume text (skills, projects, and work experience) to compare it against the job requirements."
      );
      if (missingSkills.length > 0) {
        const topRequired = missingSkills.slice(0, 3).map((s) => s.canonical).join(", ");
        suggestions.push(
          `Key skills this role expects include ${topRequired} — highlight any experience you have with them.`
        );
      }
      return suggestions;
    }

    if (matchedSkills.length === 0 && missingSkills.length > 0) {
      const topRequired = missingSkills.slice(0, 4).map((s) => s.canonical).join(", ");
      suggestions.push(
        `No required skills were detected in your resume. Explicitly list relevant tools and languages (such as ${topRequired}) using clear standard names.`
      );
      return suggestions;
    }

    const highMissing = missingSkills.filter((s) => s.priority === "High");
    const otherMissing = missingSkills.filter((s) => s.priority !== "High");

    if (highMissing.length > 0) {
      const topHigh = highMissing.slice(0, 3);
      const topHighNames = topHigh.map((s) => s.canonical).join(", ");
      const gainWeight = topHigh.reduce((sum, s) => sum + s.weight, 0);
      const gainPct = totalRequiredWeight > 0
        ? Math.round((gainWeight / totalRequiredWeight) * 1000) / 10
        : 0;
      suggestions.push(
        `Focus on high-priority gaps first: demonstrating ${topHighNames} in your projects or skills section could raise your match by up to ${gainPct}%.`
      );
    }

    if (otherMissing.length > 0) {
      const topOtherNames = otherMissing.slice(0, 3).map((s) => s.canonical).join(", ");
      suggestions.push(
        `Cover secondary requirements where truthful — consider adding ${topOtherNames} if used in coursework, internships, or personal projects.`
      );
    }

    if (matchedSkills.length > 0 && missingSkills.length > 0) {
      const topMatched = matchedSkills.slice(0, 3).map((s) => s.canonical).join(", ");
      suggestions.push(
        `Make your matched strengths (${topMatched}) immediately visible in a dedicated Technical Skills summary near the top.`
      );
    }

    if (missingSkills.length === 0 && matchedSkills.length > 0) {
      suggestions.push(
        `All ${matchedSkills.length} recognised job requirements are present. Strengthen your resume further by adding measurable outcomes (scale, speed, or user impact) for each key skill.`
      );
    }

    if (extraSkills.length > 0) {
      const extraSample = extraSkills.slice(0, 3).map((s) => s.canonical).join(", ");
      suggestions.push(
        `Your resume also includes ${extraSkills.length} skill(s) not requested in this job description (e.g., ${extraSample}) — keep relevant ones concise so core requirements stand out.`
      );
    }

    return suggestions;
  }

  /**
   * Compares resume text against job description text using weighted scoring.
   */
  function analyseMatch(resumeText, jdText, dictionary = DEFAULT_DICTIONARY) {
    const cleanResume = normalizeText(resumeText);
    const cleanJd = normalizeText(jdText);

    if (!cleanJd) {
      return {
        ok: false,
        errorType: "EMPTY_JD",
        message: "Please enter a job description before analysing.",
        matchPercentage: 0,
        matchedWeight: 0,
        totalRequiredWeight: 0,
        matchedSkills: [],
        missingSkills: [],
        extraSkills: [],
        notices: [],
        suggestions: []
      };
    }

    const jdSkills = extractSkills(cleanJd, dictionary);
    const resumeSkills = extractSkills(cleanResume, dictionary);

    if (jdSkills.length === 0) {
      return {
        ok: false,
        errorType: "NO_JD_SKILLS",
        message:
          "No recognised skills were found in the job description. Include specific technical or role skills (e.g., JavaScript, Python, React, SQL, Docker) and try again.",
        matchPercentage: 0,
        matchedWeight: 0,
        totalRequiredWeight: 0,
        matchedSkills: [],
        missingSkills: [],
        extraSkills: resumeSkills,
        notices: [],
        suggestions: []
      };
    }

    const resumeMap = new Map(resumeSkills.map((skill) => [skill.canonical, skill]));
    const matchedSkills = [];
    const missingSkills = [];

    for (const jdSkill of jdSkills) {
      if (resumeMap.has(jdSkill.canonical)) {
        const resumeSkill = resumeMap.get(jdSkill.canonical);
        matchedSkills.push({
          canonical: jdSkill.canonical,
          weight: jdSkill.weight,
          priority: jdSkill.priority,
          whyItMatters: jdSkill.whyItMatters,
          jdMatchedAs: jdSkill.matchedAs,
          resumeMatchedAs: resumeSkill.matchedAs
        });
      } else {
        missingSkills.push({
          canonical: jdSkill.canonical,
          weight: jdSkill.weight,
          priority: jdSkill.priority,
          whyItMatters: jdSkill.whyItMatters,
          jdMatchedAs: jdSkill.matchedAs
        });
      }
    }

    const sortByImportance = (a, b) =>
      b.weight - a.weight || a.canonical.localeCompare(b.canonical);

    matchedSkills.sort(sortByImportance);
    missingSkills.sort(sortByImportance);

    const jdSet = new Set(jdSkills.map((s) => s.canonical));
    const extraSkills = resumeSkills
      .filter((s) => !jdSet.has(s.canonical))
      .sort(sortByImportance);

    const totalRequiredWeight = jdSkills.reduce((sum, s) => sum + s.weight, 0);
    const matchedWeight = matchedSkills.reduce((sum, s) => sum + s.weight, 0);
    const rawPercentage =
      totalRequiredWeight > 0 ? (matchedWeight / totalRequiredWeight) * 100 : 0;
    const matchPercentage = Math.round(rawPercentage * 10) / 10;

    const notices = [];
    if (!cleanResume) {
      notices.push(
        "Your resume input is empty, so 0% of required skills were matched. Paste your resume text to see your actual match."
      );
    } else if (resumeSkills.length === 0) {
      notices.push(
        "No recognised skills were found in your resume text, resulting in a 0% match."
      );
    }

    const suggestions = generateSuggestions({
      cleanResume,
      matchedSkills,
      missingSkills,
      extraSkills,
      totalRequiredWeight
    });

    return {
      ok: true,
      errorType: null,
      message: "",
      matchPercentage,
      matchedWeight,
      totalRequiredWeight,
      requiredCount: jdSkills.length,
      matchedCount: matchedSkills.length,
      matchedSkills,
      missingSkills,
      extraSkills,
      notices,
      suggestions
    };
  }

  return {
    normalizeText,
    escapeRegex,
    getPriorityLabel,
    buildAliasRegex,
    extractSkills,
    analyseMatch
  };
});
