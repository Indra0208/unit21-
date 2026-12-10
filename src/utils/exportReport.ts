import {
  AI_FOUNDATIONS,
  ARCHITECTURE_OPTIONS,
  BENEFIT_RISK_PAIRS,
  CRITERIA_MAPPINGS,
  IMPLEMENTATION_FACTORS,
  INDUSTRY_SECTORS,
  LEARNING_PARADIGMS,
  REFERENCES,
  REPORT_BRIEF,
  ROADMAP_PHASES,
  SUB_DISCIPLINES
} from '../data/reportData';

export interface ExportMetadata {
  studentName: string;
  assessorName: string;
  submissionDate: string;
  companyName: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildPlainTextReport(meta: ExportMetadata): string {
  const lines: string[] = [];
  lines.push('====================================================================');
  lines.push(REPORT_BRIEF.qualification.toUpperCase());
  lines.push(REPORT_BRIEF.unit);
  lines.push(REPORT_BRIEF.learningAim);
  lines.push(REPORT_BRIEF.assignmentTitle);
  lines.push('====================================================================');
  lines.push(`Prepared For: ${REPORT_BRIEF.recipient} (${meta.companyName || 'Independent Bespoke Software Ltd'})`);
  lines.push(`Prepared By:  ${meta.studentName || 'Student Author'} — ${REPORT_BRIEF.authorRole}`);
  if (meta.assessorName) lines.push(`Assessor:     ${meta.assessorName}`);
  lines.push(`Date:         ${meta.submissionDate}`);
  lines.push('');

  lines.push('EXECUTIVE SUMMARY');
  lines.push('--------------------------------------------------------------------');
  REPORT_BRIEF.executiveSummary.forEach((p) => {
    lines.push(p);
    lines.push('');
  });

  lines.push('1. FUNDAMENTAL CONCEPTS OF AI & SUB-DISCIPLINES (A.P1)');
  lines.push('--------------------------------------------------------------------');
  lines.push('1.1 Narrow AI (ANI) vs. Artificial General Intelligence (AGI)');
  AI_FOUNDATIONS.narrowVsStrong.forEach((item) => {
    lines.push(`* ${item.classification}`);
    lines.push(`  Scope: ${item.scope}`);
    lines.push(`  Current Reality: ${item.currentReality}`);
    lines.push(`  Details: ${item.characteristics}`);
    lines.push(`  Commercial Relevance: ${item.commercialRelevance}`);
    lines.push('');
  });
  lines.push('1.2 Symbolic AI vs. Statistical Machine Learning');
  lines.push(AI_FOUNDATIONS.symbolicVsStatistical);
  lines.push('');
  lines.push('1.3 Core Machine Learning Paradigms');
  LEARNING_PARADIGMS.forEach((p) => {
    lines.push(`* ${p.name} — Data Requirement: ${p.dataRequirement}`);
    lines.push(`  Mechanism: ${p.mechanism}`);
    lines.push(`  Algorithms: ${p.typicalAlgorithms}`);
    lines.push(`  Use Cases: ${p.businessUseCases.join('; ')}`);
    lines.push(`  Key Limitation: ${p.keyLimitation}`);
    lines.push('');
  });

  lines.push('1.4 Sub-Disciplines of AI & Industry Needs Solved');
  SUB_DISCIPLINES.forEach((s) => {
    lines.push(`${s.index}. ${s.name} [${s.category}]`);
    lines.push(`   Definition: ${s.definition}`);
    lines.push(`   Mechanism: ${s.mechanism}`);
    lines.push(`   Industry Need Solved: ${s.industryNeedSolved}`);
    lines.push(`   Case Study (${s.realWorldExample.organisation}): ${s.realWorldExample.application} -> ${s.realWorldExample.outcome}`);
    lines.push(`   Advisory Fit: ${s.suitabilityForBespokeFirm}`);
    lines.push('');
  });

  lines.push('2. AI APPLICATIONS ACROSS FOUR INDUSTRY SECTORS (A.P1, A.P2, A.D1)');
  lines.push('--------------------------------------------------------------------');
  INDUSTRY_SECTORS.forEach((sec) => {
    lines.push(`2.${sec.index} ${sec.name}`);
    lines.push(`Primary Need: ${sec.primaryNeed}`);
    lines.push(sec.overview);
    lines.push(`AI Types Deployed: ${sec.aiTypesDeployed.join('; ')}`);
    lines.push('Real-World Examples:');
    sec.caseStudies.forEach((cs) => {
      lines.push(`  - ${cs.organisation} (${cs.systemName}, ${cs.aiType}): ${cs.problemSolved} Impact: ${cs.verifiedImpact}`);
    });
    lines.push('Benefits:');
    sec.benefits.forEach((b) => lines.push(`  + ${b.title}: ${b.detail}`));
    lines.push('Risks & Drawbacks:');
    sec.risksAndDrawbacks.forEach((r) => lines.push(`  - ${r.title}: ${r.detail}`));
    lines.push(`Evaluative Verdict: ${sec.evaluativeVerdict}`);
    lines.push('');
  });

  lines.push('3. COMPARATIVE ANALYSIS: BENEFITS, RISKS & SECTOR IMPACT (A.P2, A.M1, A.D1)');
  lines.push('--------------------------------------------------------------------');
  BENEFIT_RISK_PAIRS.forEach((pair) => {
    lines.push(`* ${pair.dimension} (Key Sectors: ${pair.sectorsMostAffected})`);
    lines.push(`  Benefit — ${pair.benefitTitle}: ${pair.benefitAnalysis}`);
    lines.push(`  Risk — ${pair.riskTitle}: ${pair.riskAnalysis}`);
    lines.push(`  Mitigation: ${pair.mitigationStrategy}`);
    lines.push('');
  });

  lines.push('4. FACTORS FOR IMPLEMENTING AI & STRATEGIC ROADMAP (A.M1, A.D1)');
  lines.push('--------------------------------------------------------------------');
  IMPLEMENTATION_FACTORS.forEach((f) => {
    lines.push(`${f.index}. ${f.title}`);
    lines.push(`   Summary: ${f.summary}`);
    lines.push(`   Technical Detail: ${f.technicalDetail}`);
    lines.push(`   Commercial Implication: ${f.commercialImplication}`);
    lines.push('');
  });

  lines.push('4.7 Architecture Economics: Build vs. Fine-Tune vs. API');
  ARCHITECTURE_OPTIONS.forEach((opt) => {
    lines.push(`- ${opt.approach} | Cost: ${opt.upfrontCost} | Timeline: ${opt.timeToDeploy} | Recommendation: ${opt.recommendationForFirm}`);
  });
  lines.push('');

  lines.push('4.8 Recommended 18-Month Diversification Roadmap for the Company');
  ROADMAP_PHASES.forEach((rp) => {
    lines.push(`${rp.phase} (${rp.timeframe}): ${rp.title}`);
    lines.push(`Focus: ${rp.focus}`);
    rp.deliverables.forEach((d) => lines.push(`  * ${d}`));
    lines.push(`Risk Control: ${rp.riskControl}`);
    lines.push('');
  });

  lines.push('5. BTEC ASSESSMENT CRITERIA COVERAGE');
  lines.push('--------------------------------------------------------------------');
  CRITERIA_MAPPINGS.forEach((c) => {
    lines.push(`${c.code} (${c.level}): ${c.requirement}`);
    lines.push(`Evidenced in: ${c.reportSection} — ${c.evidenceSummary}`);
    lines.push('');
  });

  lines.push('6. REFERENCES');
  lines.push('--------------------------------------------------------------------');
  REFERENCES.forEach((ref, idx) => {
    lines.push(`[${idx + 1}] ${ref.citation}`);
  });

  return lines.join('\n');
}

export function downloadWordDocument(meta: ExportMetadata): void {
  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(REPORT_BRIEF.assignmentTitle)}</title>
<style>
  body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #1C1917; margin: 1in; }
  h1 { font-family: Georgia, serif; font-size: 22pt; color: #1E3A8A; margin-bottom: 4pt; }
  h2 { font-family: Georgia, serif; font-size: 15pt; color: #1E3A8A; border-bottom: 1px solid #D6D3D1; padding-bottom: 4pt; margin-top: 20pt; }
  h3 { font-size: 12pt; color: #1C1917; margin-top: 14pt; margin-bottom: 4pt; }
  p { margin: 6pt 0; }
  table { width: 100%; border-collapse: collapse; margin: 10pt 0; font-size: 10pt; }
  th, td { border: 1px solid #D6D3D1; padding: 6pt 8pt; text-align: left; vertical-align: top; }
  th { background-color: #F5F5F4; font-weight: bold; }
  .meta-box { border: 1px solid #D6D3D1; background-color: #FAF9F6; padding: 12pt; margin: 12pt 0 18pt 0; }
  .verdict { background-color: #F5F5F4; border: 1px solid #E7E5E4; padding: 8pt 10pt; margin-top: 6pt; }
  ul { margin: 4pt 0 8pt 18pt; }
  li { margin-bottom: 3pt; }
</style>
</head>
<body>
  <p style="font-size:9pt; color:#57534E; text-transform:uppercase; letter-spacing:1pt;">${escapeHtml(REPORT_BRIEF.qualification)} · ${escapeHtml(REPORT_BRIEF.unit)}</p>
  <h1>${escapeHtml(REPORT_BRIEF.assignmentTitle)}</h1>
  <p style="font-size:11pt; color:#57534E;">${escapeHtml(REPORT_BRIEF.learningAim)}</p>

  <div class="meta-box">
    <p><strong>Prepared For:</strong> ${escapeHtml(REPORT_BRIEF.recipient)} (${escapeHtml(meta.companyName || 'Independent Bespoke Software Ltd')})</p>
    <p><strong>Prepared By:</strong> ${escapeHtml(meta.studentName || 'Student Author')} — ${escapeHtml(REPORT_BRIEF.authorRole)}</p>
    ${meta.assessorName ? `<p><strong>Assessor:</strong> ${escapeHtml(meta.assessorName)}</p>` : ''}
    <p><strong>Submission Date:</strong> ${escapeHtml(meta.submissionDate)}</p>
  </div>

  <h2>Executive Summary</h2>
  ${REPORT_BRIEF.executiveSummary.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}

  <h2>1. Fundamental Concepts of AI &amp; Sub-Disciplines (A.P1)</h2>
  <h3>1.1 Narrow AI (ANI) vs. Artificial General Intelligence (AGI)</h3>
  <table>
    <thead><tr><th>Classification</th><th>Scope &amp; Reality</th><th>Characteristics &amp; Commercial Relevance</th></tr></thead>
    <tbody>
      ${AI_FOUNDATIONS.narrowVsStrong
        .map(
          (n) => `<tr>
          <td><strong>${escapeHtml(n.classification)}</strong></td>
          <td>${escapeHtml(n.scope)}<br/><em>${escapeHtml(n.currentReality)}</em></td>
          <td>${escapeHtml(n.characteristics)}<br/><br/><strong>Relevance:</strong> ${escapeHtml(n.commercialRelevance)}</td>
        </tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h3>1.2 Symbolic AI vs. Statistical Machine Learning</h3>
  <p>${escapeHtml(AI_FOUNDATIONS.symbolicVsStatistical)}</p>

  <h3>1.3 Core Learning Paradigms</h3>
  <table>
    <thead><tr><th>Paradigm</th><th>Data &amp; Mechanism</th><th>Industry Use Cases &amp; Limitations</th></tr></thead>
    <tbody>
      ${LEARNING_PARADIGMS.map(
        (p) => `<tr>
        <td><strong>${escapeHtml(p.name)}</strong><br/><span style="font-size:9pt;color:#57534E;">${escapeHtml(p.typicalAlgorithms)}</span></td>
        <td><strong>Data:</strong> ${escapeHtml(p.dataRequirement)}<br/><br/>${escapeHtml(p.mechanism)}</td>
        <td><ul>${p.businessUseCases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}</ul><strong>Limitation:</strong> ${escapeHtml(p.keyLimitation)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h3>1.4 AI Sub-Disciplines &amp; Specific Industry Needs Solved</h3>
  ${SUB_DISCIPLINES.map(
    (s) => `
    <h3>${escapeHtml(s.index)}. ${escapeHtml(s.name)}</h3>
    <p><strong>Definition:</strong> ${escapeHtml(s.definition)}</p>
    <p><strong>Mechanism:</strong> ${escapeHtml(s.mechanism)}</p>
    <p><strong>Industry Need Solved:</strong> ${escapeHtml(s.industryNeedSolved)}</p>
    <p><strong>Real-World Proof (${escapeHtml(s.realWorldExample.organisation)}):</strong> ${escapeHtml(s.realWorldExample.application)} — ${escapeHtml(s.realWorldExample.outcome)}</p>
    <p><strong>Software Firm Suitability:</strong> ${escapeHtml(s.suitabilityForBespokeFirm)}</p>
  `
  ).join('')}

  <h2>2. Uses of AI Across Four Industry Sectors (A.P1, A.P2, A.D1)</h2>
  ${INDUSTRY_SECTORS.map(
    (sec) => `
    <h3>2.${escapeHtml(sec.index)} ${escapeHtml(sec.name)}</h3>
    <p><strong>Primary Need:</strong> ${escapeHtml(sec.primaryNeed)}</p>
    <p>${escapeHtml(sec.overview)}</p>
    <p><strong>AI Technologies Deployed:</strong> ${escapeHtml(sec.aiTypesDeployed.join('; '))}</p>
    <table>
      <thead><tr><th>Organisation &amp; System</th><th>AI Type</th><th>Problem &amp; Verified Impact</th></tr></thead>
      <tbody>
        ${sec.caseStudies
          .map(
            (cs) => `<tr>
            <td><strong>${escapeHtml(cs.organisation)}</strong><br/>${escapeHtml(cs.systemName)}</td>
            <td>${escapeHtml(cs.aiType)}</td>
            <td>${escapeHtml(cs.problemSolved)}<br/><strong>Impact:</strong> ${escapeHtml(cs.verifiedImpact)}</td>
          </tr>`
          )
          .join('')}
      </tbody>
    </table>
    <p><strong>Sector Benefits:</strong></p>
    <ul>${sec.benefits.map((b) => `<li><strong>${escapeHtml(b.title)}:</strong> ${escapeHtml(b.detail)}</li>`).join('')}</ul>
    <p><strong>Sector Risks &amp; Drawbacks:</strong></p>
    <ul>${sec.risksAndDrawbacks.map((r) => `<li><strong>${escapeHtml(r.title)}:</strong> ${escapeHtml(r.detail)}</li>`).join('')}</ul>
    <div class="verdict"><strong>Evaluative Verdict (A.D1):</strong> ${escapeHtml(sec.evaluativeVerdict)}</div>
  `
  ).join('')}

  <h2>3. Comparative Analysis of Benefits, Risks &amp; Cross-Sector Impact (A.P2, A.M1, A.D1)</h2>
  <table>
    <thead><tr><th>Analytical Dimension</th><th>Operational Benefits</th><th>Systemic Risks &amp; Mitigations</th></tr></thead>
    <tbody>
      ${BENEFIT_RISK_PAIRS.map(
        (pair) => `<tr>
        <td><strong>${escapeHtml(pair.dimension)}</strong><br/><span style="font-size:9pt;color:#57534E;">Sectors: ${escapeHtml(pair.sectorsMostAffected)}</span></td>
        <td><strong>${escapeHtml(pair.benefitTitle)}</strong><br/>${escapeHtml(pair.benefitAnalysis)}</td>
        <td><strong>${escapeHtml(pair.riskTitle)}</strong><br/>${escapeHtml(pair.riskAnalysis)}<br/><br/><strong>Mitigation:</strong> ${escapeHtml(pair.mitigationStrategy)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h2>4. Factors for Implementing AI &amp; Diversification Roadmap (A.M1, A.D1)</h2>
  ${IMPLEMENTATION_FACTORS.map(
    (f) => `
    <h3>4.${escapeHtml(f.index)} ${escapeHtml(f.title)}</h3>
    <p>${escapeHtml(f.summary)} ${escapeHtml(f.technicalDetail)}</p>
    <p><strong>Commercial Implication for Our Firm:</strong> ${escapeHtml(f.commercialImplication)}</p>
  `
  ).join('')}

  <h3>4.7 Build vs. Fine-Tune vs. API Economics</h3>
  <table>
    <thead><tr><th>Approach</th><th>Cost &amp; Timeline</th><th>Data Control &amp; Recommendation</th></tr></thead>
    <tbody>
      ${ARCHITECTURE_OPTIONS.map(
        (opt) => `<tr>
        <td><strong>${escapeHtml(opt.approach)}</strong><br/><span style="font-size:9pt;color:#57534E;">Best for: ${escapeHtml(opt.bestSuitedFor)}</span></td>
        <td>${escapeHtml(opt.upfrontCost)}<br/>${escapeHtml(opt.timeToDeploy)}</td>
        <td>${escapeHtml(opt.dataControl)}<br/><strong>Verdict:</strong> ${escapeHtml(opt.recommendationForFirm)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h3>4.8 18-Month Diversification Roadmap for the Software Company Owner</h3>
  ${ROADMAP_PHASES.map(
    (rp) => `
    <p><strong>${escapeHtml(rp.phase)} (${escapeHtml(rp.timeframe)}) — ${escapeHtml(rp.title)}:</strong> ${escapeHtml(rp.focus)}</p>
    <ul>${rp.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
    <p><em>Risk Control:</em> ${escapeHtml(rp.riskControl)}</p>
  `
  ).join('')}

  <h2>5. BTEC Criteria Coverage &amp; References</h2>
  <table>
    <thead><tr><th>Criterion</th><th>Requirement</th><th>Evidenced In</th></tr></thead>
    <tbody>
      ${CRITERIA_MAPPINGS.map(
        (c) => `<tr>
        <td><strong>${escapeHtml(c.code)}</strong> (${escapeHtml(c.level)})</td>
        <td>${escapeHtml(c.requirement)}</td>
        <td>${escapeHtml(c.reportSection)} — ${escapeHtml(c.evidenceSummary)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h3>References</h3>
  <ul>
    ${REFERENCES.map((r) => `<li>${escapeHtml(r.citation)}</li>`).join('')}
  </ul>
</body>
</html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'BTEC_Unit21_AI_in_Industry_Report.doc';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
