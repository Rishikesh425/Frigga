const PptxGenJS = require("pptxgenjs");

let pres = new PptxGenJS();
pres.layout = "LAYOUT_16x9";

// Define some colors and styles
const colors = {
  primary: "2B3240", // Dark navy/grey from the original PPT
  secondary: "34A853", // Green
  white: "FFFFFF",
  text: "333333"
};

// Master Slide for consistent styling
pres.defineSlideMaster({
  title: "MASTER_SLIDE",
  background: { color: colors.white },
  objects: [
    { rect: { x: 0, y: 0, w: "10%", h: "100%", fill: { color: colors.primary } } },
    { rect: { x: 0, y: "90%", w: "100%", h: "10%", fill: { color: colors.primary } } },
    { rect: { x: "90%", y: "90%", w: "10%", h: "10%", fill: { color: colors.secondary } } }
  ],
  slideNumber: { x: 0.3, y: "95%", color: "FFFFFF", fontSize: 10 }
});


// Slide 1: Title
let slide1 = pres.addSlide();
slide1.background = { color: colors.white };

// Left dark half
slide1.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: "50%", h: "100%", fill: { color: "363D4A" } });

// Left side logo (squares)
const sqL = 0.25;
const xL = 2.125;
const yL = 1.0;
slide1.addShape(pres.ShapeType.rect, { x: xL + sqL*2, y: yL, w: sqL, h: sqL, fill: { color: "FFFFFF" }, line: {color: "363D4A", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xL + sqL, y: yL + sqL, w: sqL, h: sqL, fill: { color: "9AA0A6" }, line: {color: "363D4A", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xL + sqL*2, y: yL + sqL, w: sqL, h: sqL, fill: { color: "5F6368" }, line: {color: "363D4A", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xL, y: yL + sqL*2, w: sqL, h: sqL, fill: { color: "9AA0A6" }, line: {color: "363D4A", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xL + sqL, y: yL + sqL*2, w: sqL, h: sqL, fill: { color: "FFFFFF" }, line: {color: "363D4A", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xL + sqL*2, y: yL + sqL*2, w: sqL, h: sqL, fill: { color: "D2D2D2" }, line: {color: "363D4A", width: 1} });

// Left text
slide1.addText("Interview Manager", { x: 0, y: 2.2, w: "50%", h: 1, fontSize: 40, color: "FFFFFF", bold: true, align: "center", fontFace: "Arial" });
slide1.addText("Recruitment Tracking & Automation System", { x: 0, y: 3.0, w: "50%", h: 0.5, fontSize: 16, color: "E0E0E0", align: "center", fontFace: "Arial" });
slide1.addText("Prepared by: Rishikesh", { x: 0, y: 3.6, w: "50%", h: 0.5, fontSize: 12, color: "A0A0A0", align: "center", fontFace: "Arial" });

// Right side logo (Foundation Finance)
const sqG = 0.25;
const xG = 5.5;
const yG = 2.1;
slide1.addShape(pres.ShapeType.rect, { x: xG + sqG*2, y: yG, w: sqG, h: sqG, fill: { color: "1E8E3E" }, line: {color: "FFFFFF", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xG + sqG, y: yG + sqG, w: sqG, h: sqG, fill: { color: "34A853" }, line: {color: "FFFFFF", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xG + sqG*2, y: yG + sqG, w: sqG, h: sqG, fill: { color: "81C995" }, line: {color: "FFFFFF", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xG, y: yG + sqG*2, w: sqG, h: sqG, fill: { color: "A8DAB5" }, line: {color: "FFFFFF", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xG + sqG, y: yG + sqG*2, w: sqG, h: sqG, fill: { color: "34A853" }, line: {color: "FFFFFF", width: 1} });
slide1.addShape(pres.ShapeType.rect, { x: xG + sqG*2, y: yG + sqG*2, w: sqG, h: sqG, fill: { color: "9AA0A6" }, line: {color: "FFFFFF", width: 1} });

slide1.addText("FOUNDATION®", { x: xG + 0.9, y: 2.15, w: 3.5, h: 0.4, fontSize: 32, color: "000000", bold: true, fontFace: "Georgia" });
slide1.addText("FINANCE COMPANY", { x: xG + 0.9, y: 2.6, w: 3.5, h: 0.3, fontSize: 18, color: "000000", fontFace: "Georgia" });

// Bottom right triangles
slide1.addShape(pres.ShapeType.rtTriangle, { x: 5, y: 4.5, w: 5, h: 1.125, fill: { color: "183182" }, flipH: true });
slide1.addShape(pres.ShapeType.rtTriangle, { x: 7.5, y: 4.5, w: 2.5, h: 1.125, fill: { color: "34A853" }, flipH: true });


// Slide 2: The Challenge
let slide2 = pres.addSlide({ masterName: "MASTER_SLIDE" });
slide2.addText("The Challenge: Tracking via Excel", { x: 1.5, y: 0.5, w: 8, h: 1, fontSize: 32, bold: true, color: colors.primary });
slide2.addText([
  { text: "Data Fragmentation: ", options: { bold: true } },
  { text: "Candidate details, interviewer schedules, and round feedback scattered across multiple sheets.\n\n" },
  { text: "Lack of Real-Time Sync: ", options: { bold: true } },
  { text: "No concurrency; simultaneous updates lead to data overwrites and version control issues.\n\n" },
  { text: "Manual Scheduling & Follow-ups: ", options: { bold: true } },
  { text: "Prone to human errors, missed slots, and delays in coordinator-interviewer-candidate loops.\n\n" },
  { text: "No Centralized History: ", options: { bold: true } },
  { text: "Difficult to retrieve historical applicant data, interview history, or status details at a glance." }
], { x: 1.5, y: 1.5, w: 8, h: 3.5, fontSize: 16, color: colors.text, bullet: true, bulletMargin: 20 });

// Slide 3: The Solution
let slide3 = pres.addSlide({ masterName: "MASTER_SLIDE" });
slide3.addText("The Solution: Interview Manager", { x: 1.5, y: 0.5, w: 8, h: 1, fontSize: 32, bold: true, color: colors.primary });
slide3.addText([
  { text: "MERN Stack Power: ", options: { bold: true } },
  { text: "A robust web application designed specifically to streamline and automate recruitment pipelines.\n\n" },
  { text: "Unified Dashboard: ", options: { bold: true } },
  { text: "Real-time visualization of interview statuses, applicant stages, and metrics.\n\n" },
  { text: "Automated Workflows: ", options: { bold: true } },
  { text: "Assign interviewers, define interview types, and track interview progress seamlessly.\n\n" },
  { text: "Reliable Data Store: ", options: { bold: true } },
  { text: "Centralized MongoDB database replaces disconnected Excel sheets, ensuring data consistency." }
], { x: 1.5, y: 1.5, w: 8, h: 3.5, fontSize: 16, color: colors.text, bullet: true, bulletMargin: 20 });

// Add the generated image to Slide 3 or an intermediate slide
let slide3_image = pres.addSlide({ masterName: "MASTER_SLIDE" });
slide3_image.addText("Interview Manager Dashboard Overview", { x: 1.5, y: 0.5, w: 8, h: 1, fontSize: 32, bold: true, color: colors.primary });
slide3_image.addImage({ path: "C:\\Users\\rireddy\\.gemini\\antigravity-ide\\brain\\c0563e48-ab0a-4212-ad38-2d4e88d6fcd4\\interview_dashboard_1784736767525.png", x: 1.5, y: 1.5, w: 8, h: 3.5 });


// Slide 4: System Features & Scope
let slide4 = pres.addSlide({ masterName: "MASTER_SLIDE" });
slide4.addText("System Features & Scope", { x: 1.5, y: 0.5, w: 8, h: 1, fontSize: 32, bold: true, color: colors.primary });
slide4.addText([
  { text: "Applicant Management: ", options: { bold: true } },
  { text: "Comprehensive CRUD operations for candidate details, application sources, roles, and experience.\n\n" },
  { text: "Interviewer Registry: ", options: { bold: true } },
  { text: "Central directory of interviewers, roles, and contacts for easy panel selection.\n\n" },
  { text: "Interview Round Tracker: ", options: { bold: true } },
  { text: "Configurable multi-stage workflows (e.g., Screening, Technical, HR) with real-time status updates.\n\n" },
  { text: "Applicant Progress Tracking: ", options: { bold: true } },
  { text: "Clear timeline of completed, active, and pending interview rounds." }
], { x: 1.5, y: 1.5, w: 8, h: 3.5, fontSize: 16, color: colors.text, bullet: true, bulletMargin: 20 });

// SKIPPING SLIDES 5, 6, 7 as requested

// Slide 8 (now 5): System Performance & Security (Time related claim removed)
let slide5 = pres.addSlide({ masterName: "MASTER_SLIDE" });
slide5.addText("System Performance & Security", { x: 1.5, y: 0.5, w: 8, h: 1, fontSize: 32, bold: true, color: colors.primary });
slide5.addText([
  { text: "High Performance: ", options: { bold: true } },
  { text: "Optimized Express.js routes and MongoDB queries.\n\n" }, // Removed targeting response times < 2.0s
  { text: "Data Consistency: ", options: { bold: true } },
  { text: "Strict validation rules for MongoDB documents, email formats, and input types.\n\n" },
  { text: "Scalability: ", options: { bold: true } },
  { text: "Designed to scale effortlessly to support thousands of active applicants and interviewers.\n\n" },
  { text: "User-Centric Design: ", options: { bold: true } },
  { text: "Modern UI/UX replacing complex spreadsheets with intuitive forms and table views." }
], { x: 1.5, y: 1.5, w: 8, h: 3.5, fontSize: 16, color: colors.text, bullet: true, bulletMargin: 20 });

// Slide 9 (now 6): Conclusion & Future Scope
let slide6 = pres.addSlide({ masterName: "MASTER_SLIDE" });
slide6.addText("Conclusion & Future Scope", { x: 1.5, y: 0.5, w: 8, h: 1, fontSize: 32, bold: true, color: colors.primary });
slide6.addText([
  { text: "Centralized Operations: ", options: { bold: true } },
  { text: "The system successfully migrates team recruitment out of Excel into a reliable MERN application.\n\n" },
  { text: "Future Roadmap:\n", options: { bold: true } },
  { text: "- Integrate Automated Email Notifications (schedules & reminders).\n" },
  { text: "- Add OAuth2.0 Authentication & Role-Based Access Control (Admin/Recruiter/Interviewer).\n" },
  { text: "- Integrate Google Calendar API for automatic slot booking.\n" },
  { text: "- Build interactive charts/analytics on the Dashboard." }
], { x: 1.5, y: 1.5, w: 8, h: 3.5, fontSize: 16, color: colors.text });

// Slide 10 (now 7): Thank You!
let slide7 = pres.addSlide();
slide7.background = { color: colors.primary };
slide7.addText("Thank You!", { x: 0.5, y: 2.5, w: "90%", h: 1, fontSize: 54, color: "FFFFFF", bold: true, align: "center" });

pres.writeFile({ fileName: "Interview_Manager_Presentation.pptx" }).then(() => {
    console.log("Presentation created successfully!");
});
