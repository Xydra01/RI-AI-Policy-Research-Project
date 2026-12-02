/**
 * Annotated Bibliography Data & Interactive Filtering (14 Sources)
 * Displays plain-English takeaways up front with collapsible full academic annotations.
 */
const ANNOTATED_BIBLIOGRAPHY = [
    {
        id: 'dwyer-2024',
        category: 'empirical',
        categoryLabel: 'Empirical & National Study',
        badgeClass: 'text-bg-secondary',
        citation: 'Dwyer, M., &amp; Laird, E. (2024, March). <em>Up in the air: Educators juggling the potential of generative AI with detection, discipline, and distrust</em>. Center for Democracy &amp; Technology (CDT). https://cdt.org/wp-content/uploads/2024/03/2024-03-21-CDT-Civic-Tech-Generative-AI-Survey-Research-final.pdf',
        url: 'https://cdt.org/wp-content/uploads/2024/03/2024-03-21-CDT-Civic-Tech-Generative-AI-Survey-Research-final.pdf',
        metrics: ['N = 460 Middle/High School Teachers', '68% Use Unreliable Detectors', 'Discipline Rose 48% -> 64%', '52% Teacher Distrust'],
        takeaway: 'Most middle and high school teachers (68%) rely on AI detectors that researchers show are unreliable, driving AI-related student discipline up from 48% to 64% and lowering trust in the classroom.',
        annotation: 'Dwyer and Laird report on a nationally representative survey of 460 public middle and high school teachers (November-December 2023), compared against CDT’s 2022-23 survey of 1,005 teachers, to assess how schools are handling generative AI. They found that policy adoption and teacher training have grown quickly, but most teachers still lack proper guidance on responsible student use or how to respond to misuse. The authors report that 68% of teachers regularly use AI detection tools that research shows are unreliable, student discipline related to AI rose from 48% to 64%, and 52% of teachers report greater distrust of students’ work, especially at schools that ban generative AI.'
    },
    {
        id: 'freeman-2025',
        category: 'empirical',
        categoryLabel: 'Higher Ed National Survey',
        badgeClass: 'text-bg-secondary',
        citation: 'Freeman, J. (2025, February 26). <em>Student generative AI survey 2025</em> (HEPI Policy Note 61). Higher Education Policy Institute. https://www.hepi.ac.uk/2025/02/26/student-generative-ai-survey-2025/',
        url: 'https://www.hepi.ac.uk/2025/02/26/student-generative-ai-survey-2025/',
        metrics: ['92% Overall Student Use (2025)', '88% Assessment Use', '36% Feel Encouraged by Institution', '18% Admit Direct AI Text'],
        takeaway: 'Almost all college students (92%) now use AI, mostly to explain concepts and organize readings rather than copy essays, yet only 36% feel supported by their school.',
        annotation: 'Freeman’s 2025 national undergraduate survey for the Higher Education Policy Institute (HEPI) tracks how college students’ generative AI adoption jumped from 66% in 2024 to 92% in 2025, with 88% using AI for assessments (up from 53%). Crucially, the data distinguishes learning-oriented usage (such as explaining concepts, summarizing readings, and brainstorming) from direct text generation (admitted by 18%). Despite near-universal student adoption, only 36% of students feel encouraged by their institution to use AI, illustrating a widespread gap between student practice and university guidance.'
    },
    {
        id: 'gaines-2026',
        category: 'empirical',
        categoryLabel: 'National Journalism & Policy Analysis',
        badgeClass: 'text-bg-secondary',
        citation: 'Gaines, L. V. (2026, September 28). Schools are experimenting with AI with little evidence or policy to guide them. <em>NPR</em>. https://www.npr.org/2026/09/28/nx-s1-5759718/ai-schools-experiment-research',
        url: 'https://www.npr.org/2026/09/28/nx-s1-5759718/ai-schools-experiment-research',
        metrics: ['K-12 Experimental Rollout', 'Student Privacy Risks', 'Need for Research-Based Policy'],
        takeaway: 'Many U.S. K-12 schools are already testing AI chatbots for tutoring and student support even though clear state rules and long-term evidence are still missing.',
        annotation: 'This NPR article examines how schools across the United States are experimenting with artificial intelligence despite limited research as well as a lack of consistent educational policies. Through examples from Dayton, Ohio, it explores how students and schools use AI chatbots for academic feedback and emotional support while highlighting privacy risks and the need for stronger state and federal research-based guidelines.'
    },
    {
        id: 'li-rong-2026',
        category: 'empirical',
        categoryLabel: 'Peer-Reviewed Empirical Study',
        badgeClass: 'text-bg-secondary',
        citation: 'Li, X.-P., &amp; Rong, R. (2026). AI literacy profiles for human-AI collaboration in a GenAI-enabled learning environment: Governance readiness and perceived course outcomes. <em>Interactive Learning Environments</em>, advance online publication. https://doi.org/10.1080/10494820.2026.2716835',
        url: 'https://doi.org/10.1080/10494820.2026.2716835',
        metrics: ['N = 617 Undergraduates', '5 Latent AI Literacy Profiles', 'Governance Readiness Correlation (d > 2.0)'],
        takeaway: 'Both struggling and top-performing college students use basic AI at the same rate; what actually leads to better grades is knowing the rules and double-checking AI outputs.',
        annotation: 'Using latent profile analysis on a survey of 617 undergraduates, Li and Rong identified five distinct AI literacy profiles across knowledge, practice, critical thinking, ethics, and digital skills. While basic GenAI usage is common across all profiles (p > .05), higher-capability students demonstrate significantly stronger governance readiness and more positive course outcomes (Cohen’s d > 2.0), supporting tiered scaffolds and process-oriented assessment.'
    },
    {
        id: 'middletown-2026',
        category: 'ri-policy',
        categoryLabel: 'RI Secondary District Policy (Grades 9-12)',
        badgeClass: 'badge-terracotta',
        citation: 'Middletown Public Schools. (2026). <em>Technology, internet and artificial intelligence acceptable use</em> (Policy No. 2500). https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/1623/Mps/4fe32293-18e9-4c06-97e1-34b5b6a24368/2500-Technology-and-Acceptable-Use-MPS-with-AI-%288%29.pdf',
        url: 'https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/1623/Mps/4fe32293-18e9-4c06-97e1-34b5b6a24368/2500-Technology-and-Acceptable-Use-MPS-with-AI-%288%29.pdf?disposition=inline',
        metrics: ['RI LEA Policy No. 2500', 'Aligns with RIDE Guidance', 'FERPA, COPPA &amp; CIPA Compliance', 'Teacher-Directed AI Use'],
        takeaway: 'A real Rhode Island school district policy showing how local high schools allow AI only with explicit teacher permission and enforce strict student privacy protections.',
        annotation: 'Middletown Public Schools’ Policy No. 2500 updates district technology acceptable use rules to cover AI in alignment with RIDE guidance. Students may use AI only as directed by teachers, must disclose AI use when required, and may not enter student PII unless compliant with FERPA, COPPA, and CIPA.'
    },
    {
        id: 'nguyen-2026',
        category: 'empirical',
        categoryLabel: 'Higher Ed Perception Study',
        badgeClass: 'text-bg-secondary',
        citation: 'Nguyen, D., van Es, K., &amp; van Lambalgen, R. (2026). "Sacks of horseshit" or "knowledgeable teaching assistants"? Exploring perceptions of generative AI tools among university students and educators. <em>Digital Culture &amp; Education</em>, 16(2), 119-141.',
        url: '',
        metrics: ['N = 1,981 Institutional Survey', 'Fallacy of Perceived AI Effects', 'Student vs. Educator Perceptions'],
        takeaway: 'When schools assume AI is mainly used for cheating, they create a tense policing environment and miss how students routinely rely on AI as an everyday study tutor.',
        annotation: 'Examines polarized perceptions of generative AI among university students and educators (N = 1,981), identifying the "fallacy of perceived AI effects," where reactive policies fixate on plagiarism and surveillance while overlooking AI’s routine role as an accessible tutoring and reading assistant.'
    },
    {
        id: 'perkins-roe-2024',
        category: 'empirical',
        categoryLabel: 'Peer-Reviewed Policy Corpus Study',
        badgeClass: 'text-bg-secondary',
        citation: 'Perkins, M., &amp; Roe, J. (2024). Decoding academic integrity policies: A corpus linguistics investigation of AI and other technological threats. <em>Higher Education Policy</em>, 37, 633-653. https://doi.org/10.1057/s41307-023-00323-2',
        url: 'https://doi.org/10.1057/s41307-023-00323-2',
        metrics: ['142 Institutional Policies Analyzed', '0 Formally Updated at Rollout', 'Tenet of Technological Explicitness'],
        takeaway: 'Out of 142 universities studied after ChatGPT launched, zero had formally updated their official cheating rules, leaving students confused by vague wording.',
        annotation: 'Analyzes 142 global higher education academic integrity policies collected after ChatGPT’s release, finding that zero sampled universities had formally updated core integrity policies and most relied on punitive plagiarism vocabulary. Proposes the tenet of Technological Explicitness to clearly delineate permitted vs. prohibited workflows.'
    },
    {
        id: 'quince-faulconer-2026',
        category: 'empirical',
        categoryLabel: 'Undergraduate STEM Case Study',
        badgeClass: 'text-bg-secondary',
        citation: 'Quince, Z., &amp; Faulconer, E. (2026). Student GenAI use under changing institutional policies: A mixed-methods case study in undergraduate physics. <em>International Journal of STEM Education</em>, 13, Article 61. https://doi.org/10.1186/s40594-026-00651-w',
        url: 'https://doi.org/10.1186/s40594-026-00651-w',
        metrics: ['Mixed-Methods Physics Study', '3 Assignments Under Shifting Rules', 'No Statistically Significant Score Gap'],
        takeaway: 'In a college physics class, students who used AI for feedback and problem-solving did not get meaningfully higher test scores than students who worked without AI.',
        annotation: 'Examines how changing AI policies affect student GenAI use and performance in undergraduate physics across three assignments. Students shifted from learning/formatting to feedback and problem-solving, and assessment score differences between AI users and non-users were not statistically significant.'
    },
    {
        id: 'ride-2025',
        category: 'ri-policy',
        categoryLabel: 'RI State K-12 Guidance',
        badgeClass: 'badge-terracotta',
        citation: 'Rhode Island Department of Education. (2025, August). <em>Guidance for responsible use of artificial intelligence in schools</em>. State of Rhode Island. https://ride.ri.gov/',
        url: 'https://ride.ri.gov/',
        metrics: ['Non-Binding PK-12 Framework', '20% Student vs. 6% Teacher Gap', '78% Educator Misconduct Concern'],
        takeaway: 'Rhode Island’s K-12 education department advises schools not to ban AI outright, yet its guidance is optional and reveals 20% of students use AI vs. only 6% of teachers.',
        annotation: 'RIDE’s August 2025 advisory framework assists RI districts with instructional integration, privacy, and equity while warning against blanket bans. Drawing on 1,252 surveyed stakeholders, it documents a 20% student vs. 6% educator AI use gap and 78% educator misconduct concern.'
    },
    {
        id: 'riopc-2025',
        category: 'ri-policy',
        categoryLabel: 'RI Postsecondary &amp; PK-20 Strategic Plan',
        badgeClass: 'badge-terracotta',
        citation: 'Rhode Island Office of the Postsecondary Commissioner (RIOPC). (2024-2025). <em>Academic integrity, digital fluency, and generative AI: Institutional considerations for Rhode Island public higher education</em> [PK-20 Strategic Plan 2022-2027]. State of Rhode Island. https://riopc.edu/wp-content/uploads/2023/02/PK20StrategicPlan2022_2027-3.pdf',
        url: 'https://riopc.edu/wp-content/uploads/2023/02/PK20StrategicPlan2022_2027-3.pdf',
        metrics: ['PK-20 Unified Roadmap (2022-2027)', '75% College-Credit Readiness Target', '70% Adult Credential Benchmark'],
        takeaway: 'Rhode Island’s state education master plan aims for 75% of high school graduates to be ready for college coursework, flagging the high school-to-college transition as a key risk point.',
        annotation: 'Synthesizes RIDE’s PreK-12 plan, RIOPC’s higher education framework, and PrepareRI 2.0 to connect secondary schooling to workforce readiness, targeting 75% credit-bearing postsecondary readiness and 70% adult credential attainment.'
    },
    {
        id: 'ri-governor-eo-2024',
        category: 'ri-policy',
        categoryLabel: 'RI State Executive Order',
        badgeClass: 'badge-terracotta',
        citation: 'State of Rhode Island, Office of the Governor. (2024). <em>Executive Order 24-03 / 24-06: Advancing artificial intelligence opportunities and managing risks across state government and education</em>. Executive Department, State of Rhode Island. https://governor.ri.gov/executive-orders/executive-order-24-06',
        url: 'https://governor.ri.gov/executive-orders/executive-order-24-06',
        metrics: ['AI &amp; Data Centers of Excellence', 'Chief Data Officer &amp; Task Force', 'FERPA &amp; HIPAA Federated Governance'],
        takeaway: 'Governor McKee’s executive order creates a statewide AI Task Force and pushes state agencies and colleges to build AI training, but stops short of setting rules for K-12 classrooms.',
        annotation: 'Establishes Rhode Island’s Chief Data Officer, Data Center of Excellence, and AI Center of Excellence, mandating cross-agency collaboration among DLT, RIDE, and RIOPC on workforce and higher education AI integration under FERPA/HIPAA compliance.'
    },
    {
        id: 'teachai-2024',
        category: 'ri-policy',
        categoryLabel: 'K-12 Policy Toolkit',
        badgeClass: 'badge-terracotta',
        citation: 'TeachAI. (2024). <em>AI guidance for schools toolkit</em> (2nd ed.). Code.org, CoSN, Digital Promise, European Schoolnet, &amp; PACE. https://www.teachai.org/toolkit',
        url: 'https://www.teachai.org/toolkit',
        metrics: ['7 Foundational Principles', '5-Level AI Assessment Scale', 'Rejects Blanket Bans'],
        takeaway: 'An international K-12 policy toolkit showing that banning AI widens inequality between students with home access and those relying on school computers.',
        annotation: 'Provides 7 core principles for K-12 AI integration and the 5-level AI Assessment Scale, demonstrating that blanket bans widen the digital divide and urging clear acceptable-use rubrics.'
    },
    {
        id: 'uri-cypher-2026',
        category: 'uri',
        categoryLabel: 'URI Institutional Framework',
        badgeClass: 'badge-teal',
        citation: 'University of Rhode Island, CYPHER Center. (2026, May 14). <em>URI CYPHER AI use marking system ("URI AI Marking"): A lightweight and flexible marking language for transparent AI disclosure</em>. University of Rhode Island. https://web.uri.edu/cypher/ai-marking',
        url: 'https://web.uri.edu/cypher/ai-marking',
        metrics: ['6-Tier Scale (A0 to A5)', 'Endorsed by Pres. Marc B. Parlange', 'Rejects Flawed AI Detectors'],
        takeaway: 'URI’s May 2026 A0-A5 marking system replaces flawed AI detectors with honest, step-by-step student reporting of how AI was used on a project.',
        annotation: 'Introduces a standardized six-tier marking language (A0-A5) for transparent self-disclosure across project stages, formally decoupling AI usage level from human effort and rejecting unreliable AI detection software.'
    },
    {
        id: 'uri-senate-atl-2025',
        category: 'uri',
        categoryLabel: 'URI Syllabus Governance',
        badgeClass: 'badge-teal',
        citation: 'University of Rhode Island Faculty Senate &amp; Office of Advancement of Teaching and Learning (ATL). (2024-2025). <em>Guidance and syllabus statements on the ethical use of generative AI in URI coursework</em>. University of Rhode Island. https://web.uri.edu/provost/wp-content/uploads/sites/2152/2025-Fall-Updates-and-Syllabus-Policy-Memo-FINAL.pdf',
        url: 'https://web.uri.edu/provost/wp-content/uploads/sites/2152/2025-Fall-Updates-and-Syllabus-Policy-Memo-FINAL.pdf',
        metrics: ['Centralized QR Syllabus Page', '3 Adaptable Syllabus Tiers', 'Course-Specific Faculty Autonomy'],
        takeaway: 'URI does not have one blanket AI rule; instead, each professor chooses whether AI is banned, optional, or required in their course syllabus.',
        annotation: 'Confirms the absence of a university-wide generative AI ban at URI and delegates policy authority to individual instructors across three syllabus options: AI Not Permitted, AI Optional, or AI Required.'
    }
];

