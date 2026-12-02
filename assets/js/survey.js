/**
 * Streamlined 6-Question Anonymous In-Class Survey
 * Persists to Google Sheets (via Google Apps Script Web App) when configured,
 * or falls back to local browser storage for offline testing.
 */
const SURVEY_QUESTIONS = [
    {
        id: 'q1',
        number: 1,
        title: 'What is your current academic standing?',
        options: [
            'First-Year or Sophomore Undergraduate',
            'Junior or Senior Undergraduate',
            'Graduate Student',
            'Faculty, Instructor, or Staff'
        ]
    },
    {
        id: 'q2',
        number: 2,
        title: 'Reflecting on High School (Grades 9-12), how did your school handle generative AI?',
        options: [
            'Strictly blocked on school Wi-Fi/devices with disciplinary warnings',
            'Allowed only when directed by a teacher with disclosure',
            'Vague, unstated, or rarely addressed by teachers',
            'I graduated before generative AI tools were widespread'
        ]
    },
    {
        id: 'q3',
        number: 3,
        title: 'Outside of schoolwork (general/everyday life), how often do you use AI tools?',
        options: [
            'Daily or almost daily',
            'A few times a week',
            'Occasionally (monthly or less)',
            'Never (I do not use AI tools in general)'
        ]
    },
    {
        id: 'q4',
        number: 4,
        title: 'Specifically for learning and studying, how do you primarily use AI?',
        options: [
            'Concept explanation, tutoring, or summarizing tough readings',
            'Brainstorming, outlining, or editing grammar/clarity',
            'Drafting text, solving problem sets, or debugging code',
            'I do not use AI for coursework or learning at all'
        ]
    },
    {
        id: 'q5',
        number: 5,
        title: 'How clear are AI rules across your current college classes (for example, rating how much AI you used from A0 to A5)?',
        options: [
            'Clear and consistent across most of my classes',
            'Varies significantly from professor to professor',
            'Strictly prohibited in most of my classes',
            'Unclear or rarely explained, leaving me unsure what is allowed'
        ]
    },
    {
        id: 'q6',
        number: 6,
        title: 'How have school AI rules or AI checkers affected your learning habits?',
        options: [
            'Clear rules and open AI reporting (like A0-A5) help me learn better',
            'I worry about false-positive accusations from AI detectors',
            'Unclear or strict bans push students to hide AI use without guidance',
            'Policies have had little or no effect on my learning'
        ]
    }
];

const LOCAL_FALLBACK_KEY = 'ri_ai_survey_local_submissions_v1';

function renderSurveyQuestions() {
    const mount = document.getElementById('survey-questions-mount');
    if (!mount) return;

    mount.innerHTML = SURVEY_QUESTIONS.map((q) => {
        const optsHtml = q.options.map((opt, idx) => `
            <div class="form-check survey-radio-item" onclick="selectSurveyOption('${q.id}', ${idx}, this)">
                <input class="form-check-input" type="radio" name="${q.id}" id="${q.id}_${idx}" value="${idx}">
                <label class="form-check-label small w-100" for="${q.id}_${idx}" style="cursor: pointer;">
                    ${opt}
                </label>
            </div>
        `).join('');

        return `
            <div class="card card-editorial mb-3">
                <div class="card-header">Question ${q.number} of ${SURVEY_QUESTIONS.length}</div>
                <div class="card-body">
                    <p class="fw-semibold small mb-3">${q.title}</p>
                    ${optsHtml}
                </div>
            </div>
        `;
    }).join('');

    updateSurveyProgress();
    updateStorageStatus();
}

function selectSurveyOption(qId, optIdx, containerEl) {
    const radio = document.getElementById(`${qId}_${optIdx}`);
    if (radio) radio.checked = true;

    const cardBody = containerEl.closest('.card-body');
    if (cardBody) {
        cardBody.querySelectorAll('.survey-radio-item').forEach((el) => el.classList.remove('selected'));
    }
    containerEl.classList.add('selected');
    updateSurveyProgress();
}

function updateSurveyProgress() {
    let answered = 0;
    SURVEY_QUESTIONS.forEach((q) => {
        if (document.querySelector(`input[name="${q.id}"]:checked`)) {
            answered += 1;
        }
    });
    const pct = Math.round((answered / SURVEY_QUESTIONS.length) * 100);
    const label = document.getElementById('survey-progress-label');
    const bar = document.getElementById('survey-progress-bar');
    if (label) label.textContent = `${answered} of ${SURVEY_QUESTIONS.length} questions answered`;
    if (bar) {
        bar.style.width = `${pct}%`;
        bar.setAttribute('aria-valuenow', String(pct));
    }
}

function updateStorageStatus() {
    const el = document.getElementById('survey-storage-status');
    if (!el) return;
    const endpoint = (window.SITE_CONFIG?.SURVEY_ENDPOINT_URL || '').trim();
    el.textContent = endpoint
        ? 'Connected to anonymous Google Sheet storage.'
        : 'Preview mode: configure SURVEY_ENDPOINT_URL in assets/js/config.js to save to Google Sheets.';
}

async function submitSurveyForm(event) {
    event.preventDefault();
    const errorAlert = document.getElementById('survey-error-alert');
    const successAlert = document.getElementById('survey-success-alert');
    const missingSpan = document.getElementById('survey-missing-list');
    const submitBtn = document.getElementById('survey-submit-btn');

    errorAlert.classList.add('d-none');
    successAlert.classList.add('d-none');

    const answers = {};
    const missing = [];

    SURVEY_QUESTIONS.forEach((q) => {
        const checked = document.querySelector(`input[name="${q.id}"]:checked`);
        if (!checked) {
            missing.push(`Q${q.number}`);
        } else {
            answers[q.id] = Number(checked.value);
        }
    });

    if (missing.length > 0) {
        missingSpan.textContent = missing.join(', ');
        errorAlert.classList.remove('d-none');
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    const comment = (document.getElementById('survey-comment-input')?.value || '').trim();
    const payload = {
        q1: answers.q1,
        q2: answers.q2,
        q3: answers.q3,
        q4: answers.q4,
        q5: answers.q5,
        q6: answers.q6,
        comment: comment
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    const endpoint = (window.SITE_CONFIG?.SURVEY_ENDPOINT_URL || '').trim();

    try {
        if (endpoint) {
            // Send anonymous JSON payload as text/plain to avoid CORS preflight issues with Google Apps Script
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
        } else {
            // Local fallback when endpoint is not yet configured
            const existing = JSON.parse(localStorage.getItem(LOCAL_FALLBACK_KEY) || '[]');
            existing.push(payload);
            localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(existing));
        }

        document.getElementById('research-survey-form').reset();
        document.querySelectorAll('.survey-radio-item').forEach((el) => el.classList.remove('selected'));
        updateSurveyProgress();
        successAlert.classList.remove('d-none');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
        missingSpan.textContent = 'Network error submitting to Google Sheets. Please try again.';
        errorAlert.classList.remove('d-none');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Anonymous Response';
    }
}

document.addEventListener('DOMContentLoaded', renderSurveyQuestions);
