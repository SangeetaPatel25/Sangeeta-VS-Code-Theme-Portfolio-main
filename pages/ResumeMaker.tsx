import Head from "next/head";
import type { ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";
import styles from "./ResumeMaker.module.css";

type ExperienceEntry = {
  id: string;
  title: string;
  company: string;
  location: string;
  dates: string;
  details: string;
};

type EducationEntry = {
  id: string;
  school: string;
  degree: string;
  location: string;
  dates: string;
  details: string;
};

type ProjectEntry = {
  id: string;
  name: string;
  technologies: string;
  dates: string;
  details: string;
};

type ResumeData = {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  links: string;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: string;
  courses: string;
  projects: ProjectEntry[];
};

type ResumeBase = Omit<ResumeData, "projects">;

const STORAGE_KEY = "portfolio-resume-draft";

const EMPTY_RESUME: ResumeData = {
  name: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  links: "",
  summary: "",
  experience: [],
  education: [],
  skills: "",
  courses: "",
  projects: [],
};

function hasStringFields(value: unknown, fields: string[]) {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return fields.every((field) => typeof record[field] === "string");
}

function isExperienceEntry(value: unknown): value is ExperienceEntry {
  return hasStringFields(value, [
    "id",
    "title",
    "company",
    "location",
    "dates",
    "details",
  ]);
}

function isEducationEntry(value: unknown): value is EducationEntry {
  return hasStringFields(value, [
    "id",
    "school",
    "degree",
    "location",
    "dates",
    "details",
  ]);
}

function isProjectEntry(value: unknown): value is ProjectEntry {
  return hasStringFields(value, [
    "id",
    "name",
    "technologies",
    "dates",
    "details",
  ]);
}

function isProjectEntryArray(value: unknown): value is ProjectEntry[] {
  return Array.isArray(value) && value.every(isProjectEntry);
}

function hasResumeBase(value: unknown): value is ResumeBase {
  if (
    !hasStringFields(value, [
      "name",
      "headline",
      "email",
      "phone",
      "location",
      "links",
      "summary",
      "skills",
      "courses",
    ])
  ) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    Array.isArray(record.experience) &&
    record.experience.every(isExperienceEntry) &&
    Array.isArray(record.education) &&
    record.education.every(isEducationEntry)
  );
}

function normalizeResumeData(value: unknown): ResumeData | null {
  if (!hasResumeBase(value)) {
    return null;
  }

  const projects = (value as Record<string, unknown>).projects;
  if (isProjectEntryArray(projects)) {
    return { ...value, projects };
  }
  if (typeof projects === "string") {
    return { ...value, projects: parseProjectEntries(linesFrom(projects)) };
  }
  return null;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function linesFrom(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

type PdfTextItem = import("pdfjs-dist/types/src/display/api").TextItem;

function isPdfTextItem(value: unknown): value is PdfTextItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.str === "string" &&
    Array.isArray(record.transform) &&
    record.transform.every((coordinate) => typeof coordinate === "number") &&
    typeof record.width === "number"
  );
}

async function extractPdfText(file: File) {
  const pdfModuleUrl: string = "/pdf.min.mjs";
  const pdfjs = (await import(
    /* webpackIgnore: true */ pdfModuleUrl
  )) as typeof import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const pdf = await pdfjs.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
  }).promise;

  if (pdf.numPages > 10) {
    await pdf.destroy();
    throw new Error("Please import a resume with 10 pages or fewer.");
  }

  const pages: string[] = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const rows: { y: number; items: PdfTextItem[] }[] = [];

    content.items.filter(isPdfTextItem).forEach((item) => {
      if (!item.str.trim()) {
        return;
      }
      const y = item.transform[5];
      let row = rows.find((candidate) => Math.abs(candidate.y - y) < 2);
      if (!row) {
        row = { y, items: [] };
        rows.push(row);
      }
      row.items.push(item);
    });

    const pageLines = rows
      .sort((first, second) => second.y - first.y)
      .map((row) => {
        const orderedItems = row.items.sort(
          (first, second) => first.transform[4] - second.transform[4]
        );
        let line = "";
        let previousItem: PdfTextItem | undefined;
        orderedItems.forEach((item) => {
          if (previousItem) {
            const gap =
              item.transform[4] -
              (previousItem.transform[4] + previousItem.width);
            line += gap > 24 ? " | " : gap > 2 ? " " : "";
          }
          line += item.str.trim();
          previousItem = item;
        });
        return line.trim();
      })
      .filter(Boolean);
    pages.push(pageLines.join("\n"));
  }

  await pdf.destroy();
  return pages.join("\n");
}

