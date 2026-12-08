import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  RESUME_FILE_NAME,
  RESUME_HREF,
} from "../components/portfolio/ResumeDownloadButton";

test("resume filename and href match the attached resume file name", () => {
  assert.equal(RESUME_FILE_NAME, "Prathamesh_Kunjeer__Resume.pdf");
  assert.equal(RESUME_HREF, "/Prathamesh_Kunjeer__Resume.pdf");
});

test("public resume PDF files are identical to the attached resume PDF", () => {
  const attachedPath = path.resolve(
    process.cwd(),
    "public/assets/aistudio/Prathamesh_Kunjeer__Resume_51cc3b9d.pdf",
  );
  const namedResumePath = path.resolve(
    process.cwd(),
    `public/${RESUME_FILE_NAME}`,
  );
  const legacyResumePath = path.resolve(process.cwd(), "public/resume.pdf");

  const attachedBuf = fs.readFileSync(attachedPath);
  const namedBuf = fs.readFileSync(namedResumePath);
  const legacyBuf = fs.readFileSync(legacyResumePath);

  assert.equal(namedBuf.equals(attachedBuf), true);
  assert.equal(legacyBuf.equals(attachedBuf), true);
  assert.ok(namedBuf.length > 100000);
});