let activeBibCategory = 'all';

function setBibCategory(category, btnEl) {
    activeBibCategory = category;
    document.querySelectorAll('[data-bib-filter]').forEach((btn) => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderBibliography();
}

function renderBibliography() {
    const mount = document.getElementById('bib-cards-mount');
    const countLabel = document.getElementById('bib-count-label');
    const query = (document.getElementById('bib-search-input')?.value || '').trim().toLowerCase();

    const filtered = ANNOTATED_BIBLIOGRAPHY.filter((item) => {
        const matchesCat = activeBibCategory === 'all' || item.category === activeBibCategory;
        if (!matchesCat) return false;
        if (!query) return true;
        const haystack = `${item.citation} ${item.takeaway} ${item.annotation} ${item.metrics.join(' ')} ${item.categoryLabel}`.toLowerCase();
        return haystack.includes(query);
    });

    countLabel.textContent = `Showing ${filtered.length} of ${ANNOTATED_BIBLIOGRAPHY.length} sources`;

    if (filtered.length === 0) {
        mount.innerHTML = `<div class="card card-editorial p-4 text-center text-secondary small">No sources match your current filter or search term.</div>`;
        return;
    }

    mount.innerHTML = filtered.map((item) => {
        const badges = item.metrics.map((m) => `<span class="badge bg-light text-dark border fw-normal">${m}</span>`).join(' ');
        const linkHtml = item.url
            ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-slate">Open Source &nearr;</a>`
            : '';
        return `
            <article class="card card-editorial">
                <div class="card-header d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
                    <span class="badge ${item.badgeClass}">${item.categoryLabel}</span>
                    ${linkHtml}
                </div>
                <div class="card-body">
                    <p class="apa-citation">${item.citation}</p>
                    <div class="takeaway-callout">
                        <strong>Plain-English Takeaway:</strong> ${item.takeaway}
                    </div>
                    <div class="d-flex flex-wrap gap-1 mb-2">${badges}</div>
                    <details class="deep-dive-details">
                        <summary>Read Full Annotation</summary>
                        <div class="deep-dive-body">${item.annotation}</div>
                    </details>
                </div>
            </article>
        `;
    }).join('');
}

document.addEventListener('DOMContentLoaded', renderBibliography);