const dateRangePattern =
  /(?:\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4}\s*(?:-|–|—|to)\s*(?:(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4}|Present|Current))|(?:\b(?:19|20)\d{2}\s*(?:-|–|—|to)\s*(?:(?:19|20)\d{2}|Present|Current))/i;

const sectionPatterns: Record<string, RegExp> = {
  summary: /^(?:professional\s+)?summary$/i,
  experience: /^(?:(?:professional|work)\s+)?experience$/i,
  skills: /^(?:technical\s+)?skills$/i,
  education: /^education$/i,
  courses: /^(?:courses|certifications|courses\s+and\s+certifications)$/i,
  projects: /^projects$/i,
};

function cleanImportedLine(line: string) {
  return line.replace(/^[\s•·–—-]+/, "").trim();
}

function parseProjectEntries(lines: string[]): ProjectEntry[] {
  const entries: ProjectEntry[] = [];
  let current: ProjectEntry | null = null;
  const finishCurrent = () => {
    if (current) {
      entries.push(current);
      current = null;
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      return;
    }
    const isBullet = /^[\s•·–—-]/.test(rawLine);
    const year = line.match(/\b(?:19|20)\d{2}\b/)?.[0] || "";

    if (year && !isBullet) {
      finishCurrent();
      const [header, ...descriptionParts] = line.split(/:\s+/);
      const columns = header.split("|").map((part) => part.trim());
      const titleParts = columns[0].split(/\s+[—–-]\s+/).map((part) => part.trim());
      const name = (titleParts.shift() || "")
        .replace(new RegExp(`\\(?${year}\\)?`), "")
        .trim();
      const technologies = [
        ...titleParts,
        ...columns.slice(1).filter((part) => !part.includes(year)),
      ]
        .map((part) => part.replace(new RegExp(`\\(?${year}\\)?`), "").trim())
        .filter(Boolean)
        .join(", ");

      current = {
        id: createId(),
        name,
        technologies,
        dates: year,
        details: descriptionParts.join(": ").trim(),
      };
      return;
    }

    if (!current) {
      return;
    }
    const detail = cleanImportedLine(line);
    if (!detail) {
      return;
    }
    if (
      !current.technologies &&
      /\b(?:Arduino|Google Assistant|MQTT|MERN|React|Node(?:\.js)?|MongoDB|Express|PHP|Laravel|MySQL|Livewire|JavaScript|AWS|Docker)\b/i.test(
        detail
      )
    ) {
      current.technologies = detail;
      return;
    }

    const details = linesFrom(current.details);
    if (isBullet || details.length === 0) {
      details.push(detail);
    } else {
      details[details.length - 1] += ` ${detail}`;
    }
    current.details = details.join("\n");
  });

  finishCurrent();
  return entries;
}

