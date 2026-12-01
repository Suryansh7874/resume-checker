(function () {
  "use strict";

  const resumeInput = document.getElementById("resumeInput");
  const jdInput = document.getElementById("jdInput");
  const resumeMeta = document.getElementById("resumeMeta");
  const jdMeta = document.getElementById("jdMeta");

  const analyseBtn = document.getElementById("analyseBtn");
  const resetBtn = document.getElementById("resetBtn");
  const loadSampleBtn = document.getElementById("loadSampleBtn");

  const feedbackBanner = document.getElementById("feedbackBanner");
  const resultsSection = document.getElementById("resultsSection");

  const matchScoreValue = document.getElementById("matchScoreValue");
  const scoreCounts = document.getElementById("scoreCounts");
  const matchProgressBar = document.getElementById("matchProgressBar");
  const matchProgressFill = document.getElementById("matchProgressFill");
  const calculationBreakdown = document.getElementById("calculationBreakdown");

  const matchedCountPill = document.getElementById("matchedCountPill");
  const missingCountPill = document.getElementById("missingCountPill");
  const matchedSkillsList = document.getElementById("matchedSkillsList");
  const missingSkillsList = document.getElementById("missingSkillsList");
  const suggestionsList = document.getElementById("suggestionsList");

  const extraSkillsSection = document.getElementById("extraSkillsSection");
  const extraCountPill = document.getElementById("extraCountPill");
  const extraSkillsList = document.getElementById("extraSkillsList");

  function countWords(text) {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function updateWordCounts() {
    const rWords = countWords(resumeInput.value);
    const jWords = countWords(jdInput.value);
    resumeMeta.textContent = rWords === 1 ? "1 word" : `${rWords} words`;
    jdMeta.textContent = jWords === 1 ? "1 word" : `${jWords} words`;
  }

  function clearFeedback() {
    feedbackBanner.textContent = "";
    feedbackBanner.className = "feedback-banner hidden";
  }

  function showFeedback(message, type) {
    feedbackBanner.textContent = message;
    feedbackBanner.className =
      type === "error"
        ? "feedback-banner feedback-error"
        : "feedback-banner feedback-notice";
  }

  function createBadge(text, className) {
    const span = document.createElement("span");
    span.className = `badge ${className}`;
    span.textContent = text;
    return span;
  }

  function priorityClass(priority) {
    if (priority === "High") return "badge-high";
    if (priority === "Medium") return "badge-medium";
    return "badge-low";
  }

  function renderMatchedSkills(matchedSkills) {
    matchedSkillsList.innerHTML = "";
    matchedCountPill.textContent = String(matchedSkills.length);

    if (matchedSkills.length === 0) {
      const li = document.createElement("li");
      li.className = "empty-state";
      li.textContent = "No required job skills were matched in the resume.";
      matchedSkillsList.appendChild(li);
      return;
    }

    for (const skill of matchedSkills) {
      const li = document.createElement("li");
      li.className = "skill-item";

      const top = document.createElement("div");
      top.className = "skill-item-top";

      const name = document.createElement("span");
      name.className = "skill-name";
      name.textContent = skill.canonical;

      const badges = document.createElement("div");
      badges.className = "skill-badges";
      badges.appendChild(createBadge("Matched", "badge-matched"));
      badges.appendChild(createBadge(skill.priority, priorityClass(skill.priority)));

      const weight = document.createElement("span");
      weight.className = "weight-pill";
      weight.textContent = `Weight: ${skill.weight}`;
      badges.appendChild(weight);

      top.appendChild(name);
      top.appendChild(badges);

      const detail = document.createElement("p");
      detail.className = "skill-detail";
      detail.textContent = `Detected "${skill.resumeMatchedAs}" in resume (matches "${skill.jdMatchedAs}" in JD).`;

      li.appendChild(top);
      li.appendChild(detail);
      matchedSkillsList.appendChild(li);
    }
  }

  function renderMissingSkills(missingSkills) {
    missingSkillsList.innerHTML = "";
    missingCountPill.textContent = String(missingSkills.length);

    if (missingSkills.length === 0) {
      const li = document.createElement("li");
      li.className = "empty-state";
      li.textContent = "None — all recognised job requirements were matched.";
      missingSkillsList.appendChild(li);
      return;
    }

    missingSkills.forEach((skill, index) => {
      const li = document.createElement("li");
      li.className = "skill-item";

      const top = document.createElement("div");
      top.className = "skill-item-top";

      const name = document.createElement("span");
      name.className = "skill-name";
      name.textContent = `#${index + 1} ${skill.canonical}`;

      const badges = document.createElement("div");
      badges.className = "skill-badges";
      badges.appendChild(createBadge(skill.priority, priorityClass(skill.priority)));

      const weight = document.createElement("span");
      weight.className = "weight-pill";
      weight.textContent = `Weight: ${skill.weight}`;
      badges.appendChild(weight);

      top.appendChild(name);
      top.appendChild(badges);

      const detail = document.createElement("p");
      detail.className = "skill-detail";
      detail.textContent = `Why it matters: ${skill.whyItMatters}`;

      li.appendChild(top);
      li.appendChild(detail);
      missingSkillsList.appendChild(li);
    });
  }

  function renderSuggestions(suggestions) {
    suggestionsList.innerHTML = "";
    for (const text of suggestions) {
      const li = document.createElement("li");
      li.textContent = text;
      suggestionsList.appendChild(li);
    }
  }

  function renderExtraSkills(extraSkills) {
    extraSkillsList.innerHTML = "";
    if (!extraSkills || extraSkills.length === 0) {
      extraSkillsSection.classList.add("hidden");
      return;
    }

    extraSkillsSection.classList.remove("hidden");
    extraCountPill.textContent = String(extraSkills.length);

    for (const skill of extraSkills) {
      const chip = document.createElement("span");
      chip.className = "extra-chip";
      chip.textContent = `${skill.canonical} (matched "${skill.matchedAs}")`;
      extraSkillsList.appendChild(chip);
    }
  }

  function renderResults(result) {
    if (!result.ok) {
      resultsSection.classList.add("hidden");
      showFeedback(result.message, "error");
      return;
    }

    if (result.notices && result.notices.length > 0) {
      showFeedback(result.notices.join(" "), "notice");
    } else {
      clearFeedback();
    }

    resultsSection.classList.remove("hidden");
    matchScoreValue.textContent = `${result.matchPercentage}%`;
    scoreCounts.textContent = `${result.matchedCount} of ${result.requiredCount} required skills matched`;

    matchProgressBar.setAttribute("aria-valuenow", String(result.matchPercentage));
    matchProgressFill.style.width = `${result.matchPercentage}%`;
    matchProgressFill.className = "progress-fill";

    if (result.matchPercentage >= 75) {
      matchProgressFill.classList.add("tier-good");
    } else if (result.matchPercentage >= 40) {
      matchProgressFill.classList.add("tier-warn");
    } else {
      matchProgressFill.classList.add("tier-bad");
    }

    calculationBreakdown.innerHTML = "";
    const formulaLabel = document.createElement("strong");
    formulaLabel.textContent = "Calculation: ";
    const formulaCode = document.createElement("code");
    formulaCode.textContent = `(${result.matchedWeight} / ${result.totalRequiredWeight}) × 100 = ${result.matchPercentage}%`;
    const noteText = document.createTextNode(
      " — Each unique skill is counted once regardless of repeated mentions."
    );
    calculationBreakdown.appendChild(formulaLabel);
    calculationBreakdown.appendChild(formulaCode);
    calculationBreakdown.appendChild(noteText);

    renderMatchedSkills(result.matchedSkills);
    renderMissingSkills(result.missingSkills);
    renderSuggestions(result.suggestions);
    renderExtraSkills(result.extraSkills);
  }

  function handleAnalyse() {
    analyseBtn.disabled = true;
    analyseBtn.textContent = "Analysing...";
    try {
      const result = window.ResumeMatcher.analyseMatch(
        resumeInput.value,
        jdInput.value
      );
      renderResults(result);
    } finally {
      analyseBtn.disabled = false;
      analyseBtn.textContent = "Analyse Match";
    }
  }

  function handleReset() {
    resumeInput.value = "";
    jdInput.value = "";
    updateWordCounts();
    clearFeedback();
    resultsSection.classList.add("hidden");
    matchedSkillsList.innerHTML = "";
    missingSkillsList.innerHTML = "";
    suggestionsList.innerHTML = "";
    extraSkillsList.innerHTML = "";
    extraSkillsSection.classList.add("hidden");
    resumeInput.focus();
  }

  function handleLoadSample() {
    resumeInput.value = [
      "Aarav Sharma — Computer Science Undergraduate",
      "Technical Skills: JS, React 18, NodeJS, HTML5, CSS3, Python 3.12, Mongo DB, Git",
      "Projects:",
      "- Built a task tracker using React.js, Express.js, and RESTful APIs.",
      "- Practised Data Structures and Algorithms in CPP."
    ].join("\n");

    jdInput.value = [
      "Software Engineer Intern — Full Stack",
      "Required Skills:",
      "- Strong proficiency in JavaScript, TypeScript, and React.",
      "- Backend development experience with Node.js and PostgreSQL or MongoDB.",
      "- Familiarity with Docker, AWS, Unit Testing (Jest), and CI/CD pipelines."
    ].join("\n");

    updateWordCounts();
    clearFeedback();
    resultsSection.classList.add("hidden");
  }

  resumeInput.addEventListener("input", updateWordCounts);
  jdInput.addEventListener("input", updateWordCounts);
  analyseBtn.addEventListener("click", handleAnalyse);
  resetBtn.addEventListener("click", handleReset);
  loadSampleBtn.addEventListener("click", handleLoadSample);

  updateWordCounts();
})();
