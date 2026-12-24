// Build the portfolio resume from the documented career and education details.
const fs = require('node:fs');
const path = require('node:path');
const ops = [];
const ink = '0.13 0.17 0.23';
const muted = '0.32 0.38 0.45';
const accent = '0.08 0.38 0.43';
function text(x, y, size, value, font = 'F1', color = ink) {
  const escaped = value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  ops.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${escaped}) Tj ET`);
}
function rule(y) { ops.push(`${accent} RG 0.7 w 48 ${y} m 564 ${y} l S`); }
function heading(y, label) { text(48, y, 11, label, 'F2', accent); rule(y - 7); }
function lines(y, values, size = 10.5, gap = 15) {
  values.forEach((v, i) => text(48, y - i * gap, size, v, 'F1', muted));
}
text(48, 742, 29, 'Min Thant Ko', 'F2');
text(48, 716, 15, 'Full Stack Laravel Developer', 'F2', accent);
text(48, 694, 10, 'Yangon, Myanmar  |  +95 9401841741  |  mr.minthantko@gmail.com', 'F1', muted);
text(48, 679, 10, 'github.com/MinThantKo365  |  minthantko.site', 'F1', muted);
heading(645, 'PROFILE');
lines(620, [
  'Full Stack Laravel Developer focused on backend development, database management',
  'and REST APIs. Experienced with PHP, Laravel, MySQL and Vue.js in business',
  'applications. Currently expanding skills in AWS Cloud Computing and Linux.'
]);
heading(555, 'EXPERIENCE');
text(48, 531, 13, 'Full Stack Developer', 'F2');
text(48, 514, 10.5, 'Global Technology Company  |  Jul 2025 - Present  |  Yangon', 'F1', accent);
lines(493, [
  'Developed an Employee Management System and a Job Vacancies Portal with',
  'an admin dashboard and vacancy management.',
  'Contributed to KPI projects through database design, project architecture',
  'and development of core system features.'
]);
text(48, 416, 13, 'AI Developer Intern', 'F2');
text(48, 399, 10.5, 'My Day Thu Kywal  |  Apr 2025 - Jul 2025', 'F1', accent);
lines(378, [
  'Contributed to image classification model training, data preprocessing,',
  'dataset filtering, API development and model integration using Python,',
  'PyTorch and TensorFlow.'
]);
heading(315, 'TECHNICAL SKILLS');
lines(290, [
  'Backend: PHP, Laravel, REST APIs, MySQL, database design',
  'Frontend: Vue.js, JavaScript, HTML, CSS, Bootstrap',
  'Tools: Git, GitHub, Postman, Axure RP',
  'Learning: AWS Cloud Computing, Linux | C# and Cisco Packet Tracer: basic'
]);
heading(207, 'EDUCATION');
text(48, 182, 11, 'B.Sc. (Hons) Computing - University of Greenwich', 'F2');
text(48, 166, 10, '2024 - 2025', 'F1', muted);
text(48, 143, 11, 'NCC Level 5 Diploma in Computing - M.S.T College', 'F2');
text(48, 127, 10, '2023 - 2024', 'F1', muted);
text(48, 104, 11, 'NCC Level 4 Diploma in Computing - Twinkle College', 'F2');
text(48, 88, 10, '2022 - 2023', 'F1', muted);
const stream = ops.join('\n');
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`
];
let pdf = '%PDF-1.4\n';
const offsets = [0];
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
offsets.slice(1).forEach(n => { pdf += String(n).padStart(10, '0') + ' 00000 n \n'; });
pdf += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
const out = path.join(__dirname, '..', 'output', 'pdf');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'MinThantKo_Resume.pdf'), pdf);