function parseImportedResume(text: string): ResumeData {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const sectionLines: Record<string, string[]> = {};
  const headerLines: string[] = [];
  let currentSection = "";

  lines.forEach((line) => {
    const heading = Object.keys(sectionPatterns).find((section) =>
      sectionPatterns[section].test(line.replace(/:$/, "").trim())
    );
    if (heading) {
      currentSection = heading;
      sectionLines[currentSection] = sectionLines[currentSection] || [];
    } else if (currentSection) {
      sectionLines[currentSection].push(line);
    } else {
      headerLines.push(line);
    }
  });

  if (lines.length < 5 || headerLines.length === 0) {
    throw new Error(
      "No readable resume text was found. Scanned/image-only PDFs are not supported."
    );
  }

  const contactParts = headerLines
    .slice(1)
    .join(" | ")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
  const email = headerLines.join(" ").match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || "";
  const phone =
    headerLines.join(" ").match(/(?:\+?\d[\d\s().-]{7,}\d)/)?.[0]?.trim() || "";
  const links =
    headerLines
      .join(" ")
      .match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[A-Z0-9_./-]+/i)?.[0] ||
    "";
  const location =
    contactParts.find(
      (part) =>
        /,/.test(part) &&
        !part.includes("@") &&
        !/\d{7}/.test(part) &&
        !/linkedin|https?:\/\//i.test(part)
    ) || "";

  const summary = (sectionLines.summary || []).join(" ").replace(/\s+/g, " ").trim();
  const headline =
    summary.match(/^(.+?)\s+with\s+(?:\d+|over|more)\b/i)?.[1]?.trim() || "";

  const experienceLines = sectionLines.experience || [];
  const experience: ExperienceEntry[] = [];
  experienceLines.forEach((line, index) => {
    const dateMatch = line.match(dateRangePattern);
    if (!dateMatch || dateMatch.index === undefined) {
      return;
    }

    const beforeDate = line.slice(0, dateMatch.index).trim();
    const afterDate = line.slice(dateMatch.index + dateMatch[0].length).trim();
    const title =
      beforeDate.split("|")[0]?.trim() || afterDate.split("|").pop()?.trim() || "";
    const dates = dateMatch[0].trim();
    const employerLine = experienceLines[index + 1] || "";
    const employerParts = employerLine.split("|").map((part) => part.trim());
    const details: string[] = [];

    for (let detailIndex = index + 2; detailIndex < experienceLines.length; detailIndex += 1) {
      if (dateRangePattern.test(experienceLines[detailIndex])) {
        break;
      }
      const detail = cleanImportedLine(experienceLines[detailIndex]);
      if (detail) {
        if (/^[•·–—-]/.test(experienceLines[detailIndex]) || details.length === 0) {
          details.push(detail);
        } else {
          details[details.length - 1] += ` ${detail}`;
        }
      }
    }

    experience.push({
      id: createId(),
      title,
      company: employerParts[0] || "",
      location: employerParts[1] || "",
      dates,
      details: details.join("\n"),
    });
  });

  const educationLines = sectionLines.education || [];
  const education: EducationEntry[] = [];
  educationLines.forEach((line, index) => {
    const dateMatch = line.match(dateRangePattern);
    if (!dateMatch || dateMatch.index === undefined) {
      return;
    }
    const beforeDate = line.slice(0, dateMatch.index).trim();
    const afterDate = line.slice(dateMatch.index + dateMatch[0].length).trim();
    const degree =
      beforeDate.split("|")[0]?.trim() || afterDate.split("|").pop()?.trim() || "";
    const schoolParts = (educationLines[index + 1] || "")
      .split("|")
      .map((part) => part.trim());
    const details = schoolParts
      .slice(1)
      .filter(Boolean)
      .join(" | ")
      .replace(/^CGPA:\s*/i, "CGPA: ");
    education.push({
      id: createId(),
      degree,
      dates: dateMatch[0].trim(),
      school: schoolParts[0] || "",
      location: "",
      details,
    });
  });

  const skillText = (sectionLines.skills || []).reduce((result, line) => {
    const colon = line.indexOf(":");
    const hasCategory = colon > 0 && colon < 56;
    const value = hasCategory ? line.slice(colon + 1).trim() : line;
    if (!value) {
      return result;
    }
    return `${result}${result ? (hasCategory ? ", " : " ") : ""}${value}`;
  }, "");
  const skills = skillText
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean)
    .join(", ")
    .trim();

  return {
    ...EMPTY_RESUME,
    name: headerLines[0].replace(/\s*\|\s*.*/, "").trim(),
    headline,
    email,
    phone,
    location,
    links,
    summary,
    experience,
    education,
    skills,
    courses: (sectionLines.courses || []).map(cleanImportedLine).join("\n"),
    projects: parseProjectEntries(sectionLines.projects || []),
  };
}

