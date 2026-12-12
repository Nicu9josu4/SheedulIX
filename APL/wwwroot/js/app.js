/**
 * Academic Management System - Full Integration (app.js)
 */

const API_BASE_URL = '/api';

const ApiService = {
    // === DEPARTAMENTE ===
    async getDepartments() {
        const res = await fetch(`${API_BASE_URL}/departments`);
        return await res.json();
    },
    async createDepartment(data) {
        const res = await fetch(`${API_BASE_URL}/departments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async updateDepartment(id, data) {
        const res = await fetch(`${API_BASE_URL}/departments/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },

    // === PROGRAME DE STUDII ===
    async getStudyPrograms() {
        const res = await fetch(`${API_BASE_URL}/studyprograms`);
        return await res.json();
    },
    async createStudyProgram(data) {
        const res = await fetch(`${API_BASE_URL}/studyprograms`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async updateStudyProgram(id, data) {
        const res = await fetch(`${API_BASE_URL}/studyprograms/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },

    // === DISCIPLINE ===
    async getSubjects() {
        const res = await fetch(`${API_BASE_URL}/subjects`);
        return await res.json();
    },
    async createSubject(data) {
        const res = await fetch(`${API_BASE_URL}/subjects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async updateSubject(id, data) {
        const res = await fetch(`${API_BASE_URL}/subjects/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },

    // === CURRICULUM ===
    async getCurriculums() {
        const res = await fetch(`${API_BASE_URL}/curriculums?includeInactive=true`);
        return await res.json();
    },
    async createCurriculum(data) {
        const res = await fetch(`${API_BASE_URL}/curriculums`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async updateCurriculum(id, data) {
        const res = await fetch(`${API_BASE_URL}/curriculums/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async updateCurriculumSubject(curriculumId, entryId, data) {
        const res = await fetch(`${API_BASE_URL}/curriculums/${curriculumId}/subjects/${entryId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async deleteCurriculumSubject(curriculumId, entryId) {
        const res = await fetch(`${API_BASE_URL}/curriculums/${curriculumId}/subjects/${entryId}`, { method: 'DELETE' });
        if (!res.ok) throw new Error(await res.text());
    },
    async copyCurriculumPlan(curriculumId, sourceId) {
        const res = await fetch(`${API_BASE_URL}/curriculums/${curriculumId}/copy-from/${sourceId}`, { method: 'POST' });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async addSubjectToCurriculum(curriculumId, subjectData) {
        const res = await fetch(`${API_BASE_URL}/curriculums/${curriculumId}/subjects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(subjectData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },

    // === LIMBI ===
    async getLanguages() {
        const res = await fetch(`${API_BASE_URL}/languages`);
        return await res.json();
    },

    // === PERSOANE & PROFESORI ===
    async searchPersons(query) {
        const res = await fetch(`${API_BASE_URL}/persons/search?q=${encodeURIComponent(query)}`);
        return await res.json();
    },
    async createPersonWithEmployment(data) {
        const res = await fetch(`${API_BASE_URL}/persons`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async updatePerson(id, data) {
        const res = await fetch(`${API_BASE_URL}/persons/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async addEmploymentForExistingPerson(personId, employmentData) {
        const res = await fetch(`${API_BASE_URL}/persons/${personId}/employments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(employmentData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async getProfessors() {
        const res = await fetch(`${API_BASE_URL}/professors`);
        return await res.json();
    },

    // === GRUPE & SARCINI ===
    async getGroups() {
        const res = await fetch(`${API_BASE_URL}/groups`);
        return await res.json();
    },
    async createGroup(groupData) {
        const res = await fetch(`${API_BASE_URL}/groups`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(groupData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async updateGroup(id, groupData) {
        const res = await fetch(`${API_BASE_URL}/groups/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(groupData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async generateSubgroups(groupId) {
        const res = await fetch(`${API_BASE_URL}/groups/${groupId}/subgroups/generate`, {
            method: 'POST'
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async createTeachingAssignment(assignmentData) {
        const res = await fetch(`${API_BASE_URL}/teachingassignments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(assignmentData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    async getDashboardStats() {
        const res = await fetch(`${API_BASE_URL}/dashboard/stats`);
        return await res.json();
    }
};

const EmploymentTypeMap = { 'Titular': 0, 'InternalMultiJob': 1, 'ExternalMultiJob': 2 };
const ActivityTypeMap = { 'Lecture': 0, 'Seminar': 1, 'Laboratory': 2 };

document.addEventListener('alpine:init', () => {
    Alpine.data('academicApp', () => ({
        currentTab: 'dashboard',
        activeCurriculumTabId: null,
        curProgramId: null, curSearch: '', curFilter: 0, curYear: 1, curLang: '', editingCurriculumSubjectId: null, copySourceId: '',

        tabTitles: {
            'dashboard': 'Dashboard General',
            'departments': 'Gestionare Departamente',
            'studyPrograms': 'Programe de Studii',
            'professors': 'Angajați / Profesori',
            'subjects': 'Gestionare Discipline',
            'curriculum': 'Gestionare Curriculum & Planuri',
            'groups': 'Grupe & Subgrupe',
            'assignments': 'Repartizare Sarcină Didactică',
            'import': 'Import date din Excel',
            'availability': 'Disponibilitate cadre didactice',
            'timetable': 'Orar',
            'rooms': 'Configurare săli',
            'qualifications': 'Calificări profesori',
            'workload': 'Model de calcul al normei'
        },

        // Date Nomenclatoare
        stats: {},
        departments: [],
        studyPrograms: [],
        subjects: [],
        professors: [],
        groups: [],
        curriculums: [],
        languages: [],
        searchResults: [],

        // Panou lateral (drawer) pentru adăugare / editare
        drawer: null,
        personSearch: '', personDept: '', editingEmployments: [],
        employmentTypes: [{ key: 'Titular', label: 'Titular' }, { key: 'InternalMultiJob', label: 'Cumul intern' }, { key: 'ExternalMultiJob', label: 'Cumul extern' }],
        toastMsg: '', toastKind: 'ok', _toastTimer: null,

        // Stări de Editare
        isEditingDepartment: false,
        editingDepartmentId: null,
        isEditingStudyProgram: false,
        editingStudyProgramId: null,
        isEditingPerson: false,
        editingPersonId: null,
        isEditingSubject: false,
        editingSubjectId: null,
        isEditingGroup: false,
        editingGroupId: null,
        // Import Excel
        importFile: null,
        importReport: null,
        importBusy: false,
        importError: '',

        // Calificări
        qual: {
            mode: (() => { try { return localStorage.getItem('qualMode') === 'subjects' ? 'subjects' : 'profs'; } catch (e) { return 'profs'; } })(),
            all: {}, loaded: false, state: '', error: '',
            profId: '', profSearch: '', profFilter: 'all', addSearch: '',
            subjectId: '', subjSearch: '', subjFilter: 'all', subjDept: '', profAddSearch: ''
        },

        // Model de calcul
        wl: {
            models: [], selectedId: '', detail: null, error: '', newYear: '2027-2028',
            norm: { position: '', min: 400, base: 450, max: 500 }, coef: { type: 0, value: 1 }
        },

        // Orar
        tt: {
            year: '2026-2027', semester: 1, limit: 20, busy: false, error: '', summary: null,
            slots: [], entries: [], rooms: [], viewBy: 'group', viewId: '', roomError: '',
            newRoom: { code: '', building: '', capacity: 30, type: 'Lecture', hasComputers: false }
        },

        // Disponibilitate (doleanțe de timp)
        dayNames: ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'],
        avail: {
            professorId: '', year: '2026-2027', loaded: false, busy: false, dirty: false, saved: false, error: '',
            slots: [], cells: {}, busy_: {}, maxDays: '', notes: '', commitments: [],
            newC: { day: 1, start: '08:00', end: '10:00', location: '' },
            text: '', parsing: false, parseSource: '', warnings: [], feasibility: []
        },

        isEditingCurriculum: false,
        editingCurriculumId: null,

        // Formulare
        searchQuery: '',
        selectedPerson: null,
        isExistingPerson: false,

        departmentForm: { code: '', name: '', description: '' },
        studyProgramForm: { code: '', name: '', degreeLevel: 'Licență', durationYears: 3, departmentId: '', officialCode: '', ects: 0, domain: '', awardedTitle: '' },

        personForm: {
            firstName: '', lastName: '', patronymic: '', email: '', phone: '',
            academicTitle: '', academicDegree: '', departmentId: '',
            employmentType: 'Titular', position: 'Asistent universitar', teachingLoad: 1.0
        },

        subjectForm: { code: '', name: '', credits: 5, totalHours: 120, description: '', departmentId: '' },
        subjectSearch: '', subjectDeptFilter: '', groupDeptFilter: '',

        curriculumForm: {
            studyProgramId: '',
            version: 'Plan 2026',
            isActive: true,
            studyForm: 0, approvalYear: '', revision: '', appliesFromEntryYear: '', appliesToEntryYear: '', sourceUrl: ''
        },

        curriculumSubjectForm: {
            curriculumId: '',
            subjectId: '',
            languageId: '',
            yearOfStudy: 1,
            semester: 1,
            lectureHours: 30,
            seminarHours: 15,
            labHours: 15
        },

        groupForm: {
            code: '',
            studyProgramId: '',
            curriculumId: '',
            yearOfStudy: 1,
            languageId: '',
            studentCount: 20,
            departmentId: ''
        },

        // ===== Repartizare sarcină didactică: pe grupe / pe profesori =====
        asg: {
            mode: (() => { try { return localStorage.getItem('asgMode') === 'profs' ? 'profs' : 'groups'; } catch (e) { return 'groups'; } })(),
            year: '2026-2027', semester: 1,
            groupId: '', profId: '', groupSearch: '', profSearch: '', profFilter: 'all',
            list: [], quals: {}, summary: null, needs: [], stats: {},
            pickKey: '', pickHours: '',
            form: { subjectId: '', groupId: '', type: 0, hours: '' },
            check: null, error: '', busy: false, loaded: false
        },

        // ===== Calificări: pe profesor / pe disciplină (salvare automată) =====
        qualCode(langId) { const l = this.languages.find(x => x.id === langId); return l ? l.code : ''; },
        qualOf(id) { return this.qual.all[id] || { subjectIds: [], languageIds: [] }; },
        async qualOpen() {
            const q = this.qual; q.error = '';
            try {
                const res = await fetch(`${API_BASE_URL}/qualifications`);
                const data = await res.json();
                q.all = Object.fromEntries((Array.isArray(data) ? data : []).map(x => [x.professorId, { subjectIds: x.subjectIds, languageIds: x.languageIds }]));
                q.loaded = true;
            } catch (e) { q.error = 'Nu s-au putut încărca calificările.'; }
            this.qualEnsureSelection();
        },
        qualEnsureSelection() {
            const q = this.qual;
            if (!this.professors.some(p => p.id === q.profId)) { const f = this.qualProfList[0]; q.profId = f ? f.id : ''; }
            if (!this.subjects.some(s => s.id === q.subjectId)) { const f = this.qualSubjectList[0]; q.subjectId = f ? f.id : ''; }
        },
        qualSetMode(m) {
            this.qual.mode = m; this.qual.error = '';
            try { localStorage.setItem('qualMode', m); } catch (e) { }
        },
        qualOpenProf(id) { this.qual.profId = id; this.qual.addSearch = ''; this.qualSetMode('profs'); },
        qualOpenSubject(id) { this.qual.subjectId = id; this.qual.profAddSearch = ''; this.qualSetMode('subjects'); },
        // Salvează imediat lista completă a profesorului; schimbarea apare pe loc, iar la eroare se anulează
        qualSave(profId, subjectIds, languageIds) {
            const q = this.qual, prev = this.qualOf(profId);
            q.all = { ...q.all, [profId]: { subjectIds, languageIds } };
            q.state = 'saving'; q.error = '';
            this._qualChain = (this._qualChain || Promise.resolve()).then(async () => {
                try {
                    const res = await fetch(`${API_BASE_URL}/professors/${profId}/qualifications`, {
                        method: 'PUT', headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ subjectIds, languageIds })
                    });
                    if (!res.ok) { let m = ''; try { m = (await res.json()).error; } catch (e) { } throw new Error(m || 'Salvarea a eșuat.'); }
                    q.state = 'saved';
                } catch (e) {
                    q.all = { ...q.all, [profId]: prev }; q.state = ''; q.error = e.message;
                }
            });
            return this._qualChain;
        },
        qualStatus(id) {
            const x = this.qualOf(id), s = x.subjectIds.length, l = x.languageIds.length;
            if (s && l) return { key: 'ok', label: 'complet', cls: 'bg-emerald-100 text-emerald-800' };
            if (s) return { key: 'nolang', label: 'lipsește limba', cls: 'bg-amber-100 text-amber-800' };
            if (l) return { key: 'nosub', label: 'fără discipline', cls: 'bg-amber-100 text-amber-800' };
            return { key: 'none', label: 'necalificat', cls: 'bg-slate-100 text-slate-600' };
        },
        // ---- pe profesor ----
        get qualProfCounts() {
            let incomplete = 0, none = 0;
            for (const p of this.professors) { const k = this.qualStatus(p.id).key; if (k === 'none') none++; else if (k !== 'ok') incomplete++; }
            return { all: this.professors.length, incomplete, none };
        },
        get qualProfList() {
            const q = this.qual, s = q.profSearch.trim().toLowerCase(), f = q.profFilter;
            return this.professors.map(p => {
                const st = this.qualStatus(p.id), x = this.qualOf(p.id);
                const codes = x.languageIds.map(i => this.qualCode(i)).filter(Boolean).join(', ');
                return { id: p.id, name: p.fullName, initials: this.asgInitials(p), role: this.asgRole(p), status: st,
                    sub: x.subjectIds.length ? `${x.subjectIds.length} discipline${codes ? ' · ' + codes : ''}` : 'nicio calificare' };
            }).filter(p => (!s || p.name.toLowerCase().includes(s))
                && (f === 'all' || (f === 'none' ? p.status.key === 'none' : p.status.key !== 'none' && p.status.key !== 'ok')))
              .sort((a, b) => (b.status.key !== 'none') - (a.status.key !== 'none') || a.name.localeCompare(b.name, 'ro'));
        },
        get qualProf() { return this.professors.find(p => p.id === this.qual.profId) || null; },
        get qualProfInfo() {
            const p = this.qualProf; if (!p) return null;
            const st = this.qualStatus(p.id), x = this.qualOf(p.id);
            return { initials: this.asgInitials(p), name: p.fullName, role: this.asgRole(p), status: st, nSubjects: x.subjectIds.length, nLangs: x.languageIds.length };
        },
        get qualProfLangs() {
            const x = this.qualOf(this.qual.profId);
            return this.languages.map(l => ({ id: l.id, code: l.code, name: l.name, on: x.languageIds.includes(l.id) }));
        },
        get qualProfSubjects() {
            const x = this.qualOf(this.qual.profId);
            return x.subjectIds.map(id => this.subjects.find(s => s.id === id)).filter(Boolean)
                .sort((a, b) => a.name.localeCompare(b.name, 'ro'));
        },
        get qualAddMatches() {
            const t = this.qual.addSearch.trim().toLowerCase(); if (!t) return [];
            const have = this.qualOf(this.qual.profId).subjectIds;
            return this.subjects.filter(s => !have.includes(s.id) && (s.name.toLowerCase().includes(t) || (s.code || '').toLowerCase().includes(t)))
                .sort((a, b) => a.name.localeCompare(b.name, 'ro')).slice(0, 8);
        },
        // discipline la care predau colegii din același departament
        get qualSuggestions() {
            const p = this.qualProf; if (!p) return [];
            const depts = new Set((p.employments || []).filter(e => e.active).map(e => e.departmentId));
            const have = this.qualOf(p.id).subjectIds, freq = new Map();
            for (const c of this.professors) {
                if (c.id === p.id || !(c.employments || []).some(e => e.active && depts.has(e.departmentId))) continue;
                for (const sid of this.qualOf(c.id).subjectIds) if (!have.includes(sid)) freq.set(sid, (freq.get(sid) || 0) + 1);
            }
            const own = this.subjects.filter(s => s.departmentId && depts.has(s.departmentId) && !have.includes(s.id));
            const rest = [...freq.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => this.subjects.find(s => s.id === id)).filter(Boolean);
            const seen = new Set(), out = [];
            for (const s of [...own, ...rest]) if (!seen.has(s.id)) { seen.add(s.id); out.push(s); }
            return out.slice(0, 8);
        },
        qualToggleLang(langId) {
            const x = this.qualOf(this.qual.profId);
            this.qualSave(this.qual.profId, x.subjectIds, x.languageIds.includes(langId) ? x.languageIds.filter(i => i !== langId) : [...x.languageIds, langId]);
        },
        qualAddSubject(sid) {
            const x = this.qualOf(this.qual.profId);
            if (!x.subjectIds.includes(sid)) this.qualSave(this.qual.profId, [...x.subjectIds, sid], x.languageIds);
            this.qual.addSearch = '';
        },
        qualRemoveSubject(sid) {
            const x = this.qualOf(this.qual.profId);
            this.qualSave(this.qual.profId, x.subjectIds.filter(i => i !== sid), x.languageIds);
        },
        // ---- pe disciplină ----
        get qualSubjectCounts() {
            const m = new Map();
            for (const x of Object.values(this.qual.all)) for (const sid of x.subjectIds) m.set(sid, (m.get(sid) || 0) + 1);
            return m;
        },
        get qualSubjectFilterCounts() {
            const m = this.qualSubjectCounts, covered = this.subjects.filter(s => m.has(s.id)).length;
            return { all: this.subjects.length, none: this.subjects.length - covered, covered };
        },
        get qualSubjectList() {
            const q = this.qual, s = q.subjSearch.trim().toLowerCase(), f = q.subjFilter, m = this.qualSubjectCounts, dp = q.subjDept;
            return this.subjects.filter(x => (!dp || (dp === 'none' ? !x.departmentId : x.departmentId === dp)) && (!s || x.name.toLowerCase().includes(s) || (x.code || '').toLowerCase().includes(s))
                && (f === 'all' || (f === 'none' ? !m.has(x.id) : m.has(x.id))))
                .map(x => ({ id: x.id, name: x.name, code: x.code, dept: x.departmentCode || '', count: m.get(x.id) || 0 }))
                .sort((a, b) => a.name.localeCompare(b.name, 'ro'));
        },
        get qualSubject() { return this.subjects.find(s => s.id === this.qual.subjectId) || null; },
        _qualProfRow(p) {
            const x = this.qualOf(p.id);
            return { id: p.id, name: p.fullName, initials: this.asgInitials(p), role: this.asgRole(p),
                langs: x.languageIds.map(i => this.qualCode(i)).filter(Boolean).join(' · '), noLang: x.languageIds.length === 0 };
        },
        get qualIn() {
            const sid = this.qual.subjectId;
            return this.professors.filter(p => this.qualOf(p.id).subjectIds.includes(sid)).map(p => this._qualProfRow(p))
                .sort((a, b) => a.name.localeCompare(b.name, 'ro'));
        },
        get qualOut() {
            const sid = this.qual.subjectId, t = this.qual.profAddSearch.trim().toLowerCase();
            return this.professors.filter(p => !this.qualOf(p.id).subjectIds.includes(sid) && (!t || p.fullName.toLowerCase().includes(t)))
                .map(p => this._qualProfRow(p))
                .sort((a, b) => a.noLang - b.noLang || a.name.localeCompare(b.name, 'ro'));
        },
        qualToggleProfForSubject(profId, add) {
            const x = this.qualOf(profId), sid = this.qual.subjectId;
            this.qualSave(profId, add ? [...x.subjectIds, sid] : x.subjectIds.filter(i => i !== sid), x.languageIds);
        },

        // ===== Model de calcul =====
        wlIsDraft() { const s = this.wl.detail && this.wl.detail.status; return s === 0 || s === 'Draft'; },
        wlIsActive() { const s = this.wl.detail && this.wl.detail.status; return s === 1 || s === 'Active'; },
        wlPositions() { return [...new Set(this.professors.flatMap(p => (p.employments || []).map(e => e.position)).filter(Boolean))].sort(); },
        async wlCall(path, method, body) {
            this.wl.error = '';
            const res = await fetch(`${API_BASE_URL}${path}`, {
                method, headers: { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body)
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) { this.wl.error = data.error || 'Operația a eșuat.'; return null; }
            return data;
        },
        async loadWorkloadModels() {
            const res = await fetch(`${API_BASE_URL}/workload-models`);
            this.wl.models = res.ok ? await res.json() : [];
            if (this.wl.selectedId) await this.selectWorkloadModel(this.wl.selectedId);
        },
        async selectWorkloadModel(id) {
            this.wl.selectedId = id;
            const res = await fetch(`${API_BASE_URL}/workload-models/${id}`);
            this.wl.detail = res.ok ? await res.json() : null;
        },
        async createWorkloadModel() {
            const m = await this.wlCall('/workload-models', 'POST', { academicYear: this.wl.newYear });
            if (m) { await this.loadWorkloadModels(); await this.selectWorkloadModel(m.id); }
        },
        async cloneWorkloadModel() {
            const m = await this.wlCall(`/workload-models/${this.wl.selectedId}/clone`, 'POST', { academicYear: this.wl.newYear });
            if (m) { await this.loadWorkloadModels(); await this.selectWorkloadModel(m.id); }
        },
        async addWorkloadNorm() {
            const n = this.wl.norm;
            const r = await this.wlCall(`/workload-models/${this.wl.selectedId}/norms`, 'POST',
                { position: n.position, minHours: Number(n.min), baseNormHours: Number(n.base), maxHours: Number(n.max) });
            if (r) { n.position = ''; this.drawer = null; this.notify('Norma a fost adăugată.'); await this.selectWorkloadModel(this.wl.selectedId); }
        },
        async addWorkloadCoefficient() {
            const c = this.wl.coef;
            const r = await this.wlCall(`/workload-models/${this.wl.selectedId}/coefficients`, 'POST',
                { activityType: Number(c.type), coefficient: Number(c.value) });
            if (r) { this.drawer = null; this.notify('Coeficientul a fost salvat.'); await this.selectWorkloadModel(this.wl.selectedId); }
        },
        async activateWorkloadModel() {
            if (await this.wlCall(`/workload-models/${this.wl.selectedId}/activate`, 'POST')) await this.loadWorkloadModels();
        },
        async archiveWorkloadModel() {
            if (await this.wlCall(`/workload-models/${this.wl.selectedId}/archive`, 'POST')) await this.loadWorkloadModels();
        },

        // ===== Orar =====
        // PDF pentru vizualizarea curentă: o singură grupă / un profesor / o sală dacă e aleasă, altfel toate de acel tip
        ttPdfUrl() {
            const t = this.tt;
            return `/api/timetable/export/pdf?academicYear=${encodeURIComponent(t.year)}&semester=${t.semester}&view=${t.viewBy}` + (t.viewId ? `&id=${t.viewId}` : '');
        },
        ttSlots() { return this.tt.slots.filter(s => !s.isLunchBreak); },
        ttAt(day, slot) { return this.tt.entries.filter(e => e.day === day && e.slot === slot); },
        ttViewOptions() {
            if (this.tt.viewBy === 'group') return this.groups.map(g => ({ id: g.id, label: g.code }));
            if (this.tt.viewBy === 'professor') return this.professors.map(p => ({ id: p.id, label: p.fullName }));
            return this.tt.rooms.map(r => ({ id: r.id, label: r.building + ' · ' + r.code }));
        },

        async loadTimetable() {
            const t = this.tt;
            t.error = '';
            try {
                const [slots, rooms] = await Promise.all([
                    fetch(`${API_BASE_URL}/time-slots`).then(r => r.json()),
                    fetch(`${API_BASE_URL}/rooms`).then(r => r.json())
                ]);
                t.slots = slots; t.rooms = rooms;
                const res = await fetch(`${API_BASE_URL}/timetable/summary?academicYear=${encodeURIComponent(t.year)}&semester=${t.semester}`);
                t.summary = res.ok ? await res.json() : null;
                await this.loadTimetableEntries();
            } catch (e) { t.error = 'Nu s-a putut încărca orarul.'; }
        },

        async loadTimetableEntries() {
            const t = this.tt;
            if (!t.summary) { t.entries = []; return; }
            const key = { group: 'groupId', professor: 'professorId', room: 'roomId' }[t.viewBy];
            const q = `academicYear=${encodeURIComponent(t.year)}&semester=${t.semester}` + (t.viewId ? `&${key}=${t.viewId}` : '');
            const res = await fetch(`${API_BASE_URL}/timetable?${q}`);
            t.entries = res.ok ? await res.json() : [];
        },

        async generateTimetable() {
            const t = this.tt;
            t.busy = true; t.error = '';
            try {
                const res = await fetch(`${API_BASE_URL}/timetable/generate`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ academicYear: t.year, semester: t.semester, timeLimitSeconds: t.limit })
                });
                const data = await res.json();
                if (!res.ok) { t.error = data.error || 'Generarea a eșuat.'; return; }
                t.summary = data;
                await this.loadTimetableEntries();
            } catch (e) { t.error = 'Nu s-a putut contacta serverul.'; }
            finally { t.busy = false; }
        },

        async loadRooms() {
            try { this.tt.rooms = await fetch(`${API_BASE_URL}/rooms`).then(r => r.json()); }
            catch (e) { this.tt.roomError = 'Nu s-au putut încărca sălile.'; }
        },

        async addRoom() {
            const t = this.tt; t.roomError = '';
            const res = await fetch(`${API_BASE_URL}/rooms`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...t.newRoom, capacity: Number(t.newRoom.capacity) })
            });
            const data = await res.json();
            if (!res.ok) { t.roomError = data.error || 'Nu s-a putut adăuga sala.'; return; }
            t.newRoom.code = '';
            this.drawer = null;
            this.notify('Sala a fost adăugată.');
            t.rooms = await fetch(`${API_BASE_URL}/rooms`).then(r => r.json());
        },

        async toggleRoom(room) {
            await fetch(`${API_BASE_URL}/rooms/${room.id}/active`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(!room.active)
            });
            this.tt.rooms = await fetch(`${API_BASE_URL}/rooms`).then(r => r.json());
        },

        async deleteRoom(room) {
            this.tt.roomError = '';
            const res = await fetch(`${API_BASE_URL}/rooms/${room.id}`, { method: 'DELETE' });
            if (!res.ok) { const d = await res.json(); this.tt.roomError = d.error || 'Nu s-a putut șterge sala.'; return; }
            this.tt.rooms = await fetch(`${API_BASE_URL}/rooms`).then(r => r.json());
        },

        // ===== Disponibilitate =====
        availSlots() { return this.avail.slots.filter(s => !s.isLunchBreak); },
        cellKey(d, s) { return d + '-' + s; },
        isBusy(d, s) { return !!this.avail.busy_[this.cellKey(d, s)]; },
        markDirty() { this.avail.dirty = true; this.avail.saved = false; },

        cellClass(d, s) {
            if (this.isBusy(d, s)) return 'bg-slate-300 cursor-not-allowed';
            const st = this.avail.cells[this.cellKey(d, s)];
            if (st === 'Blocked') return 'bg-red-200 text-red-700 hover:bg-red-300';
            if (st === 'Avoid') return 'bg-amber-200 text-amber-700 hover:bg-amber-300';
            if (st === 'Preferred') return 'bg-emerald-200 text-emerald-700 hover:bg-emerald-300';
            return 'bg-white border hover:bg-slate-100 text-slate-300';
        },
        cellIcon(d, s) {
            if (this.isBusy(d, s)) return '⛔';
            return { Blocked: '✕', Avoid: '~', Preferred: '✓' }[this.avail.cells[this.cellKey(d, s)]] || '';
        },
        cycleCell(d, s) {
            if (this.isBusy(d, s)) return;
            const k = this.cellKey(d, s);
            const next = { undefined: 'Blocked', Blocked: 'Avoid', Avoid: 'Preferred', Preferred: undefined }[this.avail.cells[k]];
            const cells = { ...this.avail.cells };
            if (next) cells[k] = next; else delete cells[k];
            this.avail.cells = cells;
            this.markDirty();
        },

        async loadAvailability() {
            const a = this.avail;
            a.error = ''; a.loaded = false; a.warnings = []; a.parseSource = ''; a.feasibility = [];
            if (!a.professorId) return;
            try {
                const res = await fetch(`${API_BASE_URL}/professors/${a.professorId}/availability?academicYear=${encodeURIComponent(a.year)}`);
                const data = await res.json();
                if (!res.ok) { a.error = data.error || 'Nu s-a putut încărca disponibilitatea.'; return; }
                a.slots = data.slots;
                const cells = {};
                data.availability.blocks.forEach(b => cells[this.cellKey(b.day, b.slot)] = b.state);
                a.cells = cells;
                const busy = {};
                data.externallyBusy.forEach(b => busy[this.cellKey(b.day, b.slot)] = true);
                a.busy_ = busy;
                a.maxDays = data.availability.maxTeachingDays ?? '';
                a.notes = data.availability.notes || '';
                a.commitments = data.availability.commitments;
                a.dirty = false; a.saved = false; a.loaded = true;
                await this.loadFeasibility();
            } catch (e) { a.error = 'Nu s-a putut contacta serverul.'; }
        },

        async loadFeasibility() {
            const a = this.avail;
            const res = await fetch(`${API_BASE_URL}/professors/${a.professorId}/availability/feasibility?academicYear=${encodeURIComponent(a.year)}`);
            a.feasibility = res.ok ? await res.json() : [];
        },

        addCommitment() {
            const a = this.avail, c = a.newC;
            if (!c.start || !c.end || c.end <= c.start) { a.error = 'Ora de sfârșit trebuie să fie după ora de început.'; return; }
            a.error = '';
            a.commitments.push({ day: Number(c.day), start: c.start, end: c.end, location: c.location.trim() });
            // celulele acoperite devin „ocupat extern” după salvare; până atunci marchez local
            this.availSlots().forEach(s => {
                if (c.start < s.end && c.end > s.start) this.avail.busy_[this.cellKey(Number(c.day), s.slot)] = true;
            });
            c.location = '';
            this.markDirty();
        },

        async saveAvailability() {
            const a = this.avail;
            a.busy = true; a.error = '';
            try {
                const blocks = Object.entries(a.cells).map(([k, state]) => {
                    const [day, slot] = k.split('-').map(Number);
                    return { day, slot, state };
                });
                const res = await fetch(`${API_BASE_URL}/professors/${a.professorId}/availability`, {
                    method: 'PUT', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        academicYear: a.year, maxTeachingDays: a.maxDays === '' ? null : Number(a.maxDays),
                        notes: a.notes, blocks, commitments: a.commitments
                    })
                });
                const data = await res.json();
                if (!res.ok) { a.error = data.error || 'Salvarea a eșuat.'; return; }
                a.dirty = false; a.saved = true;
                await this.loadAvailability();
                a.saved = true;
            } catch (e) { a.error = 'Nu s-a putut contacta serverul.'; }
            finally { a.busy = false; }
        },

        async parseAvailabilityText() {
            const a = this.avail;
            a.parsing = true; a.error = ''; a.warnings = [];
            try {
                const res = await fetch(`${API_BASE_URL}/professors/${a.professorId}/availability/parse`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: a.text })
                });
                const data = await res.json();
                if (!res.ok) { a.error = data.error || 'Interpretarea a eșuat.'; return; }
                // propunerea înlocuiește marcajele; celulele ocupate extern rămân blocate de angajamente
                const cells = {};
                data.blocks.forEach(b => { if (!this.isBusy(b.day, b.slot)) cells[this.cellKey(b.day, b.slot)] = b.state; });
                a.cells = cells;
                if (data.maxTeachingDays) a.maxDays = data.maxTeachingDays;
                a.warnings = data.warnings;
                a.parseSource = data.source;
                this.markDirty();
            } catch (e) { a.error = 'Nu s-a putut contacta serverul.'; }
            finally { a.parsing = false; }
        },

        onImportFile(event) {
            this.importFile = event.target.files[0] || null;
            this.importReport = null;
            this.importError = '';
            if (this.importFile) this.runImport('preview');
        },

        async runImport(mode) {
            if (!this.importFile) return;
            this.importBusy = true;
            this.importError = '';
            try {
                const form = new FormData();
                form.append('file', this.importFile);
                const res = await fetch(`${API_BASE_URL}/import/${mode}`, { method: 'POST', body: form });
                const data = await res.json();
                if (!res.ok) { this.importError = data.error || 'Importul a eșuat.'; this.importReport = null; return; }
                this.importReport = data;
                if (data.committed) await this.loadAllData();
            } catch (e) {
                this.importError = 'Nu s-a putut contacta serverul.';
            } finally {
                this.importBusy = false;
            }
        },

        resetImport() {
            this.importFile = null;
            this.importReport = null;
            this.importError = '';
            if (this.$refs.importInput) this.$refs.importInput.value = '';
        },

        async init() {
            this.$watch('currentTab', t => { if (t === 'assignments') this.asgOpen(); if (t === 'qualifications') this.qualOpen(); });
            await this.loadAllData();
        },

        async loadAllData() {
            await Promise.all([
                this.loadDashboard(),
                this.loadDepartments(),
                this.loadStudyPrograms(),
                this.loadProfessors(),
                this.loadSubjects(),
                this.loadCurriculums(),
                this.loadGroups(),
                this.loadLanguages()
            ]);
            this.initCurriculumSelection();
        },

        async loadDashboard() { try { this.stats = await ApiService.getDashboardStats(); } catch (e) { console.error(e); } },
        async loadDepartments() { try { this.departments = await ApiService.getDepartments(); } catch (e) { console.error(e); } },
        async loadStudyPrograms() { try { this.studyPrograms = await ApiService.getStudyPrograms(); } catch (e) { console.error(e); } },
        async loadProfessors() { try { this.professors = await ApiService.getProfessors(); } catch (e) { console.error(e); } },
        async loadSubjects() { try { this.subjects = await ApiService.getSubjects(); } catch (e) { console.error(e); } },
        async loadCurriculums() { try { this.curriculums = await ApiService.getCurriculums(); } catch (e) { console.error(e); } },
        async loadGroups() { try { this.groups = await ApiService.getGroups(); } catch (e) { console.error(e); } },
        async loadLanguages() { try { this.languages = await ApiService.getLanguages(); } catch (e) { console.error(e); } },

        // Grouping Curriculums by Group/Year for Tabs
        get curriculumTabs() {
            return this.curriculums.map(c => {
                const sp = this.studyPrograms.find(p => p.id === c.studyProgramId);
                const relatedGroups = this.groups.filter(g => g.curriculumId === c.id);
                const groupCodes = relatedGroups.length > 0 ? relatedGroups.map(g => g.code).join(', ') : (sp ? sp.code : 'N/A');
                return {
                    id: c.id,
                    studyProgramId: c.studyProgramId,
                    title: `${groupCodes} — An ${c.version}`,
                    version: c.version,
                    studyProgramName: sp ? sp.name : '',
                    subjects: c.subjects || []
                };
            });
        },

        // === CURRICULUM: program → versiune → an → semestru ===
        curVersionsOf(programId) {
            return this.curriculums.filter(c => c.studyProgramId === programId).sort((a, b) =>
                (b.isActive - a.isActive) || ((b.approvalYear || 0) - (a.approvalYear || 0)) ||
                String(b.revision || '').localeCompare(String(a.revision || '')) || ((a.studyForm || 0) - (b.studyForm || 0)));
        },
        studyFormName(f) { return ['zi', 'frecvență redusă', 'dual'][f || 0] || 'zi'; },
        curVersionLabel(c) {
            return c.version + ' · ' + this.studyFormName(c.studyForm) + (c.isActive ? '' : ' · inactiv');
        },
        curAppliesText(c) {
            if (!c || !c.appliesFromEntryYear) return '';
            const a = c.appliesFromEntryYear, b = c.appliesToEntryYear;
            return !b ? 'admiși din ' + a : (a === b ? 'admiși în ' + a : 'admiși ' + a + '–' + b);
        },
        curProgramDeptCode(sp) {
            const d = this.departments.find(x => x.id === (sp && sp.departmentId));
            return d ? d.code : '';
        },
        curProgramGroups(programId) {
            const ids = this.curriculums.filter(c => c.studyProgramId === programId).map(c => c.id);
            return this.groups.filter(g => ids.includes(g.curriculumId)).length;
        },
        get curAllPrograms() {
            return this.studyPrograms.map(sp => {
                const vs = this.curVersionsOf(sp.id);
                const n = Math.max(0, ...vs.map(v => new Set((v.subjects || []).map(s => s.subjectId)).size));
                return { id: sp.id, code: sp.code, name: sp.name, level: sp.degreeLevel, groups: this.curProgramGroups(sp.id), n, hasPlan: n > 0 };
            });
        },
        get curPrograms() {
            const q = (this.curSearch || '').trim().toLowerCase();
            return this.curAllPrograms
                .filter(p => !q || (p.code + ' ' + p.name).toLowerCase().includes(q))
                .filter(p => this.curFilter === 0 || (this.curFilter === 1 ? p.hasPlan : !p.hasPlan))
                .sort((a, b) => (b.hasPlan - a.hasPlan) || (b.groups - a.groups) || a.code.localeCompare(b.code));
        },
        get curFilterTabs() {
            const all = this.curAllPrograms;
            return [
                { label: 'Toate', n: all.length },
                { label: 'Cu plan', n: all.filter(p => p.hasPlan).length },
                { label: 'De completat', n: all.filter(p => !p.hasPlan).length }
            ];
        },
        get curSelProgram() { return this.studyPrograms.find(p => p.id === this.curProgramId) || null; },
        get curVersions() { return this.curProgramId ? this.curVersionsOf(this.curProgramId) : []; },
        get curActive() { return this.curriculums.find(c => c.id === this.activeCurriculumTabId) || null; },
        get curAllSubjects() { return this.curActive ? (this.curActive.subjects || []) : []; },
        // limba planului: fiecare limbă are propriul set de discipline (grupele rusești urmează planul RU)
        get curLangs() {
            const order = ['RO', 'RU', 'EN', 'FR'];
            return [...this.languages].sort((a, b) => order.indexOf(a.code) - order.indexOf(b.code))
                .map(l => ({ id: l.id, code: l.code, name: l.name, n: this.curAllSubjects.filter(s => s.languageId === l.id).length }));
        },
        get curLangEff() {
            const ls = this.curLangs;
            const chosen = ls.find(l => l.id === this.curLang);
            if (chosen) return chosen;
            return ls.find(l => l.n > 0) || ls[0] || null;
        },
        get curSubjects() { const l = this.curLangEff; return l ? this.curAllSubjects.filter(s => s.languageId === l.id) : this.curAllSubjects; },
        get curHasPlan() { return this.curAllSubjects.length > 0; },
        get curLangCopySource() { const l = this.curLangEff; return l && l.n === 0 ? this.curLangs.find(x => x.n > 0) || null : null; },
        async curCopyLang() {
            const from = this.curLangCopySource, to = this.curLangEff;
            if (!from || !to || !this.activeCurriculumTabId) return;
            const rows = this.curAllSubjects.filter(s => s.languageId === from.id);
            try {
                for (const s of rows) {
                    await ApiService.addSubjectToCurriculum(this.activeCurriculumTabId, {
                        subjectId: s.subjectId, languageId: to.id, yearOfStudy: s.yearOfStudy, semester: s.semester,
                        lectureHours: s.lectureHours, seminarHours: s.seminarHours, labHours: s.labHours });
                }
                this.notify('Planul ' + from.code + ' a fost copiat în ' + to.code + ' (' + rows.length + ' discipline).');
                await this.loadCurriculums();
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },
        get curGroupsCount() { return this.curProgramId ? this.curProgramGroups(this.curProgramId) : 0; },
        get curTotalHours() { return this.curSubjects.reduce((a, s) => a + s.lectureHours + s.seminarHours + s.labHours, 0); },
        get curYearTabs() {
            const maxYear = Math.max(this.curSelProgram ? this.curSelProgram.durationYears || 0 : 0, ...this.curSubjects.map(s => s.yearOfStudy), 1);
            return Array.from({ length: maxYear }, (_, i) => ({ year: i + 1, n: this.curSubjects.filter(s => s.yearOfStudy === i + 1).length }));
        },
        get curSemesters() {
            return [1, 2].map(no => {
                const rows = this.curSubjects.filter(s => s.yearOfStudy === this.curYear && s.semester === no)
                    .map(s => ({ ...s, total: s.lectureHours + s.seminarHours + s.labHours }));
                return { no, rows, total: rows.reduce((a, r) => a + r.total, 0) };
            });
        },
        get curCopySources() {
            return this.curriculums.filter(c => c.id !== this.activeCurriculumTabId && (c.subjects || []).length > 0).map(c => {
                const sp = this.studyPrograms.find(p => p.id === c.studyProgramId);
                return { id: c.id, label: (sp ? sp.code + ' · ' + sp.name : 'Program') + ' · ' + this.curVersionLabel(c) + ' (' + c.subjects.length + ' discipline)' };
            });
        },
        curriculumLabel(c) {
            const sp = this.studyPrograms.find(p => p.id === c.studyProgramId);
            return (sp ? sp.code + ' · ' + sp.name : 'Program') + ' · ' + this.curVersionLabel(c);
        },
        initCurriculumSelection() {
            if (this.curProgramId || this.studyPrograms.length === 0) return;
            const first = this.curPrograms[0];
            if (first) this.selectCurProgram(first.id);
        },
        selectCurProgram(id) {
            this.curProgramId = id;
            const vs = this.curVersionsOf(id);
            const latest = vs.find(v => (v.subjects || []).length) || vs[0];
            this.activeCurriculumTabId = latest ? latest.id : null;
            this.curYear = 1;
            this.copySourceId = '';
        },
        selectCurVersion(id) { this.activeCurriculumTabId = id; this.curYear = 1; this.copySourceId = ''; },
        newCurriculumVersion() {
            this.openDrawer('curriculum');
            this.curriculumForm.studyProgramId = this.curProgramId || '';
        },
        editCurrentCurriculum() {
            const c = this.curActive;
            if (c) this.editCurriculum(c);
        },
        editCurriculumSubject(cs) {
            this.editingCurriculumSubjectId = cs.id;
            this.curriculumSubjectForm = {
                curriculumId: this.activeCurriculumTabId, subjectId: cs.subjectId, languageId: cs.languageId,
                yearOfStudy: cs.yearOfStudy, semester: cs.semester,
                lectureHours: cs.lectureHours, seminarHours: cs.seminarHours, labHours: cs.labHours
            };
            this.drawer = 'curriculumSubject';
        },
        async removeCurriculumSubject(cs) {
            if (!confirm('Elimini „' + (cs.subjectName || 'disciplina') + '” din acest plan?')) return;
            try {
                await ApiService.deleteCurriculumSubject(this.activeCurriculumTabId, cs.id);
                this.notify('Disciplina a fost eliminată din plan.');
                await this.loadCurriculums();
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },
        async copyCurriculumPlanFromSource() {
            if (!this.copySourceId || !this.activeCurriculumTabId) { this.notify('Selectați planul de la care copiați.'); return; }
            try {
                const r = await ApiService.copyCurriculumPlan(this.activeCurriculumTabId, this.copySourceId);
                this.notify('Au fost copiate ' + r.copied + ' discipline. Ajustează-le acum după nevoie.');
                this.copySourceId = '';
                await this.loadCurriculums();
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },

        get filteredCurriculums() {
            const keep = c => c.isActive || c.id === this.groupForm.curriculumId;
            if (!this.groupForm.studyProgramId) return this.curriculums.filter(keep);
            return this.curriculums.filter(c => c.studyProgramId === this.groupForm.studyProgramId && keep(c));
        },

        // === PROGRAME DE STUDII (CREATE / EDIT) ===
        editStudyProgram(sp) {
            this.isEditingStudyProgram = true;
            this.drawer = 'studyProgram';
            this.editingStudyProgramId = sp.id;
            this.studyProgramForm = { code: sp.code, name: sp.name, degreeLevel: sp.degreeLevel, durationYears: sp.durationYears, departmentId: sp.departmentId || '', officialCode: sp.officialCode || '', ects: sp.ects || 0, domain: sp.domain || '', awardedTitle: sp.awardedTitle || '' };
        },
        cancelStudyProgramEdit() {
            this.isEditingStudyProgram = false;
            this.drawer = null;
            this.editingStudyProgramId = null;
            this.studyProgramForm = { code: '', name: '', degreeLevel: 'Licență', durationYears: 3, departmentId: '', officialCode: '', ects: 0, domain: '', awardedTitle: '' };
        },
        async submitStudyProgram() {
            try {
                if (!this.studyProgramForm.code || !this.studyProgramForm.name) {
                    this.notify('Codul și numele programului sunt obligatorii.'); return;
                }
                const payload = {
                    ...this.studyProgramForm,
                    durationYears: parseInt(this.studyProgramForm.durationYears),
                    ects: parseInt(this.studyProgramForm.ects) || 0,
                    departmentId: this.studyProgramForm.departmentId || null
                };
                if (this.isEditingStudyProgram) {
                    await ApiService.updateStudyProgram(this.editingStudyProgramId, payload);
                    this.notify('Programul de studii a fost actualizat!');
                } else {
                    await ApiService.createStudyProgram(payload);
                    this.notify('Program de studii adăugat!');
                }
                this.cancelStudyProgramEdit();
                await this.loadStudyPrograms();
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },

        // === DEPARTAMENTE (CREATE / EDIT) ===
        editDepartment(dept) {
            this.isEditingDepartment = true;
            this.drawer = 'department';
            this.editingDepartmentId = dept.id;
            this.departmentForm = { code: dept.code, name: dept.name, description: dept.description || '' };
        },
        cancelDepartmentEdit() {
            this.isEditingDepartment = false;
            this.drawer = null;
            this.editingDepartmentId = null;
            this.departmentForm = { code: '', name: '', description: '' };
        },
        async submitDepartment() {
            try {
                if (!this.departmentForm.name || !this.departmentForm.code) {
                    this.notify('Codul și numele sunt obligatorii.'); return;
                }
                if (this.isEditingDepartment) {
                    await ApiService.updateDepartment(this.editingDepartmentId, this.departmentForm);
                    this.notify('Departament actualizat!');
                } else {
                    await ApiService.createDepartment(this.departmentForm);
                    this.notify('Departament adăugat!');
                }
                this.cancelDepartmentEdit();
                await this.loadDepartments();
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },

        // === PROFESORI / PERSOANE (CREATE / EDIT) ===
        editPerson(prof) {
            this.isEditingPerson = true;
            this.drawer = 'person';
            this.editingPersonId = prof.personId;
            const all = prof.employments || [];
            this.editingEmployments = all.filter(e => e.active);
            const emp = this.editingEmployments[0] || all[0];
            this.personForm = {
                firstName: prof.firstName || '',
                lastName: prof.lastName || '',
                patronymic: prof.patronymic || '',
                email: prof.email || '',
                phone: prof.phone || '',
                academicTitle: prof.academicTitle || '',
                academicDegree: prof.academicDegree || '',
                departmentId: emp ? emp.departmentId : '',
                employmentType: emp ? this.employmentKey(emp.employmentType) : 'Titular',
                position: emp ? (emp.position || 'Lector universitar') : 'Lector universitar',
                teachingLoad: emp ? emp.teachingLoad : 1.0
            };
        },
        // la schimbarea departamentului (în editare) se încarcă angajarea persoanei din acel departament
        onPersonDepartmentChange() {
            const emp = this.isEditingPerson && this.editingEmployments.find(e => e.departmentId === this.personForm.departmentId);
            if (emp) {
                this.personForm.employmentType = this.employmentKey(emp.employmentType);
                this.personForm.position = emp.position || this.personForm.position;
                this.personForm.teachingLoad = emp.teachingLoad;
            }
        },
        employmentKey(n) { return (this.employmentTypes[Number(n)] || this.employmentTypes[0]).key; },
        empLabel(n) { return (this.employmentTypes[Number(n)] || this.employmentTypes[0]).label; },
        empBadge(n) {
            return ['bg-indigo-50 text-indigo-800', 'bg-amber-100 text-amber-800', 'bg-slate-100 text-slate-700'][Number(n)] || 'bg-slate-100 text-slate-700';
        },
        activeEmps(p) { return (p.employments || []).filter(e => e.active); },
        initials(p) { return ((p.lastName || '')[0] || '') + ((p.firstName || '')[0] || ''); },
        get positionOptions() {
            const base = ['Asistent universitar', 'Lector universitar', 'Conferențiar universitar', 'Profesor universitar'];
            const cur = this.personForm.position;
            return cur && !base.includes(cur) ? [...base, cur] : base;
        },
        get filteredProfessors() {
            const q = (this.personSearch || '').trim().toLowerCase();
            const dept = this.personDept;
            return [...this.professors]
                .filter(p => !q || (p.fullName || '').toLowerCase().includes(q) || (p.email || '').toLowerCase().includes(q))
                .filter(p => !dept || this.activeEmps(p).some(e => e.departmentId === dept))
                .sort((a, b) => (a.fullName || '').localeCompare(b.fullName || '', 'ro'));
        },
        cancelPersonEdit() {
            this.isEditingPerson = false;
            this.drawer = null;
            this.editingPersonId = null;
            this.resetPersonForm();
        },
        async submitPersonOrEmployment() {
            try {
                if (!this.personForm.departmentId) { this.notify('Selectați un departament.'); return; }
                const payload = {
                    ...this.personForm,
                    employmentType: EmploymentTypeMap[this.personForm.employmentType] ?? 0,
                    teachingLoad: parseFloat(this.personForm.teachingLoad)
                };

                if (this.isEditingPerson) {
                    await ApiService.updatePerson(this.editingPersonId, payload);
                    this.notify("Datele profesorului au fost actualizate!");
                    this.cancelPersonEdit();
                } else if (this.isExistingPerson && this.selectedPerson) {
                    await ApiService.addEmploymentForExistingPerson(this.selectedPerson.id, payload);
                    this.notify("Angajare adăugată!");
                    this.resetPersonForm();
                    this.drawer = null;
                } else {
                    await ApiService.createPersonWithEmployment(payload);
                    this.notify("Profesor nou adăugat!");
                    this.resetPersonForm();
                    this.drawer = null;
                }
                await this.loadProfessors();
                await this.loadDashboard();
            } catch (err) { this.notify(`Eroare: ${err.message}`); }
        },

        // === GRUPE: filtru pe departament ===
        get groupListShown() {
            const f = this.groupDeptFilter;
            return this.groups.filter(g => !f || (f === 'none' ? !g.departmentId : g.departmentId === f));
        },

        // === DISCIPLINE (CREATE / EDIT) ===
        get subjectListShown() {
            const t = this.subjectSearch.trim().toLowerCase(), f = this.subjectDeptFilter;
            return this.subjects.filter(s => (!t || s.name.toLowerCase().includes(t) || (s.code || '').toLowerCase().includes(t))
                && (!f || (f === 'none' ? !s.departmentId : s.departmentId === f)));
        },
        editSubject(subj) {
            this.isEditingSubject = true;
            this.drawer = 'subject';
            this.editingSubjectId = subj.id;
            this.subjectForm = { code: subj.code, name: subj.name, credits: subj.credits, totalHours: subj.totalHours, description: subj.description || '', departmentId: subj.departmentId || '' };
        },
        cancelSubjectEdit() {
            this.isEditingSubject = false;
            this.drawer = null;
            this.editingSubjectId = null;
            this.subjectForm = { code: '', name: '', credits: 5, totalHours: 120, description: '', departmentId: '' };
        },
        async submitSubject() {
            try {
                if (!this.subjectForm.name || !this.subjectForm.code) {
                    this.notify('Codul și numele disciplinei sunt obligatorii.'); return;
                }
                const payload = {
                    ...this.subjectForm,
                    credits: parseInt(this.subjectForm.credits),
                    totalHours: parseInt(this.subjectForm.totalHours),
                    departmentId: this.subjectForm.departmentId || null
                };
                if (this.isEditingSubject) {
                    await ApiService.updateSubject(this.editingSubjectId, payload);
                    this.notify('Disciplina a fost actualizată!');
                } else {
                    await ApiService.createSubject(payload);
                    this.notify('Disciplină adăugată cu succes!');
                }
                this.cancelSubjectEdit();
                await this.loadSubjects();
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },

        // === CURRICULUM (CREATE / EDIT / ADD SUBJECT) ===
        editCurriculum(curr) {
            this.isEditingCurriculum = true;
            this.drawer = 'curriculum';
            this.editingCurriculumId = curr.id;
            this.curriculumForm = {
                studyProgramId: curr.studyProgramId, version: curr.version, isActive: curr.isActive, studyForm: curr.studyForm || 0,
                approvalYear: curr.approvalYear || '', revision: curr.revision || '', appliesFromEntryYear: curr.appliesFromEntryYear || '',
                appliesToEntryYear: curr.appliesToEntryYear || '', sourceUrl: curr.sourceUrl || ''
            };
        },
        cancelCurriculumEdit() {
            this.isEditingCurriculum = false;
            this.drawer = null;
            this.editingCurriculumId = null;
            this.curriculumForm = { studyProgramId: '', version: 'Plan 2026', isActive: true, studyForm: 0, approvalYear: '', revision: '', appliesFromEntryYear: '', appliesToEntryYear: '', sourceUrl: '' };
        },
        async submitCurriculum() {
            let createdId = null, createdProgram = null;
            try {
                if (!this.curriculumForm.studyProgramId || !this.curriculumForm.version) {
                    this.notify('Selectați programul de studii și versiunea.'); return;
                }
                const cf = this.curriculumForm;
                const toInt = v => (v === '' || v === null || v === undefined) ? null : parseInt(v);
                const payload = { ...cf, studyForm: parseInt(cf.studyForm) || 0, approvalYear: toInt(cf.approvalYear),
                    appliesFromEntryYear: toInt(cf.appliesFromEntryYear), appliesToEntryYear: toInt(cf.appliesToEntryYear),
                    revision: cf.revision || '', sourceUrl: cf.sourceUrl || '' };
                if (this.isEditingCurriculum) {
                    await ApiService.updateCurriculum(this.editingCurriculumId, payload);
                    this.notify('Curriculum actualizat!');
                } else {
                    const created = await ApiService.createCurriculum(payload);
                    this.notify('Curriculum adăugat!');
                    createdId = created.id; createdProgram = this.curriculumForm.studyProgramId;
                }
                this.cancelCurriculumEdit();
                await this.loadCurriculums();
                if (createdId) { this.curProgramId = createdProgram; this.activeCurriculumTabId = createdId; this.curYear = 1; }
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },
        async submitCurriculumSubject() {
            try {
                if (!this.curriculumSubjectForm.curriculumId || !this.curriculumSubjectForm.subjectId || !this.curriculumSubjectForm.languageId) {
                    this.notify('Selectați curriculumul, disciplina și limba.'); return;
                }
                const f = this.curriculumSubjectForm;
                const payload = {
                    subjectId: f.subjectId,
                    languageId: f.languageId,
                    yearOfStudy: parseInt(f.yearOfStudy),
                    semester: parseInt(f.semester),
                    lectureHours: parseInt(f.lectureHours) || 0,
                    seminarHours: parseInt(f.seminarHours) || 0,
                    labHours: parseInt(f.labHours) || 0
                };
                if (this.editingCurriculumSubjectId) {
                    await ApiService.updateCurriculumSubject(f.curriculumId, this.editingCurriculumSubjectId, payload);
                    this.notify('Disciplina a fost actualizată.');
                } else {
                    await ApiService.addSubjectToCurriculum(f.curriculumId, payload);
                    this.notify('Disciplina a fost adăugată în plan.');
                }
                this.curYear = payload.yearOfStudy;
                await this.loadCurriculums();
                this.editingCurriculumSubjectId = null;
                this.curriculumSubjectForm = { curriculumId: '', subjectId: '', languageId: '', yearOfStudy: 1, semester: 1, lectureHours: 30, seminarHours: 15, labHours: 15 };
                this.drawer = null;
            } catch (err) { this.notify('Eroare: ' + err.message); }
        },

        // === GRUPE (CREATE / EDIT) ===
        editGroup(grp) {
            this.isEditingGroup = true;
            this.drawer = 'group';
            this.editingGroupId = grp.id;
            this.groupForm = {
                code: grp.code,
                studyProgramId: grp.studyProgramId,
                curriculumId: grp.curriculumId,
                yearOfStudy: grp.yearOfStudy,
                languageId: grp.languageId,
                studentCount: grp.studentCount,
                departmentId: grp.departmentId || ''
            };
        },
        cancelGroupEdit() {
            this.isEditingGroup = false;
            this.drawer = null;
            this.editingGroupId = null;
            this.groupForm = { code: '', studyProgramId: '', curriculumId: '', yearOfStudy: 1, languageId: '', studentCount: 20, departmentId: '' };
        },
        async submitGroup() {
            try {
                if (!this.groupForm.code || !this.groupForm.studyProgramId || !this.groupForm.curriculumId || !this.groupForm.languageId) {
                    this.notify("Completati toate opțiunile din dropdown-uri."); return;
                }

                const payload = {
                    code: this.groupForm.code,
                    studyProgramId: this.groupForm.studyProgramId,
                    curriculumId: this.groupForm.curriculumId,
                    languageId: this.groupForm.languageId,
                    yearOfStudy: parseInt(this.groupForm.yearOfStudy),
                    studentCount: parseInt(this.groupForm.studentCount),
                    departmentId: this.groupForm.departmentId || null
                };

                if (this.isEditingGroup) {
                    await ApiService.updateGroup(this.editingGroupId, payload);
                    if (payload.studentCount > 26) {
                        await ApiService.generateSubgroups(this.editingGroupId);
                    }
                    this.notify("Grupa a fost actualizată!");
                } else {
                    const createdGroup = await ApiService.createGroup(payload);
                    if (payload.studentCount > 26) {
                        await ApiService.generateSubgroups(createdGroup.id);
                    }
                    this.notify("Grupa a fost creată cu succes!");
                }
                this.cancelGroupEdit();
                await this.loadGroups();
                await this.loadDashboard();
            } catch (err) { this.notify(`Eroare la salvarea grupei: ${err.message}`); }
        },

        // ===== Repartizare: încărcare și calcul =====
        asgTypeLabel(t) { return ['Curs', 'Seminar', 'Laborator'][t] || ''; },
        asgR1(v) { return Math.round((Number(v) || 0) * 10) / 10; },
        asgCoef(t) {
            const c = this.asg.summary && this.asg.summary.coefficients;
            return c && c[String(t)] != null ? Number(c[String(t)]) : 1;
        },
        asgInitials(p) { return ((p.lastName || '').charAt(0) + (p.firstName || '').charAt(0)).toUpperCase() || '?'; },
        asgRole(p) {
            const e = (p.employments || []).find(x => x.active) || (p.employments || [])[0];
            return e ? [e.position, e.departmentCode].filter(Boolean).join(' · ') : '';
        },
        asgShortName(profId) {
            const p = this.professors.find(x => x.id === profId);
            return p ? `${p.lastName} ${(p.firstName || '').charAt(0)}.` : '—';
        },
        asgLoadOf(profId) { return this.asg.summary ? (this.asg.summary.professors.find(x => x.id === profId) || null) : null; },
        asgQualified(profId, subjectId, languageId) {
            const q = this.asg.quals[profId];
            return !!q && q.subjectIds.includes(subjectId) && q.languageIds.includes(languageId);
        },
        async asgOpen() { await this.asgReload(); },
        async asgReload() {
            const a = this.asg, year = (a.year || '').trim();
            if (!/^\d{4}-\d{4}$/.test(year)) { a.error = 'Anul universitar trebuie să fie în formatul 2026-2027.'; return; }
            a.error = '';
            try {
                const yr = encodeURIComponent(year);
                const [list, summary, quals] = await Promise.all([
                    fetch(`${API_BASE_URL}/teachingassignments?academicYear=${yr}`).then(r => r.json()),
                    fetch(`${API_BASE_URL}/workload-summary?academicYear=${yr}`).then(r => r.json()),
                    fetch(`${API_BASE_URL}/qualifications`).then(r => r.json())
                ]);
                a.list = Array.isArray(list) ? list : [];
                a.summary = summary && summary.professors ? summary : null;
                a.quals = Object.fromEntries((Array.isArray(quals) ? quals : []).map(q => [q.professorId, q]));
                a.loaded = true;
            } catch (e) { a.error = 'Nu s-au putut încărca repartizările.'; }
            this.asgRebuild();
            this.asgEnsureSelection();
        },
        // Ce cere planul fiecărei grupe în semestrul ales și cât e deja repartizat
        asgRebuild() {
            const a = this.asg, sem = parseInt(a.semester);
            const cur = new Map(this.curriculums.map(c => [c.id, c]));
            const items = new Map();
            for (const it of a.list) {
                if (it.semester !== sem) continue;
                const k = `${it.groupId}|${it.subjectId}|${it.languageId}|${it.activityType}`;
                if (!items.has(k)) items.set(k, []);
                items.get(k).push(it);
            }
            const needs = [], stats = {};
            for (const g of this.groups) {
                const st = stats[g.id] = { req: 0, ass: 0 };
                const c = cur.get(g.curriculumId);
                if (!c) continue;
                for (const r of c.subjects || []) {
                    if (r.yearOfStudy !== g.yearOfStudy || r.semester !== sem) continue;
                    [r.lectureHours, r.seminarHours, r.labHours].forEach((h, t) => {
                        if (!(h > 0)) return;
                        const key = `${g.id}|${r.subjectId}|${r.languageId}|${t}`;
                        const its = items.get(key) || [];
                        const assigned = its.reduce((x, i) => x + i.hours, 0);
                        st.req += h; st.ass += Math.min(h, assigned);
                        needs.push({ key, groupId: g.id, groupCode: g.code, subjectId: r.subjectId, subjectName: r.subjectName,
                            languageId: r.languageId, languageCode: r.languageCode, type: t, required: h, assigned,
                            remaining: Math.max(0, h - assigned), items: its });
                    });
                }
            }
            a.needs = needs; a.stats = stats;
            if (a.pickKey && !needs.some(n => n.key === a.pickKey)) a.pickKey = '';
        },
        asgEnsureSelection() {
            const a = this.asg;
            if (!this.groups.some(g => g.id === a.groupId)) {
                const first = this.asgGroupList.find(g => g.req > g.ass) || this.asgGroupList[0];
                a.groupId = first ? first.id : '';
            }
            if (!this.professors.some(p => p.id === a.profId)) {
                const first = this.asgProfList[0];
                a.profId = first ? first.id : '';
            }
        },
        asgSetMode(m) {
            this.asg.mode = m;
            try { localStorage.setItem('asgMode', m); } catch (e) { }
            this.asg.error = ''; this.asg.check = null;
        },
        asgOpenProf(id) { this.asg.profId = id; this.asgSetMode('profs'); },
        asgOpenGroup(id) { this.asg.groupId = id; this.asg.pickKey = ''; this.asgSetMode('groups'); },

        // ===== Repartizare: pe grupe =====
        get asgGroupList() {
            const q = this.asg.groupSearch.trim().toLowerCase();
            return this.groups.filter(g => !q || g.code.toLowerCase().includes(q))
                .sort((x, y) => x.code.localeCompare(y.code, 'ro', { numeric: true }))
                .map(g => {
                    const st = this.asg.stats[g.id] || { req: 0, ass: 0 };
                    return { id: g.id, code: g.code, req: st.req, ass: st.ass, noPlan: st.req === 0,
                        pct: st.req ? Math.round(st.ass / st.req * 100) : 0,
                        meta: `Anul ${g.yearOfStudy} · ${g.studentCount} studenți${g.language ? ' · ' + g.language.code : ''}` };
                });
        },
        get asgGroup() { return this.groups.find(g => g.id === this.asg.groupId) || null; },
        get asgGroupStat() {
            const s = this.asg.stats[this.asg.groupId] || { req: 0, ass: 0 };
            return { req: s.req, ass: s.ass, pct: s.req ? Math.round(s.ass / s.req * 100) : 0 };
        },
        get asgGroupProgram() {
            const g = this.asgGroup; const sp = g && this.studyPrograms.find(p => p.id === g.studyProgramId);
            return sp ? sp.name : '';
        },
        get asgGroupRows() {
            const rows = new Map();
            for (const n of this.asg.needs) {
                if (n.groupId !== this.asg.groupId) continue;
                const k = n.subjectId + '|' + n.languageId;
                if (!rows.has(k)) rows.set(k, { key: k, name: n.subjectName, lang: n.languageCode, cells: [null, null, null] });
                rows.get(k).cells[n.type] = n;
            }
            return [...rows.values()].sort((x, y) => x.name.localeCompare(y.name, 'ro'));
        },
        get asgPick() { return this.asg.needs.find(n => n.key === this.asg.pickKey) || null; },
        asgPickCell(n) { this.asg.pickKey = n.key; this.asg.pickHours = n.remaining || n.required; this.asg.error = ''; },
        get asgCandidates() {
            const n = this.asgPick; if (!n) return [];
            const hours = parseInt(this.asg.pickHours) || 0, add = hours * this.asgCoef(n.type);
            return this.professors.filter(p => this.asgQualified(p.id, n.subjectId, n.languageId)).map(p => {
                const l = this.asgLoadOf(p.id), now = l ? l.conventionalHoursYear : 0, max = l ? l.maxHours : null;
                const after = now + add;
                return { id: p.id, name: p.fullName, initials: this.asgInitials(p), role: this.asgRole(p),
                    now: this.asgR1(now), after: this.asgR1(after), max,
                    pct: max ? Math.min(100, after / max * 100) : 0, over: max != null && after > max };
            }).sort((x, y) => x.now - y.now || x.name.localeCompare(y.name, 'ro'));
        },
        // profesori calificați pentru disciplină, dar care nu predau în limba grupei
        get asgMissingLang() {
            const n = this.asgPick; if (!n) return 0;
            return this.professors.filter(p => { const q = this.asg.quals[p.id]; return q && q.subjectIds.includes(n.subjectId) && !q.languageIds.includes(n.languageId); }).length;
        },
        async asgPost(payload) {
            const res = await fetch(`${API_BASE_URL}/teachingassignments`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
            });
            if (!res.ok) {
                let m = ''; try { m = (await res.json()).error; } catch (e) { }
                throw new Error(m || 'Salvarea a eșuat.');
            }
            return res.json();
        },
        asgPayload(profId, n, hours) {
            return { professorProfileId: profId, subjectId: n.subjectId, groupId: n.groupId, subgroupId: null,
                languageId: n.languageId, activityType: n.type, hours, semester: parseInt(this.asg.semester),
                academicYear: (this.asg.year || '').trim() };
        },
        async asgAssign(profId) {
            const a = this.asg, n = this.asgPick; if (!n) return;
            const hours = parseInt(a.pickHours);
            if (!(hours > 0)) { a.error = 'Numărul de ore trebuie să fie pozitiv.'; return; }
            a.busy = true; a.error = '';
            try {
                await this.asgPost(this.asgPayload(profId, n, hours));
                this.notify(`Sarcina a fost atribuită: ${this.asgShortName(profId)} · ${n.subjectName} · ${this.asgTypeLabel(n.type)}.`);
                await this.asgReload(); this.loadDashboard();
                const now = this.asgPick;
                if (now && now.remaining > 0) a.pickHours = now.remaining; else a.pickKey = '';
            } catch (e) { a.error = e.message; } finally { a.busy = false; }
        },
        async asgRemove(it) {
            const p = this.asgShortName(it.professorProfileId);
            if (!confirm(`Elimini repartizarea (${p}, ${it.hours} h)?`)) return;
            const res = await fetch(`${API_BASE_URL}/teachingassignments/${it.id}`, { method: 'DELETE' });
            if (!res.ok) {
                let m = ''; try { m = (await res.json()).error; } catch (e) { }
                this.notify('Eroare: ' + (m || 'ștergerea a eșuat.')); return;
            }
            this.notify('Repartizarea a fost eliminată.');
            await this.asgReload(); this.loadDashboard();
        },

        // ===== Repartizare: pe profesori =====
        get asgProfList() {
            const q = this.asg.profSearch.trim().toLowerCase(), f = this.asg.profFilter;
            return this.professors.map(p => {
                const l = this.asgLoadOf(p.id), year = l ? l.conventionalHoursYear : 0;
                const max = l && l.maxHours ? l.maxHours : 0;
                return { id: p.id, name: p.fullName, initials: this.asgInitials(p), role: this.asgRole(p),
                    year: this.asgR1(year), max, pct: max ? Math.min(100, year / max * 100) : (year > 0 ? 100 : 0) };
            }).filter(p => (!q || p.name.toLowerCase().includes(q)) && (f === 'all' || (f === 'with' ? p.year > 0 : p.year === 0)))
              .sort((x, y) => (y.year > 0) - (x.year > 0) || x.name.localeCompare(y.name, 'ro'));
        },
        get asgProfCounts() {
            const all = this.professors.length;
            const w = this.professors.filter(p => { const l = this.asgLoadOf(p.id); return l && l.conventionalHoursYear > 0; }).length;
            return { all, with: w, without: all - w };
        },
        get asgProf() { return this.professors.find(p => p.id === this.asg.profId) || null; },
        get asgProfInfo() {
            const p = this.asgProf; if (!p) return null;
            const emps = (p.employments || []).filter(e => e.active);
            const q = this.asg.quals[p.id];
            return { initials: this.asgInitials(p), name: p.fullName, role: this.asgRole(p),
                depts: [...new Set(emps.map(e => e.name))].join(', '), subjects: q ? q.subjectIds.length : 0, languages: q ? q.languageIds.length : 0 };
        },
        get asgGauge() {
            const l = this.asgLoadOf(this.asg.profId);
            const year = l ? this.asgR1(l.conventionalHoursYear) : 0;
            if (!l || l.maxHours == null) return { configured: false, year };
            const min = l.minHours, max = l.maxHours, base = l.baseNormHours;
            const scale = Math.max(max * 1.1, l.conventionalHoursYear * 1.05);
            const pc = v => Math.min(100, (v || 0) / scale * 100);
            const status = l.status === 'Deficit' ? { t: `sub minim cu ${this.asgR1(min - l.conventionalHoursYear)} h`, c: 'bg-amber-100 text-amber-800' }
                : l.status === 'Exceeded' ? { t: `peste maxim cu ${this.asgR1(l.conventionalHoursYear - max)} h`, c: 'bg-red-100 text-red-800' }
                : { t: 'în normă', c: 'bg-emerald-100 text-emerald-800' };
            return { configured: true, year, min, max, base, minPct: pc(min), basePct: pc(base), maxPct: pc(max), markPct: pc(l.conventionalHoursYear),
                low: pc(min), ok: pc(max) - pc(min), high: 100 - pc(max), statusText: status.t, statusClass: status.c };
        },
        get asgProfItems() {
            const id = this.asg.profId;
            return this.asg.list.filter(x => x.professorProfileId === id)
                .map(x => {
                    const sub = this.subjects.find(s => s.id === x.subjectId), g = this.groups.find(y => y.id === x.groupId);
                    return { ...x, subjectName: sub ? sub.name : '—', groupCode: g ? g.code : '—', typeLabel: this.asgTypeLabel(x.activityType),
                        conv: this.asgR1(x.hours * this.asgCoef(x.activityType)) };
                })
                .sort((a, b) => a.semester - b.semester || a.subjectName.localeCompare(b.subjectName, 'ro') || a.groupCode.localeCompare(b.groupCode, 'ro', { numeric: true }));
        },
        get asgFormSubjects() {
            const q = this.asg.quals[this.asg.profId]; if (!q) return [];
            return this.subjects.filter(s => q.subjectIds.includes(s.id)).sort((a, b) => a.name.localeCompare(b.name, 'ro'));
        },
        // nevoile din plan pentru profesorul ales, disciplina aleasă (și limbile lui)
        _asgFormPool() {
            const q = this.asg.quals[this.asg.profId], f = this.asg.form;
            if (!q || !f.subjectId) return [];
            return this.asg.needs.filter(n => n.subjectId === f.subjectId && q.languageIds.includes(n.languageId));
        },
        get asgFormGroups() {
            const seen = new Set();
            return this._asgFormPool().filter(n => !seen.has(n.groupId) && seen.add(n.groupId))
                .map(n => ({ id: n.groupId, code: n.groupCode })).sort((a, b) => a.code.localeCompare(b.code, 'ro', { numeric: true }));
        },
        get asgFormNeed() {
            const f = this.asg.form;
            return this._asgFormPool().find(n => n.groupId === f.groupId && n.type === Number(f.type)) || null;
        },
        asgFormTypeOk(t) { return this._asgFormPool().some(n => n.groupId === this.asg.form.groupId && n.type === t); },
        asgFormPick(field) {
            const f = this.asg.form;
            if (field === 'subject') { f.groupId = ''; f.type = 0; f.hours = ''; }
            if (field === 'group') {
                const mine = this._asgFormPool().filter(n => n.groupId === f.groupId);
                const n = mine.find(x => x.remaining > 0) || mine[0];
                if (n) { f.type = n.type; f.hours = n.remaining || n.required; }
            }
            if (field === 'type') { const n = this.asgFormNeed; if (n) f.hours = n.remaining || n.required; }
            this.asg.error = ''; this.asgRunCheck();
        },
        _asgSugg() {
            const id = this.asg.profId;
            return this.asg.needs.filter(n => n.remaining > 0 && this.asgQualified(id, n.subjectId, n.languageId))
                .sort((a, b) => a.groupCode.localeCompare(b.groupCode, 'ro', { numeric: true }) || a.subjectName.localeCompare(b.subjectName, 'ro'));
        },
        get asgSuggestions() { return this._asgSugg().slice(0, 12); },
        get asgSuggestionTotal() { return this._asgSugg().length; },
        asgFill(n) {
            this.asg.form = { subjectId: n.subjectId, groupId: n.groupId, type: n.type, hours: n.remaining };
            this.asg.error = ''; this.asgRunCheck();
        },
        async asgRunCheck() {
            const a = this.asg, n = this.asgFormNeed, hours = parseInt(a.form.hours);
            if (!a.profId || !n || !(hours > 0)) { a.check = null; return; }
            try {
                const res = await fetch(`${API_BASE_URL}/teachingassignments/check`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(this.asgPayload(a.profId, n, hours))
                });
                a.check = res.ok ? await res.json() : null;
            } catch (e) { a.check = null; }
        },
        async asgAddForProf() {
            const a = this.asg, n = this.asgFormNeed, hours = parseInt(a.form.hours);
            if (!n) { a.error = 'Alege disciplina, grupa și tipul activității.'; return; }
            if (!(hours > 0)) { a.error = 'Numărul de ore trebuie să fie pozitiv.'; return; }
            a.busy = true; a.error = '';
            try {
                await this.asgPost(this.asgPayload(a.profId, n, hours));
                this.notify(`Sarcina a fost adăugată: ${n.subjectName} · ${n.groupCode} · ${this.asgTypeLabel(n.type)}.`);
                await this.asgReload(); this.loadDashboard();
                const now = this.asgFormNeed;
                a.form.hours = now && now.remaining > 0 ? now.remaining : '';
                await this.asgRunCheck();
            } catch (e) { a.error = e.message; } finally { a.busy = false; }
        },

        searchExistingPerson() {
            if (this.searchQuery.length > 2) {
                ApiService.searchPersons(this.searchQuery).then(res => this.searchResults = res);
            } else { this.searchResults = []; }
        },

        selectPersonForEmployment(person) {
            this.selectedPerson = person;
            this.isExistingPerson = true;
            this.searchResults = [];
        },

        // === PANOU LATERAL: deschidere / închidere / notificări ===
        openDrawer(kind) {
            this.closeDrawer();
            if (kind === 'curriculumSubject' && this.curriculumSubjectForm.curriculumId === '' && this.activeCurriculumTabId) {
                this.curriculumSubjectForm.curriculumId = this.activeCurriculumTabId;
                this.curriculumSubjectForm.yearOfStudy = this.curYear;
            }
            if (kind === 'curriculumSubject' && !this.editingCurriculumSubjectId && this.curLangEff) this.curriculumSubjectForm.languageId = this.curLangEff.id;
            if (kind === 'norm' || kind === 'coef') this.wl.error = '';
            if (kind === 'room') this.tt.roomError = '';
            this.drawer = kind;
            this.$nextTick(() => {
                const f = document.querySelector('[data-drawer="' + kind + '"] input:not([type=hidden]), [data-drawer="' + kind + '"] select');
                if (f) f.focus();
            });
        },
        closeDrawer() {
            switch (this.drawer) {
                case 'department': this.cancelDepartmentEdit(); break;
                case 'studyProgram': this.cancelStudyProgramEdit(); break;
                case 'person': this.cancelPersonEdit(); break;
                case 'subject': this.cancelSubjectEdit(); break;
                case 'curriculum': this.cancelCurriculumEdit(); break;
                case 'group': this.cancelGroupEdit(); break;
                case 'curriculumSubject':
                    this.editingCurriculumSubjectId = null;
                    this.curriculumSubjectForm = { curriculumId: '', subjectId: '', languageId: '', yearOfStudy: 1, semester: 1, lectureHours: 30, seminarHours: 15, labHours: 15 };
                    break;
            }
            this.drawer = null;
        },
        notify(msg) {
            const m = String(msg).match(/"error"\s*:\s*"([^"]+)"/i);
            if (m) msg = 'Eroare: ' + m[1];
            this.toastKind = /eroare|obligatori|selecta|complet|nu poate|nu pot/i.test(msg) ? 'error' : 'ok';
            this.toastMsg = msg;
            clearTimeout(this._toastTimer);
            this._toastTimer = setTimeout(() => { this.toastMsg = ''; }, this.toastKind === 'error' ? 6000 : 3500);
        },

        resetPersonForm() {
            this.selectedPerson = null;
            this.isExistingPerson = false;
            this.searchQuery = '';
            this.personForm = {
                firstName: '', lastName: '', patronymic: '', email: '', phone: '',
                academicTitle: '', academicDegree: '', departmentId: '',
                employmentType: 'Titular', position: 'Asistent universitar', teachingLoad: 1.0
            };
        }
    }));
});