// Corese W3C Conformance Dashboard Application
(function() {
  "use strict";

  const SPEC_META = {
    "sparql11": {
      shortTitle: "SPARQL 1.1",
      family: "SPARQL",
      order: 1,
      specUrl: "https://www.w3.org/TR/sparql11-query/",
      testSuiteUrl: "https://w3c.github.io/rdf-tests/sparql/sparql11/manifest.ttl",
      javaPath: "src/test/java/fr/inria/corese/w3c/sparql11/Sparql11DynamicTest.java"
    },
    "sparql10": {
      shortTitle: "SPARQL 1.0",
      family: "SPARQL",
      order: 2,
      specUrl: "https://www.w3.org/TR/rdf-sparql-query/",
      testSuiteUrl: "https://w3c.github.io/rdf-tests/sparql/sparql10/manifest.ttl",
      javaPath: "src/test/java/fr/inria/corese/w3c/sparql10/Sparql10DynamicTest.java"
    },
    "turtle": {
      shortTitle: "Turtle",
      family: "RDF 1.1",
      order: 3,
      specUrl: "https://www.w3.org/TR/turtle/",
      testSuiteUrl: "https://w3c.github.io/rdf-tests/rdf/rdf11/rdf-turtle/",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11turtle/Rdf11TurtleDynamicTest.java"
    },
    "trig": {
      shortTitle: "TriG",
      family: "RDF 1.1",
      order: 4,
      specUrl: "https://www.w3.org/TR/trig/",
      testSuiteUrl: "https://w3c.github.io/rdf-tests/rdf/rdf11/rdf-trig/",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11trig/Rdf11TrigDynamicTest.java"
    },
    "ntriples": {
      shortTitle: "N-Triples",
      family: "RDF 1.1",
      order: 5,
      specUrl: "https://www.w3.org/TR/n-triples/",
      testSuiteUrl: "https://w3c.github.io/rdf-tests/rdf/rdf11/rdf-n-triples/",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11ntriples/Rdf11NTriplesDynamicTest.java"
    },
    "nquads": {
      shortTitle: "N-Quads",
      family: "RDF 1.1",
      order: 6,
      specUrl: "https://www.w3.org/TR/n-quads/",
      testSuiteUrl: "https://w3c.github.io/rdf-tests/rdf/rdf11/rdf-n-quads/",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11nquads/Rdf11NQuadsDynamicTest.java"
    },
    "rdf-xml": {
      shortTitle: "RDF/XML",
      family: "RDF 1.1",
      order: 7,
      specUrl: "https://www.w3.org/TR/rdf-syntax-grammar/",
      testSuiteUrl: "https://w3c.github.io/rdf-tests/rdf/rdf11/rdf-xml/",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11xml/Rdf11XmlDynamicTest.java"
    },
    "jsonld-tordf": {
      shortTitle: "JSON-LD · toRdf",
      family: "JSON-LD 1.1",
      order: 8,
      specUrl: "https://www.w3.org/TR/json-ld11-api/#dom-jsonldprocessor-tordf",
      testSuiteUrl: "https://w3c.github.io/json-ld-api/tests/toRdf-manifest.jsonld",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11jsonld/Rdf11JsonldToRdfDynamicTest.java"
    },
    "jsonld-fromrdf": {
      shortTitle: "JSON-LD · fromRdf",
      family: "JSON-LD 1.1",
      order: 9,
      specUrl: "https://www.w3.org/TR/json-ld11-api/#dom-jsonldprocessor-fromrdf",
      testSuiteUrl: "https://w3c.github.io/json-ld-api/tests/fromRdf-manifest.jsonld",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11jsonld/Rdf11JsonldFromRdfDynamicTest.java"
    },
    "rdfa-xhtml": {
      shortTitle: "RDFa · XHTML",
      family: "RDFa 1.1",
      order: 10,
      specUrl: "https://www.w3.org/TR/rdfa-core/",
      testSuiteUrl: "https://rdfa.info/test-suite/test-cases/rdfa1.1/xhtml1/manifest.ttl",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11rdfa/xhtml/Rdf11RDFaXHTMLDynamicTest.java"
    },
    "rdfa-xml": {
      shortTitle: "RDFa · XML",
      family: "RDFa 1.1",
      order: 11,
      specUrl: "https://www.w3.org/TR/rdfa-core/",
      testSuiteUrl: "https://rdfa.info/test-suite/test-cases/rdfa1.1/xml/manifest.ttl",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11rdfa/xml/Rdf11RDFaXMLDynamicTest.java"
    },
    "rdfa-svg": {
      shortTitle: "RDFa · SVG",
      family: "RDFa 1.1",
      order: 12,
      specUrl: "https://www.w3.org/TR/SVG11/",
      testSuiteUrl: "https://rdfa.info/test-suite/test-cases/rdfa1.1/svg/manifest.ttl",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdf11rdfa/svg/Rdf11RDFaSVGDynamicTest.java"
    },
    "rdf-canonical": {
      shortTitle: "RDFC-1.0",
      family: "RDF-Canon",
      order: 13,
      specUrl: "https://www.w3.org/TR/rdf-canon/",
      testSuiteUrl: "https://w3c.github.io/rdf-canon/tests/",
      javaPath: "src/test/java/fr/inria/corese/w3c/rdfcanonical/RdfCanonicalDynamicTest.java"
    }
  };

  const OUTCOME_META = {
    PASSED: {
      label: "Passed",
      badgeLabel: "PASSED",
      meterClass: "pass",
      suiteCountClass: "suite-pass-count",
      suiteNoun: "passed"
    },
    FAILED: {
      label: "Failed",
      badgeLabel: "FAILED",
      meterClass: "fail",
      suiteCountClass: "suite-fail-count",
      suiteNoun: "failed",
      kpiRole: "Conformance gaps",
      zeroRole: "No failures"
    },
    UNTESTED: {
      label: "Untested",
      badgeLabel: "UNTESTED",
      meterClass: "skip",
      suiteCountClass: "suite-skip-count",
      suiteNoun: "untested",
      kpiRole: "Not executed",
      zeroRole: "No untested entries"
    },
    INAPPLICABLE: {
      label: "Inapplicable",
      badgeLabel: "INAPPLICABLE",
      meterClass: "inapplicable",
      suiteCountClass: "suite-inapplicable-count",
      suiteNoun: "inapplicable",
      kpiRole: "Outside profile",
      zeroRole: "None"
    },
    CANT_TELL: {
      label: "Cannot Tell",
      badgeLabel: "CANNOT TELL",
      meterClass: "cant-tell",
      suiteCountClass: "suite-cant-tell-count",
      suiteNoun: "cannot tell",
      kpiRole: "Oracle ambiguity",
      zeroRole: "None"
    }
  };

  const KNOWN_FAILURE_RATIONALES = [
    {
      match: (t) => t.outcome === "PASSED" && (t.name?.includes("0295") || t.testUri?.includes("0295")),
      badge: "Official W3C ASK Passes • Extended Graph Differs",
      desc: "The official ASK checks only that the graph is nonempty. Previous full-graph analysis found collection differences consistent with a union of isolated fragments, plus XML/SVG host-rule differences. The reference generator's history has not been verified; the diagnostic below describes this execution."
    },
    {
      match: (t) => t.outcome === "CANT_TELL" && (t.name?.includes("MIN with GROUP BY") || t.testUri?.includes("agg-min-02")),
      badge: "Normative SPARQL 1.1 Term Identity (§18.5.1.5)",
      desc: "Corese preserves the source term '2E-1' as required by SPARQL 1.1 §18.5.1.5 (MIN selects an existing term from the group), whereas the upstream fixture expected canonicalized '2.0E-1'^^xsd:double."
    },
    {
      match: (t) => t.outcome === "CANT_TELL" && (t.name?.includes("decimal_cast") || t.testUri?.includes("cast-decimal")),
      badge: "Upstream Oracle Source Term Rewriting",
      desc: "Upstream fixture rewrites 4 unchanged source terms (0E1/1E0 to 0.0/1.0), whereas Corese preserves RDF term identity. All other bindings agree. Classified CANT_TELL."
    },
    {
      match: (t) => t.name?.includes("bad @base") || t.testUri?.includes("tli12"),
      badge: "Unresolved Base IRI Expectation",
      desc: "Corese raises INVALID_BASE_IRI for @base containing '<>', while the fixture expects successful conversion. The fixture/specification question remains unresolved; this outcome remains FAILED."
    },
    {
      match: (t) => t.name?.includes("@list containing empty @list") || t.testUri?.includes("tli01"),
      badge: "Third-Party Dependency Issue (Titanium JSON-LD)",
      desc: "Unhandled nested empty list (@list containing empty @list) in upstream library com.apicatalog:titanium-json-ld (NullPointerException)."
    },
    {
      match: (t) => t.name?.includes("use native types") || t.testUri?.includes("t0027") || t.testUri?.includes("t0028"),
      badge: "Third-Party Dependency Issue (Titanium JSON-LD)",
      desc: "NumberFormatException in Titanium JSON-LD when converting non-finite or non-native numeric values under useNativeTypes."
    }
  ];

  let versionsList = [];
  let currentVersionFile = "./data/w3c-report.json";
  let currentVersionEarlFile = "./data/earl-report.ttl";
  let currentVersion = null;

  let reportData = null;
  let allTests = [];
  let filteredTests = [];

  let currentSuite = "all";
  let currentStatus = "all";
  let suiteSortMode = "family";
  let searchQuery = "";
  let currentModalTest = null;
  let isSyncingHash = false;

  // DOM Elements
  const protocolTile = document.getElementById("protocol-tile");
  const protocolSummaryMeta = document.getElementById("protocol-summary-meta");
  const protocolScoringFacts = document.getElementById("protocol-scoring-facts");
  const protocolEnvFacts = document.getElementById("protocol-env-facts");
  const protocolVersionRow = document.getElementById("protocol-version-row");
  const btnCopyRepro = document.getElementById("btn-copy-repro");
  const overviewMeta = document.getElementById("overview-meta");
  const specsMeta = document.getElementById("specs-meta");
  const suiteSortGroup = document.getElementById("suite-sort-group");
  const activeFilterBadge = document.getElementById("active-filter-badge");
  const downloadJson = document.getElementById("download-json");
  const downloadEarl = document.getElementById("download-earl");

  const valTotal = document.getElementById("val-total");
  const valSuitesCount = document.getElementById("val-suites-count");
  const valPassed = document.getElementById("val-passed");
  const valPassRate = document.getElementById("val-pass-rate");
  const valFailed = document.getElementById("val-failed");
  const valFailedNote = document.getElementById("val-failed-note");
  const valUntested = document.getElementById("val-untested");
  const valUntestedNote = document.getElementById("val-untested-note");
  const valInapplicable = document.getElementById("val-inapplicable");
  const valInapplicableNote = document.getElementById("val-inapplicable-note");
  const valCantTell = document.getElementById("val-cant-tell");
  const valCantTellNote = document.getElementById("val-cant-tell-note");
  const globalMeter = document.getElementById("global-meter");

  const suitesGrid = document.getElementById("suites-grid");
  const suiteSelect = document.getElementById("suite-select");
  const searchInput = document.getElementById("search-input");
  const statusPills = document.getElementById("status-pills");
  const explorerCount = document.getElementById("explorer-count");
  const btnResetFilters = document.getElementById("btn-reset-filters");
  const tableBody = document.getElementById("tests-table-body");

  // Modal Elements
  const modal = document.getElementById("test-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOkBtn = document.getElementById("modal-ok-btn");
  const modalStatus = document.getElementById("modal-status");
  const modalTitle = document.getElementById("modal-title");
  const modalSuite = document.getElementById("modal-suite");
  const modalFixturesGroup = document.getElementById("modal-fixtures-group");
  const modalFixtures = document.getElementById("modal-fixtures");
  const modalFixturePreviewGroup = document.getElementById("modal-fixture-preview-group");
  const modalFixturePreviewTitle = document.getElementById("modal-fixture-preview-title");
  const modalFixturePreviewContent = document.getElementById("modal-fixture-preview-content");
  const modalLinks = document.getElementById("modal-links");
  const modalDisplayNameGroup = document.getElementById("modal-display-name-group");
  const modalDisplayName = document.getElementById("modal-display-name");
  const modalDescriptionGroup = document.getElementById("modal-description-group");
  const modalDescription = document.getElementById("modal-description");
  const modalTestTypeGroup = document.getElementById("modal-test-type-wrap");
  const modalTestType = document.getElementById("modal-test-type");
  const modalSkipReasonGroup = document.getElementById("modal-skip-reason-group");
  const modalSkipReason = document.getElementById("modal-skip-reason");
  const modalErrorGroup = document.getElementById("modal-error-group");
  const modalError = document.getElementById("modal-error");
  const modalDuration = document.getElementById("modal-duration");
  const modalTestUriGroup = document.getElementById("modal-test-uri-group");
  const modalTestUri = document.getElementById("modal-test-uri");
  const modalCopyUriBtn = document.getElementById("modal-copy-uri-btn");

  // Legal Modal Elements
  const legalModal = document.getElementById("legal-modal");
  const legalBtn = document.getElementById("legal-btn");
  const legalCloseBtn = document.getElementById("legal-close-btn");
  const legalOkBtn = document.getElementById("legal-ok-btn");

  // =========================================================================
  // Shared Utilities
  // =========================================================================

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function numeric(value) {
    if (value == null || value === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function normalizeText(value) {
    return String(value || "").replaceAll(/\s+/g, " ").trim();
  }

  function normalizeOutcome(test) {
    const explicit = String(test.outcome || "").toUpperCase();
    if (["PASSED", "FAILED", "INAPPLICABLE", "UNTESTED", "CANT_TELL"].includes(explicit)) {
      return explicit;
    }
    const historical = String(test.status || "").toUpperCase();
    if (historical === "PASSED" || historical === "FAILED") return historical;
    if (historical === "SKIPPED") return "UNTESTED";
    return "CANT_TELL";
  }

  function outcomeLabel(outcome) {
    return OUTCOME_META[outcome]?.badgeLabel || outcome;
  }

  function formatGeneratedAt(raw) {
    if (!raw) return "";
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return "";
    return `${date.toISOString().slice(0, 16).replace("T", " ")} UTC`;
  }

  function shortSha(commit) {
    if (!commit || commit === "unknown") return "";
    return commit.length >= 7 ? commit.substring(0, 7) : commit;
  }

  function formatPct(part, total) {
    if (!total || total <= 0) return "0.0%";
    return `${((part / total) * 100).toFixed(1)}%`;
  }

  function bindCopyButton(button, getText, idleLabel) {
    if (!button) return;
    let resetTimer = null;
    button.addEventListener("click", () => {
      const text = getText();
      if (resetTimer) clearTimeout(resetTimer);
      const scheduleReset = () => {
        resetTimer = setTimeout(() => {
          button.textContent = idleLabel;
          resetTimer = null;
        }, 1600);
      };
      if (!text || !navigator.clipboard?.writeText) {
        button.textContent = "Error ✗";
        scheduleReset();
        return;
      }
      navigator.clipboard.writeText(text).then(
        () => {
          button.textContent = "Copied ✓";
          scheduleReset();
        },
        () => {
          button.textContent = "Error ✗";
          scheduleReset();
        }
      );
    });
  }

  function showDialog(dialogEl) {
    if (!dialogEl) return;
    if (typeof dialogEl.showModal === "function") {
      dialogEl.showModal();
    } else {
      dialogEl.setAttribute("open", "");
    }
  }

  function closeDialog(dialogEl) {
    if (!dialogEl) return;
    if (typeof dialogEl.close === "function") {
      dialogEl.close();
    } else {
      dialogEl.removeAttribute("open");
    }
  }

  function bindModalDismiss(dialogEl, closeButtons, onDismiss) {
    if (!dialogEl) return;
    closeButtons.filter(Boolean).forEach(btn => {
      btn.addEventListener("click", () => {
        closeDialog(dialogEl);
        onDismiss();
      });
    });
    dialogEl.addEventListener("click", (e) => {
      if (e.target === dialogEl) {
        closeDialog(dialogEl);
        onDismiss();
      }
    });
    dialogEl.addEventListener("cancel", () => {
      onDismiss();
    });
  }

  // =========================================================================
  // URL & Data Safety Helpers
  // =========================================================================

  function resolveSparqlUrl(parsed) {
    if (parsed.hostname !== "www.w3.org") return null;

    const pathname = parsed.pathname;
    const sparql11Prefix = "/2009/sparql/docs/tests/data-sparql11/";
    const sparql10Prefix = "/2001/sw/DataAccess/tests/data-r2/";

    let targetSuite = null;
    let remainder = null;

    if (pathname.startsWith(sparql11Prefix)) {
      targetSuite = "sparql11";
      remainder = pathname.slice(sparql11Prefix.length);
    } else if (pathname.startsWith(sparql10Prefix)) {
      targetSuite = "sparql10";
      remainder = pathname.slice(sparql10Prefix.length);
    } else {
      return null;
    }

    let subPath = remainder;
    if (subPath.endsWith("/manifest")) {
      subPath += ".ttl";
    } else if (subPath === "manifest") {
      subPath = "manifest.ttl";
    }

    return `https://w3c.github.io/rdf-tests/sparql/${targetSuite}/${subPath}${parsed.search || ""}${parsed.hash || ""}`;
  }

  function resolveRdfaUrl(parsed) {
    if (parsed.hostname !== "rdfa.info") return null;
    let path = parsed.pathname;
    if (path.endsWith("/manifest")) path += ".ttl";
    return `https://rdfa.info${path}${parsed.hash || ""}`;
  }

  function resolveWebUrl(rawUri) {
    if (!rawUri) return null;
    const uriStr = String(rawUri).trim();
    try {
      const parsed = new URL(uriStr);
      return resolveSparqlUrl(parsed) || resolveRdfaUrl(parsed) || parsed.href;
    } catch {
      return uriStr;
    }
  }

  function safeExternalHref(value) {
    if (!value) return null;
    try {
      const resolved = resolveWebUrl(value);
      const url = new URL(String(resolved || value));
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch (error_) {
      console.debug("Invalid or unparseable external URL:", error_);
      return null;
    }
  }

  function safeDataPath(value, fallback) {
    const candidate = typeof value === "string" ? value : fallback;
    return /^\.\/data\/[A-Za-z0-9._/+%~-]+$/.test(candidate) && !candidate.includes("..")
      ? candidate
      : fallback;
  }

  function safeGitRef(branch, commit) {
    if (/^[A-Za-z0-9._/-]+$/.test(String(branch || "")) && !String(branch).includes("..")) return branch;
    if (/^[0-9a-f]{40}$/.test(String(commit || ""))) return commit;
    return "develop";
  }

  // =========================================================================
  // Data Loading & Versions
  // =========================================================================

  async function loadVersions() {
    try {
      const res = await fetch("./data/versions.json");
      if (res.ok) {
        versionsList = await res.json();
        populateVersionsSelect();
      }
    } catch (error_) {
      console.debug("Failed to fetch versions manifest, using local snapshot:", error_);
      versionsList = [{
        id: "latest",
        label: "v5.0.0-SNAPSHOT (latest)",
        file: "./data/w3c-report.json",
        earlFile: "./data/earl-report.ttl"
      }];
    }
    const latest = versionsList.find(version => version.id === "latest") || versionsList[0];
    if (latest) selectVersion(latest);
    await loadReport(currentVersionFile);
  }

  function populateVersionsSelect() {
    const versionControl = document.querySelector(".version-control");
    if (!versionsList || versionsList.length <= 1) {
      if (protocolVersionRow) protocolVersionRow.hidden = true;
      return;
    }
    if (protocolVersionRow) protocolVersionRow.hidden = false;
    if (!versionControl) return;
    versionControl.innerHTML = `<select id="version-select" class="form-select select-sm" aria-label="Select benchmark version"></select>`;
    const select = document.getElementById("version-select");
    versionsList.forEach(v => {
      const opt = document.createElement("option");
      opt.value = v.id;
      opt.textContent = v.label;
      select.appendChild(opt);
    });

    select.addEventListener("change", (e) => {
      const version = versionsList.find(candidate => candidate.id === e.target.value);
      if (!version) return;
      selectVersion(version);
      void loadReport(currentVersionFile);
    });
  }

  function selectVersion(version) {
    currentVersion = version;
    currentVersionFile = safeDataPath(version.file, "./data/w3c-report.json");
    downloadJson.href = currentVersionFile;
    if (version.earlFile) {
      currentVersionEarlFile = safeDataPath(version.earlFile, "./data/earl-report.ttl");
      downloadEarl.href = currentVersionEarlFile;
      downloadEarl.hidden = false;
    } else {
      currentVersionEarlFile = null;
      downloadEarl.removeAttribute("href");
      downloadEarl.hidden = true;
    }
  }

  async function loadReport(filePath) {
    tableBody.innerHTML = `<tr><td colspan="5" class="empty-state">Loading test report...</td></tr>`;
    try {
      const res = await fetch(filePath);
      if (!res.ok) throw new Error("HTTP " + res.status + " " + res.statusText);
      reportData = await res.json();
      initDashboard();
    } catch (err) {
      if (window.__CORESE_W3C_DATA__) {
        reportData = window.__CORESE_W3C_DATA__;
        initDashboard();
      } else {
        console.error("Failed to load report data:", err);
        tableBody.innerHTML = `<tr><td colspan="5" class="empty-state">Unable to load test data.<br>Please ensure tests have been executed via <code>./gradlew test</code>.</td></tr>`;
      }
    }
  }

  function initDashboard() {
    renderMetadata();
    renderKpis();
    flattenTests();
    renderSuitesGrid();
    populateSuiteSelect();
    readUrlHash();
  }

  // =========================================================================
  // Protocol Tile & Provenance
  // =========================================================================

  function formatStorageLabel(storage) {
    if (!storage) return "Default storage";
    const manager = Array.isArray(storage.managerClasses) && storage.managerClasses[0]
      ? storage.managerClasses[0].split(".").pop()
      : null;
    if (manager === "MemoryStorageManager") return "MemoryStorage";
    return manager || storage.type || "Default storage";
  }

  function updateDocLinks(gitRef) {
    document.querySelectorAll(".exclusions-link").forEach(a => {
      const href = a.getAttribute("href") || "";
      const hashIndex = href.indexOf("#");
      const hash = hashIndex !== -1 ? href.substring(hashIndex) : "";
      a.href = "https://github.com/corese-stack/corese-w3c/blob/" + gitRef + "/docs/W3C_TEST_EXCLUSIONS.md" + hash;
    });
    document.querySelectorAll(".earl-spec-link").forEach(a => {
      a.href = "https://github.com/corese-stack/corese-w3c/blob/" + gitRef + "/docs/EARL_REPORT.md";
    });
  }

  function renderProtocolSummary(meta, core, storage) {
    if (!protocolSummaryMeta) return;
    const coreVer = core.version ? `Corese ${core.version}` : "Corese";
    const coreShort = shortSha(core.commit);
    const parts = [coreShort ? `${coreVer} (${coreShort})` : coreVer, formatStorageLabel(storage)];
    const dur = numeric(meta.durationSeconds);
    if (dur != null) parts.push(`${dur.toFixed(1)}s`);
    const gen = formatGeneratedAt(meta.generatedAt);
    if (gen) parts.push(`Generated ${gen}`);
    protocolSummaryMeta.textContent = parts.join(" · ");
  }

  function renderProtocolScoring(summary) {
    if (!protocolScoringFacts) return;
    const overall = summary.passRate == null ? "—" : `${Number(summary.passRate).toFixed(2)}%`;
    const executed = summary.executedPassRate == null ? "—" : `${Number(summary.executedPassRate).toFixed(2)}%`;
    const overallFormula = summary.passRateFormula || "passed / total official manifest entries";
    const execFormula = summary.executedPassRateFormula || "passed / (passed + failed)";
    protocolScoringFacts.innerHTML = `
      <dt>Overall pass rate</dt><dd><strong>${escapeHtml(overall)}</strong> (${escapeHtml(overallFormula)})</dd>
      <dt>Executed pass rate</dt><dd><strong>${escapeHtml(executed)}</strong> (${escapeHtml(execFormula)})</dd>
      <dt>EARL verdicts</dt><dd><code>passed</code>, <code>failed</code>, <code>untested</code>, <code>inapplicable</code>, and <code>cantTell</code> serialized with PROV-O provenance</dd>
    `;
  }

  function formatRepoVersionHtml(version, commit, repoUrl) {
    const verHtml = escapeHtml(version || "unknown");
    const shortCommit = shortSha(commit);
    const commitHref = shortCommit ? safeExternalHref(`${repoUrl}/commit/${commit}`) : null;
    if (!commitHref) return verHtml;
    return `${verHtml} · <a class="protocol-link" href="${escapeHtml(commitHref)}" target="_blank" rel="noopener"><code>${escapeHtml(shortCommit)}</code>&nbsp;↗</a>`;
  }

  function formatStorageFactHtml(storage) {
    const managerShort = Array.isArray(storage.managerClasses) && storage.managerClasses[0]
      ? storage.managerClasses[0].split(".").pop()
      : null;
    const parts = [];
    if (storage.type) parts.push(escapeHtml(storage.type));
    if (managerShort) parts.push(`<code>${escapeHtml(managerShort)}</code>`);
    if (numeric(storage.instancesCreated) != null) {
      parts.push(`${Number(storage.instancesCreated).toLocaleString()} instances`);
    }
    return parts.join(" · ") || "Not reported";
  }

  function formatRuntimeFactText(runtime) {
    const parts = [];
    if (runtime.javaVersion) parts.push(`Java ${runtime.javaVersion}`);
    if (runtime.osName) {
      parts.push(runtime.osArchitecture ? `${runtime.osName} (${runtime.osArchitecture})` : runtime.osName);
    }
    return parts.join(" · ") || "Not reported";
  }

  function formatExecutionFactHtml(meta, run) {
    const parts = [];
    if (numeric(meta.durationSeconds) != null) {
      parts.push(`${Number(meta.durationSeconds).toFixed(2)} s`);
    }
    const runHref = safeExternalHref(run.url);
    if (runHref) {
      const runLabel = run.id ? `GitHub Actions #${run.id}\u00A0↗` : "GitHub Actions\u00A0↗";
      parts.push(`<a class="protocol-link" href="${escapeHtml(runHref)}" target="_blank" rel="noopener">${escapeHtml(runLabel)}</a>`);
    }
    return parts.join(" · ") || "Local run";
  }

  function renderProtocolEnvironment(meta, core, harness, harnessCommit, storage, runtime, run) {
    if (!protocolEnvFacts) return;
    const coreHtml = formatRepoVersionHtml(core.version, core.commit, "https://github.com/corese-stack/corese-core");
    const harnessHtml = formatRepoVersionHtml(harness.version || meta.version, harnessCommit, "https://github.com/corese-stack/corese-w3c");
    const storageHtml = formatStorageFactHtml(storage);
    const runtimeText = formatRuntimeFactText(runtime);
    const execHtml = formatExecutionFactHtml(meta, run);

    protocolEnvFacts.innerHTML = `
      <dt>Corese engine</dt><dd>${coreHtml}</dd>
      <dt>Test harness</dt><dd>${harnessHtml}</dd>
      <dt>Storage</dt><dd>${storageHtml}</dd>
      <dt>Runtime</dt><dd>${escapeHtml(runtimeText)}</dd>
      <dt>Execution</dt><dd>${execHtml}</dd>
    `;
  }

  function renderMetadata() {
    const meta = reportData.metadata || {};
    const summary = reportData.summary || {};
    const git = meta.git || {};
    const harness = meta.harness || {};
    const core = meta.core || {};
    const storage = meta.storage || {};
    const runtime = meta.runtime || {};
    const run = meta.run || {};

    const harnessCommit = harness.commit || git.commit;
    const targetBranch = currentVersion?.branch || git.branch;
    const gitRef = safeGitRef(targetBranch, harnessCommit);

    updateDocLinks(gitRef);
    renderProtocolSummary(meta, core, storage);
    renderProtocolScoring(summary);
    renderProtocolEnvironment(meta, core, harness, harnessCommit, storage, runtime, run);
  }

  // =========================================================================
  // KPI Overview & Meters
  // =========================================================================

  function setOutcomeKpi(numEl, noteEl, outcomeKey, count, total) {
    const meta = OUTCOME_META[outcomeKey];
    if (numEl) {
      numEl.textContent = count.toLocaleString();
      numEl.classList.toggle("is-zero", count === 0);
    }
    if (noteEl && meta) {
      const role = count > 0 ? meta.kpiRole : meta.zeroRole;
      noteEl.textContent = `${formatPct(count, total)} · ${role}`;
    }
  }

  function renderPassedKpi(passed, summary) {
    valPassed.textContent = passed.toLocaleString();
    valPassed.classList.toggle("is-zero", passed === 0);
    if (!valPassRate) return;
    if (summary.passRate == null) {
      valPassRate.textContent = "No official entries";
      valPassRate.removeAttribute("title");
      return;
    }
    const overallPct = Number(summary.passRate);
    valPassRate.textContent = `${overallPct.toFixed(1)}% overall`;
    if (summary.executedPassRate == null) {
      valPassRate.title = `Overall pass rate: ${overallPct.toFixed(2)}% (passed / total)`;
    } else {
      const execPct = Number(summary.executedPassRate);
      valPassRate.title = `Overall pass rate: ${overallPct.toFixed(2)}% (passed / total) · Executed pass rate: ${execPct.toFixed(2)}% (passed / (passed + failed))`;
    }
  }

  function renderOverviewMeta(suiteCount, suites, summary) {
    if (overviewMeta) {
      const overallStr = summary.passRate == null ? "—" : `${Number(summary.passRate).toFixed(1)}%`;
      const execStr = summary.executedPassRate == null ? "—" : `${Number(summary.executedPassRate).toFixed(1)}%`;
      overviewMeta.textContent = `${suiteCount} W3C suite${suiteCount === 1 ? "" : "s"} · ${execStr} executed pass rate · ${overallStr} overall`;
    }
    if (specsMeta) {
      const fullPass = suites.filter(s => (numeric(s.total) || 0) > 0 && numeric(s.passed) === numeric(s.total)).length;
      specsMeta.textContent = `${fullPass}/${suiteCount} suites at 100%`;
    }
  }

  function renderKpis() {
    const summary = reportData.summary || {};
    const total = Number(summary.total || 0);
    const passed = Number(summary.passed || 0);
    const failedCount = Number(summary.failed || 0);
    const untestedCount = Number(summary.untested ?? summary.skipped ?? 0);
    const inapplicableCount = Number(summary.inapplicable || 0);
    const cantTellCount = Number(summary.cantTell || 0);
    const suites = visibleSuites();
    const suiteCount = suites.length;

    valTotal.textContent = total.toLocaleString();
    if (valSuitesCount) {
      valSuitesCount.textContent = `${suiteCount} W3C suite${suiteCount === 1 ? "" : "s"}`;
    }

    renderPassedKpi(passed, summary);
    setOutcomeKpi(valFailed, valFailedNote, "FAILED", failedCount, total);
    setOutcomeKpi(valUntested, valUntestedNote, "UNTESTED", untestedCount, total);
    setOutcomeKpi(valInapplicable, valInapplicableNote, "INAPPLICABLE", inapplicableCount, total);
    setOutcomeKpi(valCantTell, valCantTellNote, "CANT_TELL", cantTellCount, total);
    renderOverviewMeta(suiteCount, suites, summary);

    if (globalMeter) {
      globalMeter.innerHTML = buildMeterSegments(summary, total);
    }
  }

  function buildMeterSegments(stats, total) {
    if (!total || total <= 0) return "";
    const counts = {
      PASSED: numeric(stats.passed) || 0,
      FAILED: numeric(stats.failed) || 0,
      UNTESTED: numeric(stats.untested == null ? stats.skipped : stats.untested) || 0,
      INAPPLICABLE: numeric(stats.inapplicable) || 0,
      CANT_TELL: numeric(stats.cantTell) || 0
    };

    const segments = [];
    for (const key of ["PASSED", "FAILED", "UNTESTED", "INAPPLICABLE", "CANT_TELL"]) {
      const count = counts[key];
      if (count <= 0) continue;
      const meta = OUTCOME_META[key];
      const pct = ((count / total) * 100).toFixed(1);
      segments.push(
        `<div class="meter-segment ${meta.meterClass}" style="flex: ${count} 1 0%;" title="${meta.label}: ${count.toLocaleString()} (${pct}%)"></div>`
      );
    }
    return segments.join("");
  }

  // =========================================================================
  // Specifications Grid & Sorting
  // =========================================================================

  function visibleSuites() {
    return reportData?.suites || [];
  }

  function suiteFamilyOrder(suite) {
    return SPEC_META[suite.id]?.order ?? 999;
  }

  function suiteIssueBucket(failCount, otherCount) {
    if (failCount > 0) return 0;
    if (otherCount > 0) return 1;
    return 2;
  }

  function suiteNonPassCount(suite) {
    return (numeric(suite.untested ?? suite.skipped) || 0)
      + (numeric(suite.cantTell) || 0)
      + (numeric(suite.inapplicable) || 0);
  }

  function compareSuitesByIssues(a, b) {
    const aFail = numeric(a.failed) || 0;
    const bFail = numeric(b.failed) || 0;
    const aBucket = suiteIssueBucket(aFail, suiteNonPassCount(a));
    const bBucket = suiteIssueBucket(bFail, suiteNonPassCount(b));
    if (aBucket !== bBucket) return aBucket - bBucket;
    if (aFail !== bFail) return bFail - aFail;
    const aRate = numeric(a.passRate) ?? 100;
    const bRate = numeric(b.passRate) ?? 100;
    if (aRate !== bRate) return aRate - bRate;
    return suiteFamilyOrder(a) - suiteFamilyOrder(b);
  }

  function sortedSuites(mode = suiteSortMode) {
    const suites = [...visibleSuites()];
    if (mode === "issues") {
      return suites.sort(compareSuitesByIssues);
    }
    return suites.sort((a, b) => {
      const orderDiff = suiteFamilyOrder(a) - suiteFamilyOrder(b);
      if (orderDiff !== 0) return orderDiff;
      return String(a.name || "").localeCompare(String(b.name || ""));
    });
  }

  function buildSuiteCountsHtml(suite) {
    const passed = numeric(suite.passed) || 0;
    const total = numeric(suite.total) || 0;
    const counts = {
      FAILED: numeric(suite.failed) || 0,
      UNTESTED: numeric(suite.untested == null ? suite.skipped : suite.untested) || 0,
      INAPPLICABLE: numeric(suite.inapplicable) || 0,
      CANT_TELL: numeric(suite.cantTell) || 0
    };

    const items = [
      `<span class="suite-count-item ${OUTCOME_META.PASSED.suiteCountClass}">${passed.toLocaleString()}/${total.toLocaleString()} ${OUTCOME_META.PASSED.suiteNoun}</span>`
    ];
    for (const key of ["FAILED", "UNTESTED", "INAPPLICABLE", "CANT_TELL"]) {
      const count = counts[key];
      if (count > 0) {
        const meta = OUTCOME_META[key];
        items.push(`<span class="suite-count-item ${meta.suiteCountClass}">${count.toLocaleString()} ${meta.suiteNoun}</span>`);
      }
    }

    return `<div class="suite-breakdown">${items.join("")}</div>`;
  }

  function formatSuitePercentTooltip(suite, passRate) {
    if (passRate == null) return "";
    const execRate = numeric(suite.executedPassRate);
    if (execRate != null && Math.abs(execRate - passRate) >= 0.05) {
      return `Overall: ${passRate.toFixed(1)}% (${suite.passed}/${suite.total}) · Executed: ${execRate.toFixed(1)}%`;
    }
    return `${passRate.toFixed(1)}% (${suite.passed}/${suite.total} passed)`;
  }

  function renderSuitesGrid() {
    suitesGrid.innerHTML = "";
    sortedSuites().forEach(suite => {
      const isActive = currentSuite === suite.id;
      const item = document.createElement("article");
      item.className = "suite-item" + (isActive ? " active" : "");
      item.dataset.suiteId = suite.id;

      const meta = SPEC_META[suite.id] || {};
      const displayTitle = meta.shortTitle || suite.name;
      const familyBadge = meta.family ? `<span class="tag-format">${escapeHtml(meta.family)}</span>` : "";

      const specificationHref = safeExternalHref(suite.specification || meta.specUrl);
      const manifestHref = safeExternalHref(suite.manifest || meta.testSuiteUrl);
      const extLinks = [];
      if (specificationHref) {
        extLinks.push(`<a href="${escapeHtml(specificationHref)}" target="_blank" rel="noopener" class="suite-ext-link">Spec&nbsp;↗</a>`);
      }
      if (manifestHref) {
        extLinks.push(`<a href="${escapeHtml(manifestHref)}" target="_blank" rel="noopener" class="suite-ext-link">Suite&nbsp;↗</a>`);
      }
      const linksHtml = extLinks.length ? `<span class="suite-ext-links">${extLinks.join("")}</span>` : "";

      const passRate = numeric(suite.passRate);
      const total = numeric(suite.total);
      const percentTooltip = formatSuitePercentTooltip(suite, passRate);

      item.innerHTML = `
        <div class="suite-header-line">
          <div class="suite-title-group">
            <button type="button" class="suite-title suite-toggle-btn" data-suite-id="${escapeHtml(suite.id)}" aria-pressed="${isActive ? "true" : "false"}" title="Filter by ${escapeHtml(suite.name)}">${escapeHtml(displayTitle)}</button>
            ${familyBadge}
          </div>
          <span class="suite-percent" title="${escapeHtml(percentTooltip)}">${passRate == null ? "—" : passRate.toFixed(1) + "%"}</span>
        </div>
        <div class="suite-meter">
          ${buildMeterSegments(suite, total)}
        </div>
        <div class="suite-footer">
          ${buildSuiteCountsHtml(suite)}
          ${linksHtml}
        </div>
      `;

      suitesGrid.appendChild(item);
    });
  }

  function toggleSuiteSelection(suiteId) {
    currentSuite = currentSuite === suiteId ? "all" : suiteId;
    suiteSelect.value = currentSuite;
    updateSuiteItems();
    applyFilters();
  }

  function updateSuiteItems() {
    document.querySelectorAll(".suite-item").forEach(item => {
      const isActive = item.dataset.suiteId === currentSuite;
      item.classList.toggle("active", isActive);
      const toggleBtn = item.querySelector(".suite-toggle-btn");
      if (toggleBtn) toggleBtn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function populateSuiteSelect() {
    suiteSelect.innerHTML = `<option value="all">All Specifications (${allTests.length})</option>`;
    sortedSuites("family").forEach(suite => {
      const opt = document.createElement("option");
      opt.value = suite.id;
      opt.textContent = `${suite.name} (${suite.total})`;
      suiteSelect.appendChild(opt);
    });

    suiteSelect.value = currentSuite;
    suiteSelect.onchange = (e) => {
      currentSuite = e.target.value;
      updateSuiteItems();
      applyFilters();
    };
  }

  function flattenTests() {
    allTests = [];
    visibleSuites().forEach(suite => {
      (suite.tests || []).forEach(test => {
        allTests.push({
          ...test,
          suiteId: suite.id,
          suiteName: suite.name,
          component: suite.component || "corese-core",
          specification: suite.specification,
          manifest: suite.manifest,
          transport: suite.transport,
          outcome: normalizeOutcome(test)
        });
      });
    });
  }

  // =========================================================================
  // Filtering & Table Rendering
  // =========================================================================

  function updateActiveFilterBadge() {
    if (!activeFilterBadge) return;
    const parts = [];
    if (currentSuite !== "all") {
      const suiteObj = visibleSuites().find(s => s.id === currentSuite);
      parts.push(suiteObj ? suiteObj.name : currentSuite);
    }
    if (currentStatus !== "all") {
      parts.push(outcomeLabel(currentStatus));
    }
    if (searchQuery.trim()) {
      parts.push(`“${searchQuery.trim()}”`);
    }
    if (parts.length > 0) {
      const text = parts.join(" · ");
      activeFilterBadge.textContent = text;
      activeFilterBadge.title = text;
      activeFilterBadge.hidden = false;
    } else {
      activeFilterBadge.textContent = "";
      activeFilterBadge.removeAttribute("title");
      activeFilterBadge.hidden = true;
    }
  }

  function applyFilters() {
    const q = searchQuery.toLowerCase().trim();

    filteredTests = allTests.filter(test => {
      if (currentSuite !== "all" && test.suiteId !== currentSuite) return false;
      if (currentStatus !== "all" && test.outcome !== currentStatus) return false;
      if (q) {
        const inName = (test.name || "").toLowerCase().includes(q);
        const inDisplay = (test.displayName || "").toLowerCase().includes(q);
        const inDescription = (test.description || "").toLowerCase().includes(q);
        const inTestUri = (test.testUri || "").toLowerCase().includes(q);
        const inReason = (test.skipReason || "").toLowerCase().includes(q);
        const inSuite = (test.suiteName || "").toLowerCase().includes(q);
        if (!inName && !inDisplay && !inDescription && !inTestUri && !inReason && !inSuite) return false;
      }
      return true;
    });

    const isFiltered = (currentSuite !== "all" || currentStatus !== "all" || searchQuery !== "");
    if (btnResetFilters) {
      btnResetFilters.hidden = !isFiltered;
    }

    updateActiveFilterBadge();
    updateStatusPills();
    updateMetricBlockActive();
    renderTable();
    updateUrlHash();
  }

  function resetAllFilters() {
    searchQuery = "";
    searchInput.value = "";
    currentSuite = "all";
    suiteSelect.value = "all";
    currentStatus = "all";
    updateSuiteItems();
    applyFilters();
  }

  function renderTable() {
    const total = filteredTests.length;
    explorerCount.textContent = `${total.toLocaleString()} test${total === 1 ? "" : "s"}`;

    if (total === 0) {
      tableBody.innerHTML = `<tr><td colspan="5" class="empty-state">No matching test cases found.<br><button type="button" class="btn btn-sm btn-inline-reset">Clear all filters</button></td></tr>`;
      return;
    }

    tableBody.innerHTML = filteredTests.map((test, idx) => {
      const outcome = test.outcome;
      const statusClass = "status-" + outcome.toLowerCase();
      const durationMs = Math.max(0, numeric(test.durationMs) || 0);
      const testLabel = test.displayName || test.name;

      return `
        <tr class="clickable-row" data-row-index="${idx}">
          <td><span class="status-badge ${statusClass}">${escapeHtml(outcomeLabel(outcome))}</span></td>
          <td><span class="spec-tag">${escapeHtml(test.suiteName)}</span></td>
          <td><div class="test-name">${escapeHtml(testLabel)}</div></td>
          <td class="text-right"><span class="font-mono">${durationMs}ms</span></td>
          <td class="text-center">
            <button type="button" class="btn-row-detail" data-row-index="${idx}" aria-label="View details for ${escapeHtml(testLabel)}">Details&nbsp;&rsaquo;</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  // =========================================================================
  // Test Detail Modal & Fixture Preview
  // =========================================================================

  function getActionLabel(fileName) {
    if (fileName.endsWith(".rq")) return "Query File";
    if (fileName.endsWith(".ru")) return "Update File";
    return "Input";
  }

  function getDataLabel(test) {
    if (test.testType?.includes("UPDATE") || test.actionUri?.endsWith(".ru")) {
      return "Initial Data";
    }
    return "Data File";
  }

  function buildDataFixtureLink(test) {
    if (!test.dataUri || test.dataUri === test.actionUri) return null;
    const isHttp = test.dataUri.startsWith("https://") || test.dataUri.startsWith("http://");
    const fileName = test.dataUri.split("/").pop() || "Data File";
    const label = getDataLabel(test);
    if (!isHttp) {
      return `<span>${label}: <code>${escapeHtml(test.dataUri)}</code></span>`;
    }
    const dataHref = safeExternalHref(test.dataUri);
    return dataHref
      ? `<span>${label}: <a href="${escapeHtml(dataHref)}" target="_blank" rel="noopener"><code>${escapeHtml(fileName)}</code>&nbsp;↗</a></span>`
      : null;
  }

  function buildFixtureLinks(test) {
    const fixtureLinks = [];
    if (test.actionUri) {
      const fileName = test.actionUri.split("/").pop() || "Input File";
      const actionHref = safeExternalHref(test.actionUri);
      if (actionHref) {
        const label = getActionLabel(fileName);
        fixtureLinks.push(`<span>${label}: <a href="${escapeHtml(actionHref)}" target="_blank" rel="noopener"><code>${escapeHtml(fileName)}</code>&nbsp;↗</a><button type="button" class="btn-view btn-preview-fixture" data-url="${escapeHtml(actionHref)}" data-name="${escapeHtml(fileName)}">Preview</button></span>`);
      }
    }
    const dataLink = buildDataFixtureLink(test);
    if (dataLink) fixtureLinks.push(dataLink);

    if (test.resultUri) {
      const isHttp = test.resultUri.startsWith("https://") || test.resultUri.startsWith("http://");
      const resultFileName = test.resultUri.split("/").pop() || "Expected Result";
      const resultHref = safeExternalHref(test.resultUri);
      if (isHttp && resultHref) {
        fixtureLinks.push(`<span>Expected: <a href="${escapeHtml(resultHref)}" target="_blank" rel="noopener"><code>${escapeHtml(resultFileName)}</code>&nbsp;↗</a><button type="button" class="btn-view btn-preview-fixture" data-url="${escapeHtml(resultHref)}" data-name="${escapeHtml(resultFileName)}">Preview</button></span>`);
      } else if (!isHttp) {
        fixtureLinks.push(`<span>Expected: <code>${escapeHtml(test.resultUri)}</code></span>`);
      }
    }
    return fixtureLinks;
  }

  function buildSpecificationLinks(test) {
    const meta = SPEC_META[test.suiteId] || {};
    const git = reportData?.metadata?.git || {};
    const harnessCommit = reportData?.metadata?.harness?.commit || git.commit;
    const gitRef = safeGitRef(harnessCommit, git.branch);

    const links = [];
    const specificationHref = safeExternalHref(test.specification || meta.specUrl);
    const suiteHref = safeExternalHref(test.manifest || meta.testSuiteUrl);
    if (specificationHref) links.push(`<a href="${escapeHtml(specificationHref)}" target="_blank" rel="noopener">W3C Specification&nbsp;↗</a>`);
    if (suiteHref) links.push(`<a href="${escapeHtml(suiteHref)}" target="_blank" rel="noopener">Official Suite Manifest&nbsp;↗</a>`);
    if (test.manifestUri && test.manifestUri !== (test.manifest || meta.testSuiteUrl)) {
      const testManifestHref = safeExternalHref(test.manifestUri);
      if (testManifestHref) {
        links.push(`<a href="${escapeHtml(testManifestHref)}" target="_blank" rel="noopener">Test Manifest&nbsp;↗</a>`);
      }
    }
    if (meta.javaPath) {
      const className = meta.javaPath.split("/").pop() || "Test Runner";
      const sourceHref = safeExternalHref("https://github.com/corese-stack/corese-w3c/blob/"
        + encodeURIComponent(gitRef) + "/" + meta.javaPath.split("/").map(encodeURIComponent).join("/"));
      if (sourceHref) {
        links.push(`<a href="${escapeHtml(sourceHref)}" target="_blank" rel="noopener">${escapeHtml(className)}&nbsp;↗</a>`);
      }
    }
    const logHref = safeExternalHref(test.logUri);
    if (logHref) {
      links.push(`<a href="${escapeHtml(logHref)}" target="_blank" rel="noopener">CI Run Log&nbsp;↗</a>`);
    }
    return links.join(" &nbsp;&bull;&nbsp; ") || "-";
  }

  const SKIP_REASON_PREFIXES = [
    ["OPTIONAL_UNSUPPORTED:", "Optional Feature Outside the RDF 1.1 Profile"],
    ["SPEC_VERSION_MISMATCH:", "Outside the JSON-LD 1.1 Specification Profile"],
    ["UPSTREAM_TITANIUM_1_6:", "Historical Deferral (Titanium JSON-LD 1.6.0)"],
    ["UPSTREAM_FIXTURE:", "Historical Deferral (RDFa Benchmark)"]
  ];

  function parseSkipReason(skipReason) {
    for (const [prefix, label] of SKIP_REASON_PREFIXES) {
      if (skipReason.startsWith(prefix)) {
        return {
          categoryBadge: label,
          rationaleText: skipReason.slice(prefix.length).trim()
        };
      }
    }
    return { categoryBadge: "Documented Exclusion", rationaleText: skipReason };
  }

  function renderSkipCallout(badge, paragraphs) {
    modalSkipReasonGroup.hidden = false;
    const bodyHtml = paragraphs
      .filter(Boolean)
      .map(p => `<div class="callout-desc">${escapeHtml(p)}</div>`)
      .join("");
    modalSkipReason.innerHTML = `<div class="callout-badge">${escapeHtml(badge)}</div>${bodyHtml}`;
  }

  function renderModalSkipSection(test) {
    if (test.skipReason) {
      const parsed = parseSkipReason(test.skipReason);
      renderSkipCallout(parsed.categoryBadge, [parsed.rationaleText]);
      return;
    }

    const normError = normalizeText(test.errorMessage);
    const normInfo = normalizeText(test.info);
    const hasDiagnosticContext = test.outcome === "FAILED" || test.outcome === "CANT_TELL" || test.info;
    if (!hasDiagnosticContext) {
      modalSkipReasonGroup.hidden = true;
      return;
    }

    const known = KNOWN_FAILURE_RATIONALES.find(r => r.match(test));
    if (known) {
      const showExtraInfo = Boolean(test.info)
        && normInfo !== normalizeText(known.desc)
        && (test.outcome !== "FAILED" || normInfo !== normError);
      renderSkipCallout(known.badge, [known.desc, showExtraInfo ? test.info : null]);
      return;
    }

    const suppressDuplicateFailureInfo = test.outcome === "FAILED" && normInfo && normInfo === normError;
    if (test.info && !suppressDuplicateFailureInfo) {
      renderSkipCallout("Diagnostic Information", [test.info]);
      return;
    }

    modalSkipReasonGroup.hidden = true;
  }

  function openModal(test) {
    if (!test) return;
    currentModalTest = test;

    modalStatus.textContent = outcomeLabel(test.outcome);
    modalStatus.className = "status-badge status-" + test.outcome.toLowerCase();
    modalTitle.textContent = test.name || "Test Case Details";
    modalSuite.textContent = test.suiteName;
    modalDuration.textContent = Math.max(0, numeric(test.durationMs) || 0) + " ms";

    const hasDistinctDisplay = Boolean(test.displayName && test.displayName !== test.name);
    modalDisplayNameGroup.hidden = !hasDistinctDisplay;
    if (hasDistinctDisplay) modalDisplayName.textContent = test.displayName;

    modalDescriptionGroup.hidden = !test.description;
    if (test.description) modalDescription.textContent = test.description;

    modalTestTypeGroup.hidden = !test.testType;
    if (test.testType) modalTestType.textContent = test.testType;

    modalTestUriGroup.hidden = !test.testUri;
    if (test.testUri) {
      const testHref = safeExternalHref(test.testUri);
      modalTestUri.innerHTML = testHref
        ? `<a href="${escapeHtml(testHref)}" target="_blank" rel="noopener">${escapeHtml(test.testUri)}&nbsp;↗</a>`
        : escapeHtml(test.testUri);
    }

    if (modalCopyUriBtn) modalCopyUriBtn.textContent = "Copy IRI";
    modalFixturePreviewGroup.hidden = true;

    const fixtureLinks = buildFixtureLinks(test);
    modalFixturesGroup.hidden = fixtureLinks.length === 0;
    if (fixtureLinks.length > 0) modalFixtures.innerHTML = fixtureLinks.join(" &nbsp;&bull;&nbsp; ");

    modalLinks.innerHTML = buildSpecificationLinks(test);
    renderModalSkipSection(test);

    const showFailureError = test.outcome === "FAILED" && Boolean(test.errorMessage);
    modalErrorGroup.hidden = !showFailureError;
    if (showFailureError) modalError.textContent = test.errorMessage;

    showDialog(modal);
    updateUrlHash();
  }

  function onTestModalDismiss() {
    currentModalTest = null;
    modalFixturePreviewGroup.hidden = true;
    updateUrlHash();
  }

  async function previewFixture(url, fileName) {
    if (!modalFixturePreviewGroup || !modalFixturePreviewContent) return;
    modalFixturePreviewGroup.hidden = false;
    if (modalFixturePreviewTitle) {
      modalFixturePreviewTitle.textContent = `Fixture Preview (${fileName || ""})`;
    }
    modalFixturePreviewContent.textContent = "Loading preview...";
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      modalFixturePreviewContent.textContent = text || "(Empty file)";
    } catch (e) {
      modalFixturePreviewContent.textContent = `Preview unavailable directly (${e.message}). This typically occurs when remote hosts (e.g. W3C or GitHub) restrict cross-origin access (CORS). Please click the direct link above to open this fixture in a new tab.`;
    }
  }

  // =========================================================================
  // UI State Sync & Event Listeners
  // =========================================================================

  function updateStatusPills() {
    statusPills.querySelectorAll(".filter-btn").forEach(b => {
      const isActive = b.dataset.status === currentStatus;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function updateMetricBlockActive() {
    document.querySelectorAll(".metric-block").forEach(block => {
      const status = block.dataset.status;
      const isActive = status === currentStatus && currentStatus !== "all";
      block.classList.toggle("active", isActive);
      block.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function initMetricBlocks() {
    document.querySelectorAll(".metric-block").forEach(block => {
      block.addEventListener("click", () => {
        const targetStatus = block.dataset.status;
        if (!targetStatus) return;
        currentStatus = (currentStatus === targetStatus && targetStatus !== "all") ? "all" : targetStatus;
        applyFilters();
      });
    });
  }

  function initSuitesInteractions() {
    if (suitesGrid) {
      suitesGrid.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const btn = e.target.closest(".suite-toggle-btn");
        const suiteId = btn?.dataset.suiteId || e.target.closest(".suite-item")?.dataset.suiteId;
        if (suiteId) toggleSuiteSelection(suiteId);
      });
    }

    if (suiteSortGroup) {
      suiteSortGroup.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-suite-sort]");
        if (!btn) return;
        const mode = btn.dataset.suiteSort;
        if (mode === suiteSortMode) return;
        suiteSortMode = mode;
        suiteSortGroup.querySelectorAll("[data-suite-sort]").forEach(b => {
          const isActive = b.dataset.suiteSort === suiteSortMode;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
        renderSuitesGrid();
      });
    }
  }

  function initTableInteractions() {
    if (tableBody) {
      tableBody.addEventListener("click", (e) => {
        if (e.target.closest(".btn-inline-reset")) {
          resetAllFilters();
          return;
        }
        const trigger = e.target.closest("[data-row-index]");
        if (!trigger) return;
        const idx = Number(trigger.dataset.rowIndex);
        if (Number.isInteger(idx) && filteredTests[idx]) {
          openModal(filteredTests[idx]);
        }
      });
    }

    if (btnResetFilters) {
      btnResetFilters.addEventListener("click", resetAllFilters);
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        applyFilters();
      });
    }

    if (statusPills) {
      statusPills.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        currentStatus = btn.dataset.status;
        applyFilters();
      });
    }

    if (modalFixtures) {
      modalFixtures.addEventListener("click", (e) => {
        const previewBtn = e.target.closest(".btn-preview-fixture");
        if (!previewBtn) return;
        const url = previewBtn.dataset.url;
        const name = previewBtn.dataset.name;
        if (url) void previewFixture(url, name);
      });
    }
  }

  function attachDetailsAnimation(details, { duration = 260, easing = "cubic-bezier(0.25, 1, 0.5, 1)" } = {}) {
    if (!details || details._hasAccordionAnim) return;
    details._hasAccordionAnim = true;

    const summary = details.querySelector(":scope > summary");
    if (!summary) return;

    let animation = null;
    let isClosing = false;
    let isExpanding = false;

    const finish = (isOpen) => {
      details.open = isOpen;
      animation = null;
      isClosing = false;
      isExpanding = false;
      details.style.height = "";
      details.style.overflow = "";
    };

    summary.addEventListener("click", (e) => {
      if (e.target.closest("a, button, input, select, textarea")) return;
      e.preventDefault();

      if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
        details.open = !details.open;
        return;
      }

      if (isClosing || !details.open) {
        details.style.overflow = "hidden";
        const startHeight = details.offsetHeight;
        details.open = true;
        const endHeight = details.scrollHeight;
        if (animation) animation.cancel();
        isExpanding = true;
        isClosing = false;
        animation = details.animate({ height: [`${startHeight}px`, `${endHeight}px`] }, { duration, easing });
        animation.onfinish = () => finish(true);
        animation.oncancel = () => { isExpanding = false; };
      } else if (isExpanding || details.open) {
        details.style.overflow = "hidden";
        const startHeight = details.offsetHeight;
        const endHeight = summary.offsetHeight;
        if (animation) animation.cancel();
        isClosing = true;
        isExpanding = false;
        animation = details.animate({ height: [`${startHeight}px`, `${endHeight}px`] }, { duration, easing });
        animation.onfinish = () => finish(false);
        animation.oncancel = () => { isClosing = false; };
      }
    });
  }

  function initProtocolTile() {
    attachDetailsAnimation(protocolTile, { duration: 280 });
    bindCopyButton(btnCopyRepro, () => btnCopyRepro?.dataset.copyCmd || "", "Copy");
  }

  function initModals() {
    bindModalDismiss(modal, [modalCloseBtn, modalOkBtn], onTestModalDismiss);
    bindCopyButton(modalCopyUriBtn, () => currentModalTest?.testUri || "", "Copy IRI");

    const onLegalDismiss = () => {
      if (window.location.hash === "#legal") {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
    bindModalDismiss(legalModal, [legalCloseBtn, legalOkBtn], onLegalDismiss);
    if (legalBtn) {
      legalBtn.addEventListener("click", () => {
        showDialog(legalModal);
        history.replaceState(null, "", "#legal");
      });
    }
  }

  // =========================================================================
  // Deep-Linking (URL Hash) & Keyboard Shortcuts
  // =========================================================================

  function matchesTest(test, testParam) {
    if (!test || !testParam) return false;
    if (test.testUri === testParam) return true;
    if ((test.displayName || test.name) === testParam) return true;
    return Boolean(test.testUri?.endsWith("#" + testParam) || test.testUri?.endsWith("/" + testParam));
  }

  function updateUrlHash() {
    if (isSyncingHash) return;
    const params = new URLSearchParams();
    if (currentSuite && currentSuite !== "all") params.set("suite", currentSuite);
    if (currentStatus && currentStatus !== "all") params.set("status", currentStatus);
    if (searchQuery) params.set("q", searchQuery);
    if (currentModalTest) {
      const testIdentifier = currentModalTest.testUri || currentModalTest.displayName || currentModalTest.name;
      if (testIdentifier) params.set("test", testIdentifier);
    }
    const hash = params.toString();
    const newUrl = hash ? `#${hash}` : window.location.pathname + window.location.search;
    history.replaceState(null, "", newUrl);
  }

  function applyUrlFilterParams(params) {
    const suite = params.get("suite") || "all";
    currentSuite = suite;
    if (suiteSelect) suiteSelect.value = suite;
    updateSuiteItems();

    const status = params.get("status") || "all";
    currentStatus = status;
    updateStatusPills();
    updateMetricBlockActive();

    const q = params.get("q") || "";
    searchQuery = q;
    if (searchInput) searchInput.value = q;
  }

  function applyUrlTestParam(testName) {
    if (!testName) {
      if (currentModalTest) {
        closeDialog(modal);
        onTestModalDismiss();
      }
      return;
    }
    let found = null;
    if (currentSuite && currentSuite !== "all") {
      found = allTests.find(t => t.suiteId === currentSuite && matchesTest(t, testName));
    }
    if (!found) {
      found = allTests.find(t => matchesTest(t, testName));
    }
    if (found) {
      openModal(found);
    } else if (currentModalTest) {
      closeDialog(modal);
      onTestModalDismiss();
    }
  }

  function readUrlHash() {
    isSyncingHash = true;
    try {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) {
        applyUrlFilterParams(new URLSearchParams());
        applyFilters();
        if (currentModalTest) {
          closeDialog(modal);
          onTestModalDismiss();
        }
        if (legalModal?.open) closeDialog(legalModal);
        return;
      }
      if (rawHash === "legal") {
        if (currentModalTest) {
          closeDialog(modal);
          onTestModalDismiss();
        }
        showDialog(legalModal);
        applyFilters();
        return;
      }
      if (legalModal?.open) closeDialog(legalModal);

      const params = new URLSearchParams(rawHash);
      applyUrlFilterParams(params);
      applyFilters();
      applyUrlTestParam(params.get("test"));
    } finally {
      isSyncingHash = false;
    }
  }

  function isAnyModalOpen() {
    return Boolean(modal?.open || legalModal?.open);
  }

  function isTypingInInput(target) {
    if (!target) return false;
    const tag = target.tagName?.toLowerCase() || "";
    return tag === "input" || tag === "textarea" || tag === "select" || Boolean(target.isContentEditable);
  }

  function initGlobalShortcuts() {
    window.addEventListener("hashchange", readUrlHash);
    window.addEventListener("keydown", (e) => {
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (isAnyModalOpen() || isTypingInInput(e.target)) return;
        e.preventDefault();
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      } else if (e.key === "Escape" && document.activeElement === searchInput) {
        if (searchInput.value) {
          searchQuery = "";
          searchInput.value = "";
          applyFilters();
        } else {
          searchInput.blur();
        }
      }
    });
  }

  // Init
  initProtocolTile();
  initMetricBlocks();
  initSuitesInteractions();
  initTableInteractions();
  initModals();
  initGlobalShortcuts();
  void loadVersions();
})();
