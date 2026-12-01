/**
 * Live Results Loader & Renderer (Real Anonymous Responses Only)
 */
let liveRecords = [];

async function loadSurveyResults() {
    const sourceNote = document.getElementById('results-source-note');
    const endpoint = (window.SITE_CONFIG?.SURVEY_ENDPOINT_URL || '').trim();

    if (endpoint) {
        sourceNote.textContent = 'Fetching live anonymous responses from Google Sheets...';
        try {
            const res = await fetch(endpoint, { method: 'GET' });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            liveRecords = Array.isArray(data.records) ? data.records : [];
            sourceNote.textContent = 'Live Google Sheets dataset (100% anonymous).';
        } catch (err) {
            liveRecords = [];
            sourceNote.textContent = 'Could not reach Google Sheets endpoint. Check SURVEY_ENDPOINT_URL in assets/js/config.js.';
        }
    } else {
        liveRecords = JSON.parse(localStorage.getItem('ri_ai_survey_local_submissions_v1') || '[]');
        sourceNote.textContent = 'Local preview mode (configure SURVEY_ENDPOINT_URL in assets/js/config.js for shared class data).';
    }

    renderResults();
}

function getFilteredRecords() {
    const cohort = document.getElementById('results-cohort-select')?.value || 'ALL';
    if (cohort === 'ALL') return liveRecords;
    return liveRecords.filter((r) => String(r.q1) === cohort);
}

function renderResults() {
    const records = getFilteredRecords();
    const total = records.length;

    const badge = document.getElementById('results-sample-badge');
    const emptyState = document.getElementById('results-empty-state');
    const grid = document.getElementById('results-questions-grid');
    const commentsGrid = document.getElementById('results-comments-grid');

    if (badge) badge.textContent = `N = ${total}`;

    if (total === 0) {
        emptyState?.classList.remove('d-none');
        if (grid) grid.innerHTML = '';
        if (commentsGrid) commentsGrid.innerHTML = '<div class="col-12 small text-secondary">No written reflections submitted yet.</div>';
        return;
    }

    emptyState?.classList.add('d-none');

    grid.innerHTML = SURVEY_QUESTIONS.map((q) => {
        const counts = new Array(q.options.length).fill(0);
        records.forEach((r) => {
            const val = Number(r[q.id]);
            if (Number.isInteger(val) && val >= 0 && val < counts.length) {
                counts[val] += 1;
            }
        });

        const barsHtml = q.options.map((opt, idx) => {
            const count = counts[idx];
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return `
                <div class="mb-3">
                    <div class="d-flex justify-content-between align-items-baseline small mb-1 gap-2">
                        <span>${opt}</span>
                        <span class="fw-semibold text-nowrap">${pct}% (${count})</span>
                    </div>
                    <div class="progress progress-editorial">
                        <div class="progress-bar" role="progressbar" style="width: ${pct}%;" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="col">
                <div class="card card-editorial h-100">
                    <div class="card-header">Q${q.number}: ${q.title}</div>
                    <div class="card-body pb-1">${barsHtml}</div>
                </div>
            </div>
        `;
    }).join('');

    const comments = records.map((r) => (r.comment || '').trim()).filter(Boolean);
    if (comments.length === 0) {
        commentsGrid.innerHTML = '<div class="col-12 small text-secondary">No written reflections submitted for this cohort yet.</div>';
    } else {
        commentsGrid.innerHTML = comments.slice().reverse().map((text) => `
            <div class="col">
                <div class="card card-editorial h-100">
                    <div class="card-body small text-secondary">
                        <blockquote class="blockquote-editorial mb-0">“${escapeHtml(text)}”</blockquote>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function exportResultsCSV() {
    const records = getFilteredRecords();
    if (records.length === 0) {
        alert('No responses to export yet.');
        return;
    }

    const headers = ['Standing', 'HighSchool_Policy', 'General_AI_Use', 'Learning_AI_Use', 'Syllabus_Clarity', 'Impact', 'Reflection'];
    const rows = records.map((r) => [
        SURVEY_QUESTIONS[0].options[r.q1] || '',
        SURVEY_QUESTIONS[1].options[r.q2] || '',
        SURVEY_QUESTIONS[2].options[r.q3] || '',
        SURVEY_QUESTIONS[3].options[r.q4] || '',
        SURVEY_QUESTIONS[4].options[r.q5] || '',
        SURVEY_QUESTIONS[5].options[r.q6] || '',
        (r.comment || '').replace(/"/g, '""')
    ].map((cell) => `"${cell}"`).join(','));

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ri_ai_class_survey_results.csv';
    link.click();
    URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', loadSurveyResults);