const ResumeMaker = () => {
  const [resume, setResume] = useState<ResumeData>(EMPTY_RESUME);
  const [isReady, setIsReady] = useState(false);
  const [storageMessage, setStorageMessage] = useState("Loading saved draft...");
  const [importMessage, setImportMessage] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const skipNextSave = useRef(false);

  useEffect(() => {
    document.body.classList.add("resume-maker-print");
    return () => document.body.classList.remove("resume-maker-print");
  }, []);

  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(STORAGE_KEY);
      if (savedDraft) {
        const parsedDraft: unknown = JSON.parse(savedDraft);
        const savedResume = normalizeResumeData(parsedDraft);
        if (savedResume) {
          setResume(savedResume);
        } else {
          skipNextSave.current = true;
          setStorageMessage(
            "The saved draft has an unsupported format. Edit any field to replace it."
          );
        }
      }
    } catch (error) {
      skipNextSave.current = true;
      const message =
        error instanceof Error ? error.message : "Unknown storage error";
      setStorageMessage(`Could not read the saved draft: ${message}`);
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
      setStorageMessage("Draft saved in this browser.");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown storage error";
      setStorageMessage(`Could not save the draft: ${message}`);
    }
  }, [isReady, resume]);

  const updateField = (
    field: Exclude<keyof ResumeData, "experience" | "education" | "projects">,
    value: string
  ) => {
    setResume((current) => ({ ...current, [field]: value }));
  };

  const updateExperience = (
    id: string,
    field: Exclude<keyof ExperienceEntry, "id">,
    value: string
  ) => {
    setResume((current) => ({
      ...current,
      experience: current.experience.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      ),
    }));
  };

  const updateEducation = (
    id: string,
    field: Exclude<keyof EducationEntry, "id">,
    value: string
  ) => {
    setResume((current) => ({
      ...current,
      education: current.education.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      ),
    }));
  };

  const updateProject = (
    id: string,
    field: Exclude<keyof ProjectEntry, "id">,
    value: string
  ) => {
    setResume((current) => ({
      ...current,
      projects: current.projects.map((project) =>
        project.id === id ? { ...project, [field]: value } : project
      ),
    }));
  };

  const addExperience = () => {
    setResume((current) => ({
      ...current,
      experience: [
        ...current.experience,
        {
          id: createId(),
          title: "",
          company: "",
          location: "",
          dates: "",
          details: "",
        },
      ],
    }));
  };

  const addEducation = () => {
    setResume((current) => ({
      ...current,
      education: [
        ...current.education,
        {
          id: createId(),
          school: "",
          degree: "",
          location: "",
          dates: "",
          details: "",
        },
      ],
    }));
  };

  const addProject = () => {
    setResume((current) => ({
      ...current,
      projects: [
        ...current.projects,
        {
          id: createId(),
          name: "",
          technologies: "",
          dates: "",
          details: "",
        },
      ],
    }));
  };

  const removeExperience = (id: string) => {
    setResume((current) => ({
      ...current,
      experience: current.experience.filter((entry) => entry.id !== id),
    }));
  };

  const removeEducation = (id: string) => {
    setResume((current) => ({
      ...current,
      education: current.education.filter((entry) => entry.id !== id),
    }));
  };

  const removeProject = (id: string) => {
    setResume((current) => ({
      ...current,
      projects: current.projects.filter((project) => project.id !== id),
    }));
  };

  const startOver = () => {
    if (!window.confirm("Clear this resume draft from this browser?")) {
      return;
    }

    setResume(EMPTY_RESUME);
    try {
      localStorage.removeItem(STORAGE_KEY);
      setStorageMessage("Draft cleared from this browser.");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown storage error";
      setStorageMessage(`Could not clear the saved draft: ${message}`);
    }
  };

  const importResume = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    setIsImporting(true);
    setImportMessage("");
    try {
      if (!file.name.toLowerCase().endsWith(".pdf")) {
        throw new Error("Choose a PDF resume file.");
      }
      if (file.size > 10 * 1024 * 1024) {
        throw new Error("The PDF must be 10 MB or smaller.");
      }

      const importedResume = parseImportedResume(await extractPdfText(file));
      const hasExistingContent =
        resume.name ||
        resume.summary ||
        resume.experience.some((entry) => entry.title || entry.company || entry.details) ||
        resume.education.some((entry) => entry.degree || entry.school) ||
        resume.projects.some((project) => project.name || project.details);
      if (
        hasExistingContent &&
        !window.confirm("Replace the current resume draft with the imported resume?")
      ) {
        setImportMessage("Import canceled; your current draft was kept.");
        return;
      }

      setResume(importedResume);
      setImportMessage(
        "Resume imported locally. Review the fields and preview; extraction can need corrections."
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown PDF import error";
      setImportMessage(`Could not import this resume: ${message}`);
    } finally {
      setIsImporting(false);
      input.value = "";
    }
  };

  const contactDetails = [
    resume.email,
    resume.phone,
    resume.location,
    resume.links,
  ].filter(Boolean);
  const skills = resume.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
  const courses = linesFrom(resume.courses);
  const projects = resume.projects.filter((project) =>
    [project.name, project.technologies, project.dates, project.details].some(
      (value) => value.trim()
    )
  );

  return (
    <>
      <Head>
        <title>ATS-Friendly Resume Maker | Sangeeta Patel</title>
        <meta
          name="description"
          content="Create, edit, preview, and print an ATS-friendly resume."
        />
      </Head>
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0.45in;
          }

          body.resume-maker-print {
            overflow: visible !important;
            background: #fff !important;
            color: #111 !important;
          }

          body.resume-maker-print .header,
          body.resume-maker-print .side-header,
          body.resume-maker-print .bottom-header,
          body.resume-maker-print .navside,
          body.resume-maker-print .navsidecollapse {
            display: none !important;
          }

          body.resume-maker-print .scrollbar {
            height: auto !important;
            overflow: visible !important;
          }

          body.resume-maker-print main.mainside,
          body.resume-maker-print main.mainsidecollapse {
            position: static !important;
            display: block !important;
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            overflow: visible !important;
          }
        }
      `}</style>
      <div className={styles.page}>
        <div className={styles.toolbar}>
          <div>
            <h1 className={styles.pageTitle}>ATS-Friendly Resume Maker</h1>
            <p className={styles.pageDescription}>
              Build a straightforward, single-column resume. Your draft stays
              in this browser.
            </p>
            <p className={styles.storageMessage} role="status" aria-live="polite">
              {storageMessage}
            </p>
            {importMessage && (
              <p className={styles.importMessage} role="status" aria-live="polite">
                {importMessage}
              </p>
            )}
          </div>
          <div className={styles.actions}>
            <button className={styles.secondaryButton} onClick={startOver}>
              Start over
            </button>
            <input
              ref={fileInputRef}
              className={styles.fileInput}
              type="file"
              accept=".pdf,application/pdf"
              onChange={importResume}
              aria-label="Choose an existing PDF resume"
            />
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => fileInputRef.current?.click()}
              disabled={isImporting || !isReady}
            >
              {isImporting ? "Importing..." : "Import PDF"}
            </button>
            <button
              className={styles.primaryButton}
              onClick={() => window.print()}
              disabled={!isReady}
            >
              Print / Save as PDF
            </button>
          </div>
        </div>

        <div className={styles.workspace}>
          <section className={styles.editorPanel} aria-labelledby="editor-title">
            <h2 id="editor-title">Resume details</h2>
            <p className={styles.helpText}>
              Use clear, factual descriptions. Import a text-based PDF to prefill
              your resume; files are processed in this browser. Scanned PDFs
              aren&apos;t supported yet.
            </p>

            <fieldset className={styles.fieldset}>
              <legend>Contact</legend>
              <label>
                Full name
                <input
                  autoComplete="name"
                  value={resume.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                />
              </label>
              <label>
                Professional headline
                <input
                  value={resume.headline}
                  onChange={(event) =>
                    updateField("headline", event.target.value)
                  }
                  placeholder="e.g. Product Manager"
                />
              </label>
              <div className={styles.twoColumns}>
                <label>
                  Email
                  <input
                    type="email"
                    autoComplete="email"
                    value={resume.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    placeholder="name@example.com"
                  />
                </label>
                <label>
                  Phone
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={resume.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    placeholder="Phone number"
                  />
                </label>
              </div>
              <div className={styles.twoColumns}>
                <label>
                  Location
                  <input
                    autoComplete="address-level2"
                    value={resume.location}
                    onChange={(event) =>
                      updateField("location", event.target.value)
                    }
                    placeholder="City, Country"
                  />
                </label>
                <label>
                  Professional links
                  <input
                    value={resume.links}
                    onChange={(event) =>
                      updateField("links", event.target.value)
                    }
                    placeholder="LinkedIn or portfolio URL"
                  />
                </label>
              </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend>Professional summary</legend>
              <label>
                Summary
                <textarea
                  rows={4}
                  value={resume.summary}
                  onChange={(event) =>
                    updateField("summary", event.target.value)
                  }
                  placeholder="A concise overview of your experience and strengths."
                />
              </label>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend>Experience</legend>
              {resume.experience.map((entry, index) => (
                <div className={styles.entry} key={entry.id}>
                  <div className={styles.entryHeader}>
                    <h3>Role {index + 1}</h3>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeExperience(entry.id)}
                      aria-label={`Remove role ${index + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                  <label>
                    Job title
                    <input
                      value={entry.title}
                      onChange={(event) =>
                        updateExperience(entry.id, "title", event.target.value)
                      }
                      placeholder="Job title"
                    />
                  </label>
                  <div className={styles.twoColumns}>
                    <label>
                      Company
                      <input
                        value={entry.company}
                        onChange={(event) =>
                          updateExperience(
                            entry.id,
                            "company",
                            event.target.value
                          )
                        }
                        placeholder="Company name"
                      />
                    </label>
                    <label>
                      Location
                      <input
                        value={entry.location}
                        onChange={(event) =>
                          updateExperience(
                            entry.id,
                            "location",
                            event.target.value
                          )
                        }
                        placeholder="City or Remote"
                      />
                    </label>
                  </div>
                  <label>
                    Dates
                    <input
                      value={entry.dates}
                      onChange={(event) =>
                        updateExperience(entry.id, "dates", event.target.value)
                      }
                      placeholder="Jan 2022 - Present"
                    />
                  </label>
                  <label>
                    Achievements (one per line)
                    <textarea
                      rows={4}
                      value={entry.details}
                      onChange={(event) =>
                        updateExperience(
                          entry.id,
                          "details",
                          event.target.value
                        )
                      }
                      placeholder="Start with an action verb and include measurable impact where possible."
                    />
                  </label>
                </div>
              ))}
              <button
                type="button"
                className={styles.addButton}
                onClick={addExperience}
              >
                + Add experience
              </button>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend>Education</legend>
              {resume.education.map((entry, index) => (
                <div className={styles.entry} key={entry.id}>
                  <div className={styles.entryHeader}>
                    <h3>Education {index + 1}</h3>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeEducation(entry.id)}
                      aria-label={`Remove education ${index + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                  <label>
                    Degree or qualification
                    <input
                      value={entry.degree}
                      onChange={(event) =>
                        updateEducation(entry.id, "degree", event.target.value)
                      }
                      placeholder="Degree or qualification"
                    />
                  </label>
                  <div className={styles.twoColumns}>
                    <label>
                      School
                      <input
                        value={entry.school}
                        onChange={(event) =>
                          updateEducation(entry.id, "school", event.target.value)
                        }
                        placeholder="School or institution"
                      />
                    </label>
                    <label>
                      Location
                      <input
                        value={entry.location}
                        onChange={(event) =>
                          updateEducation(
                            entry.id,
                            "location",
                            event.target.value
                          )
                        }
                        placeholder="City or Remote"
                      />
                    </label>
                  </div>
                  <label>
                    Dates
                    <input
                      value={entry.dates}
                      onChange={(event) =>
                        updateEducation(entry.id, "dates", event.target.value)
                      }
                      placeholder="2020 - 2024"
                    />
                  </label>
                  <label>
                    Relevant details
                    <textarea
                      rows={2}
                      value={entry.details}
                      onChange={(event) =>
                        updateEducation(
                          entry.id,
                          "details",
                          event.target.value
                        )
                      }
                      placeholder="Optional honors or relevant coursework"
                    />
                  </label>
                </div>
              ))}
              <button
                type="button"
                className={styles.addButton}
                onClick={addEducation}
              >
                + Add education
              </button>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend>Additional sections</legend>
              <label>
                Skills (separate with commas)
                <textarea
                  rows={3}
                  value={resume.skills}
                  onChange={(event) =>
                    updateField("skills", event.target.value)
                  }
                  placeholder="Product strategy, roadmap planning, analytics"
                />
              </label>
              <label>
                Courses and certifications (one per line)
                <textarea
                  rows={3}
                  value={resume.courses}
                  onChange={(event) =>
                    updateField("courses", event.target.value)
                  }
                  placeholder="Course or certification - Issuer, Year"
                />
              </label>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend>Projects</legend>
              <p className={styles.helpText}>
                Add a clear project title, the technologies used, and concise
                highlights.
              </p>
              {resume.projects.map((project, index) => (
                <div className={styles.entry} key={project.id}>
                  <div className={styles.entryHeader}>
                    <h3>Project {index + 1}</h3>
                    <button
                      type="button"
                      className={styles.removeButton}
                      onClick={() => removeProject(project.id)}
                      aria-label={`Remove project ${index + 1}`}
                    >
                      Remove
                    </button>
                  </div>
                  <label>
                    Project name
                    <input
                      value={project.name}
                      onChange={(event) =>
                        updateProject(project.id, "name", event.target.value)
                      }
                      placeholder="e.g. KISAN"
                    />
                  </label>
                  <div className={styles.twoColumns}>
                    <label>
                      Technologies
                      <input
                        value={project.technologies}
                        onChange={(event) =>
                          updateProject(
                            project.id,
                            "technologies",
                            event.target.value
                          )
                        }
                        placeholder="e.g. MERN stack"
                      />
                    </label>
                    <label>
                      Year
                      <input
                        value={project.dates}
                        onChange={(event) =>
                          updateProject(project.id, "dates", event.target.value)
                        }
                        placeholder="2023"
                      />
                    </label>
                  </div>
                  <label>
                    Highlights (one per line)
                    <textarea
                      rows={3}
                      value={project.details}
                      onChange={(event) =>
                        updateProject(project.id, "details", event.target.value)
                      }
                      placeholder="Describe what you built and its outcome."
                    />
                  </label>
                </div>
              ))}
              <button
                type="button"
                className={styles.addButton}
                onClick={addProject}
              >
                + Add project
              </button>
            </fieldset>
          </section>

          <section className={styles.previewPanel} aria-labelledby="preview-title">
            <div className={styles.previewHeading}>
              <div>
                <h2 id="preview-title">Live preview</h2>
                <p className={styles.helpText}>
                  Use Print / Save as PDF to export this clean layout.
                </p>
              </div>
            </div>
            <article className={styles.resumePaper}>
              <header className={styles.resumeHeader}>
                <h1>{resume.name.trim() || "Your Name"}</h1>
                {resume.headline && <p>{resume.headline}</p>}
                {contactDetails.length > 0 && (
                  <p className={styles.contactLine}>
                    {contactDetails.join(" | ")}
                  </p>
                )}
              </header>

              {resume.summary.trim() && (
                <section className={styles.resumeSection}>
                  <h2>Professional Summary</h2>
                  <p>{resume.summary}</p>
                </section>
              )}

              {resume.experience.some((entry) =>
                [entry.title, entry.company, entry.details].some((value) =>
                  value.trim()
                )
              ) && (
                <section className={styles.resumeSection}>
                  <h2>Professional Experience</h2>
                  {resume.experience.map((entry) => {
                    const achievements = linesFrom(entry.details);
                    if (
                      ![
                        entry.title,
                        entry.company,
                        entry.location,
                        entry.dates,
                        entry.details,
                      ].some((value) => value.trim())
                    ) {
                      return null;
                    }
                    return (
                      <div className={styles.resumeEntry} key={entry.id}>
                        <div className={styles.resumeEntryHeading}>
                          <strong>
                            {[entry.title, entry.company]
                              .filter(Boolean)
                              .join(" - ")}
                          </strong>
                          <span>
                            {[entry.location, entry.dates]
                              .filter(Boolean)
                              .join(" | ")}
                          </span>
                        </div>
                        {achievements.length > 0 && (
                          <ul>
                            {achievements.map((achievement, index) => (
                              <li key={`${entry.id}-achievement-${index}`}>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </section>
              )}

              {resume.education.some((entry) =>
                [entry.degree, entry.school, entry.details].some((value) =>
                  value.trim()
                )
              ) && (
                <section className={styles.resumeSection}>
                  <h2>Education</h2>
                  {resume.education.map((entry) => {
                    if (
                      ![
                        entry.degree,
                        entry.school,
                        entry.location,
                        entry.dates,
                        entry.details,
                      ].some((value) => value.trim())
                    ) {
                      return null;
                    }
                    return (
                      <div className={styles.resumeEntry} key={entry.id}>
                        <div className={styles.resumeEntryHeading}>
                          <strong>
                            {[entry.degree, entry.school]
                              .filter(Boolean)
                              .join(" - ")}
                          </strong>
                          <span>
                            {[entry.location, entry.dates]
                              .filter(Boolean)
                              .join(" | ")}
                          </span>
                        </div>
                        {entry.details.trim() && <p>{entry.details}</p>}
                      </div>
                    );
                  })}
                </section>
              )}

              {skills.length > 0 && (
                <section className={styles.resumeSection}>
                  <h2>Skills</h2>
                  <p>{skills.join(", ")}</p>
                </section>
              )}

              {courses.length > 0 && (
                <section className={styles.resumeSection}>
                  <h2>Courses and Certifications</h2>
                  <ul>
                    {courses.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </section>
              )}

              {projects.length > 0 && (
                <section className={styles.resumeSection}>
                  <h2>Projects</h2>
                  {projects.map((project) => {
                    const highlights = linesFrom(project.details);
                    return (
                      <div className={styles.resumeEntry} key={project.id}>
                        <div className={styles.resumeEntryHeading}>
                          <strong>{project.name}</strong>
                          <span>
                            {[project.technologies, project.dates]
                              .filter(Boolean)
                              .join(" | ")}
                          </span>
                        </div>
                        {highlights.length > 0 && (
                          <ul>
                            {highlights.map((highlight, index) => (
                              <li key={`${project.id}-highlight-${index}`}>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </section>
              )}
            </article>
          </section>
        </div>
      </div>
    </>
  );
};

export default ResumeMaker;
