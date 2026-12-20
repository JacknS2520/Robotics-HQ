
// ============================================
// ROBOTICS HQ — SUPABASE EDITION
// ============================================

// SUPABASE CONNECTION

const supabaseClient = window.supabase.createClient(
    "https://ecfidsfvcxexkivbuuzu.supabase.co",
    "sb_publishable_26kYLAjy-hoa_nVhjG7J7A_R03vyyNG"
);

const navigationLinks = document.querySelectorAll("nav a[data-page]");
const pageTitle = document.getElementById("page-title");
const pageContent = document.getElementById("page-content");

// ============================================
// PAGE HTML
// ============================================

const dashboardHTML = `
    <section class="welcome">
        <p class="eyebrow">ENGINEERING CONTROL CENTER</p>
        <h2>Welcome to your lab.</h2>
        <p>Your ideas. Your projects. Your engineering.</p>
    </section>

    <section class="stats-grid">
        <div class="stat-card">
            <p>ACTIVE PROJECTS</p>
            <h3 id="dashboard-project-count">00</h3>
            <span>Projects in development</span>
        </div>
        <div class="stat-card">
            <p>ROBOTICS IDEAS</p>
            <h3 id="dashboard-idea-count">00</h3>
            <span>Concepts documented</span>
        </div>
        <div class="stat-card">
            <p>CODE FILES</p>
            <h3 id="dashboard-code-count">00</h3>
            <span>Stored programs</span>
        </div>
    </section>

    <section class="workspace-grid">
        <div class="panel">
            <h3>Recent Projects</h3>
            <p class="muted">Your latest engineering projects will appear here.</p>
        </div>
        <div class="panel">
            <h3>Quick Access</h3>
            <p class="muted">Your engineering tools will appear here.</p>
        </div>
    </section>
`;

const ideasHTML = `
    <section class="welcome">
        <p class="eyebrow">ENGINEERING / CONCEPT DEVELOPMENT</p>
        <h2>Robotics Ideas</h2>
        <p>Capture your ideas before they get lost.</p>
    </section>
    <section class="panel idea-form">
        <h3>+ New Idea</h3>
        <input id="idea-title" placeholder="Idea title...">
        <textarea id="idea-description" placeholder="Describe your robotics idea..."></textarea>
        <select id="idea-category">
            <option>Robotics</option>
            <option>Arduino</option>
            <option>Raspberry Pi</option>
            <option>Electronics</option>
            <option>Other</option>
        </select>
        <button id="save-idea">Save Idea</button>
    </section>
    <section class="panel ideas-library">
        <h3>Idea Library</h3>
        <input type="search" id="idea-search" class="library-search" placeholder="Search your ideas...">
        <div id="ideas-list"></div>
    </section>
`;

const projectsHTML = `
    <section class="welcome">
        <p class="eyebrow">ENGINEERING / PROJECT DEVELOPMENT</p>
        <h2>My Projects</h2>
        <p>Build, organize, and document your creations.</p>
    </section>
    <section class="panel project-form">
        <h3>+ Create a Project</h3>
        <input id="project-title" placeholder="Project name">
        <textarea id="project-description" placeholder="Describe your project..."></textarea>
        <select id="project-status">
            <option>Planning</option>
            <option>In Progress</option>
            <option>Completed</option>
        </select>
        <button id="save-project">Create Project</button>
    </section>
    <section class="panel">
        <h3>My Projects</h3>
        <input id="project-search" class="library-search" placeholder="Search projects...">
        <div id="projects-list"></div>
    </section>
`;

const componentsHTML = `
    <section class="welcome">
        <p class="eyebrow">ENGINEERING / HARDWARE MANAGEMENT</p>
        <h2>Components Inventory</h2>
        <p>Keep track of the hardware in your lab.</p>
    </section>
    <section class="panel component-form">
        <h3>+ Add Component</h3>
        <input id="component-name" placeholder="Component name">
        <select id="component-category">
            <option value="Boards">Boards & Microcontrollers</option>
            <option value="Sensors">Sensors</option>
            <option value="Motors">Motors & Servos</option>
            <option value="Electronics">Electronic Components</option>
            <option value="Power">Power & Batteries</option>
            <option value="Mechanical">Mechanical Parts</option>
            <option value="Other">Other</option>
        </select>
        <input id="component-quantity" type="number" min="1" value="1">
        <input id="component-location" placeholder="Storage location">
        <textarea id="component-notes" placeholder="Notes..."></textarea>
        <button id="save-component">Add to Inventory</button>
    </section>
    <section class="panel">
        <h3>Hardware Inventory</h3>
        <input id="component-search" class="library-search" type="search" placeholder="Search components...">
        <div id="components-list"></div>
    </section>
`;

const codeHTML = `
    <section class="welcome">
        <p class="eyebrow">ENGINEERING / DEVELOPMENT</p>
        <h2>Code Library</h2>
        <p>Your personal collection of programs and reusable code.</p>
    </section>
    <section class="panel">
        <h3>+ Save Code</h3>
        <input id="code-title" placeholder="Code title...">
        <select id="code-language">
            <option>C++</option>
            <option>Python</option>
            <option>JavaScript</option>
            <option>GML</option>
            <option>HTML/CSS</option>
            <option>Other</option>
        </select>
        <textarea id="code-description" placeholder="What does this code do?"></textarea>
        <textarea id="code-content" placeholder="Paste your code here..." spellcheck="false"></textarea>
        <button id="save-code">Save Code</button>
    </section>
    <section class="panel">
        <h3>Code Collection</h3>
        <input id="code-search" class="library-search" placeholder="Search your code...">
        <div id="code-list"></div>
    </section>
`;

const schematicsHTML = `
    <section class="welcome">
        <p class="eyebrow">ENGINEERING / DESIGN WORKSPACE</p>
        <h2>Schematics</h2>
        <p>Your collection of circuit diagrams, wiring plans, and designs.</p>
    </section>
    <section class="panel">
        <h3>+ New Schematic</h3>
        <input id="schematic-title" placeholder="Schematic title...">
        <select id="schematic-category">
            <option value="Circuit">Circuit Diagram</option>
            <option value="Wiring">Wiring Plan</option>
            <option value="Mechanical">Mechanical Design</option>
            <option value="Other">Other</option>
        </select>
        <textarea id="schematic-description" placeholder="Describe your design..."></textarea>
        <input id="schematic-image" type="url" placeholder="Image URL (optional)">
        <button id="save-schematic">Save Schematic</button>
    </section>
    <section class="panel">
        <h3>Schematic Library</h3>
        <input id="schematic-search" class="library-search" placeholder="Search schematics...">
        <div id="schematics-list"></div>
    </section>
`;

const labJournalHTML = `
    <section class="welcome">
        <p class="eyebrow">ENGINEERING / DOCUMENTATION</p>
        <h2>Lab Journal</h2>
        <p>Document experiments, discoveries, failures, and progress.</p>
    </section>
    <section class="panel">
        <h3>+ New Journal Entry</h3>
        <input id="journal-title" placeholder="Entry title...">
        <input id="journal-date" type="date">
        <select id="journal-category">
            <option>Experiment</option>
            <option>Build Log</option>
            <option>Test Results</option>
            <option>Problem</option>
            <option>Discovery</option>
            <option>Other</option>
        </select>
        <textarea id="journal-description" placeholder="What did you work on?"></textarea>
        <textarea id="journal-results" placeholder="Results, discoveries, or next steps..."></textarea>
        <button id="save-journal">Save Entry</button>
    </section>
    <section class="panel">
        <h3>Journal Entries</h3>
        <input id="journal-search" class="library-search" placeholder="Search journal...">
        <div id="journal-list"></div>
    </section>
`;

// ============================================
// CLOUD DATA CONFIGURATION
// ============================================

const tableNames = {
    ideas: "ideas",
    projects: "projects",
    components: "components",
    code: "code_snippets",
    schematics: "schematics",
    journal: "journal_entries"
};

const localKeys = {
    ideas: "roboticsIdeas",
    projects: "roboticsProjects",
    components: "roboticsComponents",
    code: "roboticsCode",
    schematics: "roboticsSchematics",
    journal: "roboticsJournal"
};

const records = {
    ideas: [],
    projects: [],
    components: [],
    code: [],
    schematics: [],
    journal: []
};

let currentWorkspaceId = null;
let currentUserId = null;
let dataLoaded = false;

// Safely read old browser storage.
function readLocalData(key) {
    try {
        return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
        return [];
    }
}

// ============================================
// MIGRATE OLD DATA TO SUPABASE
// ============================================

async function migrateLocalData() {
    for (const kind of Object.keys(tableNames)) {
        const marker = `roboticsMigrated_${currentWorkspaceId}_${kind}`;

        if (localStorage.getItem(marker) === "yes") {
            continue;
        }

        const oldData = readLocalData(localKeys[kind]);

        const { data: existing, error: checkError } =
            await supabaseClient
                .from(tableNames[kind])
                .select("id")
                .eq("workspace_id", currentWorkspaceId)
                .limit(1);

        if (checkError) throw checkError;

        // Only migrate if the cloud table is empty.
        if ((!existing || existing.length === 0) && oldData.length > 0) {
            const rows = oldData.map(item => ({
                workspace_id: currentWorkspaceId,
                created_by: currentUserId,
                data: item
            }));

            const { error } = await supabaseClient
                .from(tableNames[kind])
                .insert(rows);

            if (error) throw error;
        }

        localStorage.setItem(marker, "yes");
    }
}

// ============================================
// LOAD CLOUD DATA
// ============================================

async function loadAllData() {
    for (const kind of Object.keys(tableNames)) {
        const { data, error } = await supabaseClient
            .from(tableNames[kind])
            .select("id, data, created_at")
            .eq("workspace_id", currentWorkspaceId)
            .order("created_at", { ascending: false });

        if (error) throw error;

        records[kind] = (data || []).map(row => ({
            ...row.data,
            _id: row.id
        }));
    }

    dataLoaded = true;
}

// ============================================
// CLOUD SAVE / UPDATE / DELETE
// ============================================

async function addRecord(kind, item) {
    const { data, error } = await supabaseClient
        .from(tableNames[kind])
        .insert({
            workspace_id: currentWorkspaceId,
            created_by: currentUserId,
            data: item
        })
        .select("id, data")
        .single();

    if (error) throw error;

    const saved = { ...data.data, _id: data.id };
    records[kind].unshift(saved);

    return saved;
}

async function updateRecord(kind, item) {
    const { error } = await supabaseClient
        .from(tableNames[kind])
        .update({ data: stripInternalFields(item) })
        .eq("id", item._id)
        .eq("workspace_id", currentWorkspaceId);

    if (error) throw error;
}

async function deleteRecord(kind, item) {
    const { error } = await supabaseClient
        .from(tableNames[kind])
        .delete()
        .eq("id", item._id)
        .eq("workspace_id", currentWorkspaceId);

    if (error) throw error;

    records[kind] = records[kind].filter(record => record._id !== item._id);
}

function stripInternalFields(item) {
    const copy = { ...item };
    delete copy._id;
    return copy;
}

function showDatabaseError(error) {
    console.error("Supabase error:", error);
    alert("Couldn't save your changes to the cloud: " + error.message);
}

// ============================================
// GENERAL HELPERS
// ============================================

function createElement(tag, text, className) {
    const element = document.createElement(tag);

    if (text !== undefined) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    return element;
}

function makeDeleteButton(kind, item, searchId, renderFunction) {
    const button = createElement("button", "Delete");

    button.addEventListener("click", async () => {
        if (!confirm("Delete this item?")) return;

        button.disabled = true;

        try {
            await deleteRecord(kind, item);
            renderFunction(document.getElementById(searchId).value);
            updateDashboardStats();
        } catch (error) {
            button.disabled = false;
            showDatabaseError(error);
        }
    });

    return button;
}

function setupSearch(id, renderFunction) {
    const input = document.getElementById(id);

    input.addEventListener("input", () => {
        renderFunction(input.value);
    });
}

// ============================================
// IDEAS
// ============================================

function renderIdeas(searchTerm = "") {
    const list = document.getElementById("ideas-list");
    if (!list) return;

    list.innerHTML = "";

    const filtered = records.ideas.filter(idea =>
        `${idea.title} ${idea.description} ${idea.category}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!filtered.length) {
        list.textContent = searchTerm
            ? "No matching ideas found."
            : "No ideas saved yet. Create your first idea above!";
        return;
    }

    filtered.forEach(idea => {
        const card = createElement("div", undefined, "idea-card");

        card.append(
            createElement("h4", idea.title),
            createElement("p", idea.description),
            createElement("p", "Category: " + idea.category),
            makeDeleteButton("ideas", idea, "idea-search", renderIdeas)
        );

        list.appendChild(card);
    });
}

function initializeIdeas() {
    document.getElementById("save-idea").addEventListener("click", async () => {
        const title = document.getElementById("idea-title").value.trim();
        const description = document.getElementById("idea-description").value.trim();
        const category = document.getElementById("idea-category").value;

        if (!title) return alert("Please enter an idea title.");

        const button = document.getElementById("save-idea");
        button.disabled = true;

        try {
            await addRecord("ideas", { title, description, category });

            document.getElementById("idea-title").value = "";
            document.getElementById("idea-description").value = "";
            document.getElementById("idea-search").value = "";

            renderIdeas();
            updateDashboardStats();
        } catch (error) {
            showDatabaseError(error);
        } finally {
            button.disabled = false;
        }
    });

    setupSearch("idea-search", renderIdeas);
    renderIdeas();
}

// ============================================
// PROJECTS
// ============================================

function renderProjects(searchTerm = "") {
    const list = document.getElementById("projects-list");
    if (!list) return;

    list.innerHTML = "";

    const filtered = records.projects.filter(project =>
        `${project.title} ${project.description} ${project.status} ${project.notes || ""} ${project.howBuilt || ""}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!filtered.length) {
        list.textContent = searchTerm
            ? "No matching projects found."
            : "No projects yet. Create your first project above!";
        return;
    }

    filtered.forEach(project => {
        const card = createElement("div", undefined, "project-card");
        const header = createElement("div", undefined, "project-header");
        const arrow = createElement("span", "▶", "project-arrow");
        const title = createElement("h3", project.title);

        header.append(arrow, title);

        const details = createElement("div", undefined, "project-details");
        details.hidden = true;

        header.addEventListener("click", () => {
            details.hidden = !details.hidden;
            arrow.textContent = details.hidden ? "▶" : "▼";
        });

        const description = createElement("p", project.description);
        const statusLabel = createElement("label", "Project Status");
        const status = document.createElement("select");
        status.className = "project-edit-status";

        ["Planning", "In Progress", "Completed"].forEach(value => {
            const option = createElement("option", value);
            option.value = value;
            status.appendChild(option);
        });

        status.value = project.status || "Planning";

        const notesLabel = createElement("h4", "Project Notes");
        const notes = document.createElement("textarea");
        notes.className = "project-notes";
        notes.placeholder = "Write your notes, updates, and problems...";
        notes.value = project.notes || "";

        const howBuiltLabel = createElement("h4", "How I Built It");
        const howBuilt = document.createElement("textarea");
        howBuilt.className = "project-how-built";
        howBuilt.placeholder = "Document your steps, components, code, and how everything works...";
        howBuilt.value = project.howBuilt || "";

        const saveButton = createElement("button", "Save Changes");

        saveButton.addEventListener("click", async () => {
            saveButton.disabled = true;

            const oldValues = {
                status: project.status,
                notes: project.notes,
                howBuilt: project.howBuilt
            };

            project.status = status.value;
            project.notes = notes.value;
            project.howBuilt = howBuilt.value;

            try {
                await updateRecord("projects", project);
                saveButton.textContent = "Saved!";

                setTimeout(() => {
                    saveButton.textContent = "Save Changes";
                }, 1500);
            } catch (error) {
                Object.assign(project, oldValues);
                showDatabaseError(error);
            } finally {
                saveButton.disabled = false;
            }
        });

        details.append(
            description,
            statusLabel,
            status,
            notesLabel,
            notes,
            howBuiltLabel,
            howBuilt,
            saveButton,
            makeDeleteButton("projects", project, "project-search", renderProjects)
        );

        card.append(header, details);
        list.appendChild(card);
    });
}

function initializeProjects() {
    document.getElementById("save-project").addEventListener("click", async () => {
        const title = document.getElementById("project-title").value.trim();
        const description = document.getElementById("project-description").value.trim();
        const status = document.getElementById("project-status").value;

        if (!title) return alert("Please enter a project name.");

        const button = document.getElementById("save-project");
        button.disabled = true;

        try {
            await addRecord("projects", { title, description, status });

            document.getElementById("project-title").value = "";
            document.getElementById("project-description").value = "";
            document.getElementById("project-status").value = "Planning";
            document.getElementById("project-search").value = "";

            renderProjects();
            updateDashboardStats();
        } catch (error) {
            showDatabaseError(error);
        } finally {
            button.disabled = false;
        }
    });

    setupSearch("project-search", renderProjects);
    renderProjects();
}

// ============================================
// COMPONENTS INVENTORY
// ============================================

function renderComponents(searchTerm = "") {
    const list = document.getElementById("components-list");
    if (!list) return;

    list.innerHTML = "";

    const filtered = records.components.filter(component =>
        `${component.name} ${component.category} ${component.location} ${component.notes}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!filtered.length) {
        list.textContent = searchTerm
            ? "No matching components found."
            : "Your inventory is empty.";
        return;
    }

    filtered.forEach(component => {
        const card = createElement("div", undefined, "project-card");

        card.append(
            createElement("h3", component.name),
            createElement("p", "Category: " + component.category),
            createElement("p", "Quantity: " + component.quantity),
            createElement("p", "Location: " + (component.location || "Not specified")),
            createElement("p", "Notes: " + (component.notes || "None")),
            makeDeleteButton("components", component, "component-search", renderComponents)
        );

        list.appendChild(card);
    });
}

function initializeComponents() {
    document.getElementById("save-component").addEventListener("click", async () => {
        const name = document.getElementById("component-name").value.trim();
        const category = document.getElementById("component-category").value;
        const quantity = Number(document.getElementById("component-quantity").value);
        const location = document.getElementById("component-location").value.trim();
        const notes = document.getElementById("component-notes").value.trim();

        if (!name) return alert("Please enter a component name.");
        if (!Number.isInteger(quantity) || quantity < 1) {
            return alert("Please enter a valid quantity.");
        }

        const button = document.getElementById("save-component");
        button.disabled = true;

        try {
            await addRecord("components", { name, category, quantity, location, notes });

            document.getElementById("component-name").value = "";
            document.getElementById("component-quantity").value = "1";
            document.getElementById("component-location").value = "";
            document.getElementById("component-notes").value = "";
            document.getElementById("component-search").value = "";

            renderComponents();
        } catch (error) {
            showDatabaseError(error);
        } finally {
            button.disabled = false;
        }
    });

    setupSearch("component-search", renderComponents);
    renderComponents();
}

// ============================================
// CODE LIBRARY
// ============================================

function renderCode(searchTerm = "") {
    const list = document.getElementById("code-list");
    if (!list) return;

    list.innerHTML = "";

    const filtered = records.code.filter(snippet =>
        `${snippet.title} ${snippet.language} ${snippet.description} ${snippet.content}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!filtered.length) {
        list.textContent = searchTerm
            ? "No matching code found."
            : "Your code library is empty.";
        return;
    }

    filtered.forEach(snippet => {
        const card = createElement("div", undefined, "project-card");
        const header = createElement("div", undefined, "project-header");
        const arrow = createElement("span", "▶", "project-arrow");
        const title = createElement("h3", snippet.title);

        header.append(arrow, title);

        const details = createElement("div", undefined, "project-details");
        details.hidden = true;

        header.addEventListener("click", () => {
            details.hidden = !details.hidden;
            arrow.textContent = details.hidden ? "▶" : "▼";
        });

        const code = document.createElement("pre");
        const codeText = document.createElement("code");
        codeText.textContent = snippet.content;
        code.appendChild(codeText);

        const copyButton = createElement("button", "📋 Copy Code");

        copyButton.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(snippet.content);
                copyButton.textContent = "✓ Copied!";

                setTimeout(() => {
                    copyButton.textContent = "📋 Copy Code";
                }, 1500);
            } catch {
                alert("Couldn't copy automatically. Please copy the code manually.");
            }
        });

        details.append(
            createElement("p", "Language: " + snippet.language),
            createElement("p", snippet.description),
            code,
            copyButton,
            makeDeleteButton("code", snippet, "code-search", renderCode)
        );

        card.append(header, details);
        list.appendChild(card);
    });
}

function initializeCode() {
    document.getElementById("save-code").addEventListener("click", async () => {
        const title = document.getElementById("code-title").value.trim();
        const language = document.getElementById("code-language").value;
        const description = document.getElementById("code-description").value.trim();
        const content = document.getElementById("code-content").value;

        if (!title || !content.trim()) {
            return alert("Please enter a title and some code.");
        }

        const button = document.getElementById("save-code");
        button.disabled = true;

        try {
            await addRecord("code", { title, language, description, content });

            document.getElementById("code-title").value = "";
            document.getElementById("code-description").value = "";
            document.getElementById("code-content").value = "";
            document.getElementById("code-search").value = "";

            renderCode();
            updateDashboardStats();
        } catch (error) {
            showDatabaseError(error);
        } finally {
            button.disabled = false;
        }
    });

    setupSearch("code-search", renderCode);
    renderCode();
}

// ============================================
// SCHEMATICS
// ============================================

function renderSchematics(searchTerm = "") {
    const list = document.getElementById("schematics-list");
    if (!list) return;

    list.innerHTML = "";

    const filtered = records.schematics.filter(schematic =>
        `${schematic.title} ${schematic.category} ${schematic.description}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!filtered.length) {
        list.textContent = searchTerm
            ? "No matching schematics found."
            : "No schematics saved yet.";
        return;
    }

    filtered.forEach(schematic => {
        const card = createElement("div", undefined, "project-card");

        card.append(
            createElement("h3", schematic.title),
            createElement("p", "Category: " + schematic.category),
            createElement("p", schematic.description)
        );

        if (schematic.image) {
            const image = document.createElement("img");
            image.src = schematic.image;
            image.alt = schematic.title;
            image.style.maxWidth = "100%";
            card.appendChild(image);
        }

        card.appendChild(
            makeDeleteButton("schematics", schematic, "schematic-search", renderSchematics)
        );

        list.appendChild(card);
    });
}

function initializeSchematics() {
    document.getElementById("save-schematic").addEventListener("click", async () => {
        const title = document.getElementById("schematic-title").value.trim();
        const category = document.getElementById("schematic-category").value;
        const description = document.getElementById("schematic-description").value.trim();
        const image = document.getElementById("schematic-image").value.trim();

        if (!title) return alert("Please enter a schematic title.");

        const button = document.getElementById("save-schematic");
        button.disabled = true;

        try {
            await addRecord("schematics", { title, category, description, image });

            document.getElementById("schematic-title").value = "";
            document.getElementById("schematic-description").value = "";
            document.getElementById("schematic-image").value = "";
            document.getElementById("schematic-search").value = "";

            renderSchematics();
        } catch (error) {
            showDatabaseError(error);
        } finally {
            button.disabled = false;
        }
    });

    setupSearch("schematic-search", renderSchematics);
    renderSchematics();
}

// ============================================
// LAB JOURNAL
// ============================================

function renderJournal(searchTerm = "") {
    const list = document.getElementById("journal-list");
    if (!list) return;

    list.innerHTML = "";

    const filtered = records.journal.filter(entry =>
        `${entry.title} ${entry.category} ${entry.description} ${entry.results}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!filtered.length) {
        list.textContent = searchTerm
            ? "No matching entries found."
            : "Your journal is empty. Create your first entry!";
        return;
    }

    filtered.forEach(entry => {
        const card = createElement("div", undefined, "project-card");

        card.append(
            createElement("h3", entry.title),
            createElement("p", `${entry.category} • ${entry.date}`),
            createElement("p", entry.description),
            createElement("p", "Results: " + entry.results),
            makeDeleteButton("journal", entry, "journal-search", renderJournal)
        );

        list.appendChild(card);
    });
}

function initializeJournal() {
    const dateInput = document.getElementById("journal-date");
    dateInput.value = new Date().toISOString().split("T")[0];

    document.getElementById("save-journal").addEventListener("click", async () => {
        const title = document.getElementById("journal-title").value.trim();
        const date = dateInput.value;
        const category = document.getElementById("journal-category").value;
        const description = document.getElementById("journal-description").value.trim();
        const results = document.getElementById("journal-results").value.trim();

        if (!title || !description) {
            return alert("Please enter a title and your experiment notes.");
        }

        const button = document.getElementById("save-journal");
        button.disabled = true;

        try {
            await addRecord("journal", {
                title,
                date,
                category,
                description,
                results
            });

            document.getElementById("journal-title").value = "";
            document.getElementById("journal-description").value = "";
            document.getElementById("journal-results").value = "";
            document.getElementById("journal-search").value = "";

            dateInput.value = new Date().toISOString().split("T")[0];
            renderJournal();
        } catch (error) {
            showDatabaseError(error);
        } finally {
            button.disabled = false;
        }
    });

    setupSearch("journal-search", renderJournal);
    renderJournal();
}

// ============================================
// DASHBOARD
// ============================================

function updateDashboardStats() {
    const projectCount = document.getElementById("dashboard-project-count");
    const ideaCount = document.getElementById("dashboard-idea-count");
    const codeCount = document.getElementById("dashboard-code-count");

    if (projectCount) projectCount.textContent = records.projects.length;
    if (ideaCount) ideaCount.textContent = records.ideas.length;
    if (codeCount) codeCount.textContent = records.code.length;
}

// ============================================
// NAVIGATION
// ============================================

function showPage(page) {
    if (!dataLoaded) return;

    navigationLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    const pages = {
        dashboard: ["Dashboard", dashboardHTML, updateDashboardStats],
        ideas: ["Ideas Manager", ideasHTML, initializeIdeas],
        projects: ["My Projects", projectsHTML, initializeProjects],
        components: ["Components Inventory", componentsHTML, initializeComponents],
        code: ["Code Library", codeHTML, initializeCode],
        schematics: ["Schematics", schematicsHTML, initializeSchematics],
        "lab-journal": ["Lab Journal", labJournalHTML, initializeJournal]
    };

    const selected = pages[page] || pages.dashboard;

    pageTitle.textContent = selected[0];
    pageContent.innerHTML = selected[1];
    selected[2]();
}

// ============================================
// AUTHENTICATION
// ============================================

let isSignUp = false;

const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const authHeading = document.getElementById("auth-heading");
const authMessage = document.getElementById("auth-message");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authError = document.getElementById("auth-error");
const authSubmit = document.getElementById("auth-submit");
const authToggle = document.getElementById("auth-toggle");

function showAuthError(message) {
    authError.textContent = message;
}

function updateAuthForm() {
    authHeading.textContent = isSignUp
        ? "Create your account."
        : "Welcome back.";

    authMessage.textContent = isSignUp
        ? "Start building your engineering workspace."
        : "Sign in to access your engineering workspace.";

    authSubmit.textContent = isSignUp ? "Create Account" : "Sign In";

    authToggle.textContent = isSignUp
        ? "Already have an account? Sign in"
        : "Create an account";
}

// ============================================
// LOAD USER WORKSPACE
// ============================================

async function handleSession(session) {
    if (!session) {
        currentWorkspaceId = null;
        currentUserId = null;
        dataLoaded = false;

        authScreen.hidden = false;
        appShell.hidden = true;
        return;
    }

    // Avoid loading the same user repeatedly.
    if (currentUserId === session.user.id && dataLoaded) {
        return;
    }

    dataLoaded = false;
    currentUserId = session.user.id;
    authScreen.hidden = false;
    appShell.hidden = true;
    showAuthError("Loading your workspace...");

    try {
        const { data: workspaces, error: fetchError } =
            await supabaseClient
                .from("workspaces")
                .select("id")
                .limit(1);

        if (fetchError) throw fetchError;

        if (!workspaces || workspaces.length === 0) {
            const { error: createError } = await supabaseClient
                .from("workspaces")
                .insert({
                    name: "My Robotics Lab",
                    owner_id: session.user.id
                });

            if (createError) throw createError;

            // Fetch the newly created workspace.
            const { data: newWorkspaces, error: newFetchError } =
                await supabaseClient
                    .from("workspaces")
                    .select("id")
                    .limit(1);

            if (newFetchError) throw newFetchError;

            if (!newWorkspaces || newWorkspaces.length === 0) {
                throw new Error("Workspace was created but could not be loaded.");
            }

            currentWorkspaceId = newWorkspaces[0].id;
        } else {
            currentWorkspaceId = workspaces[0].id;
        }

        // Move existing browser data into the cloud if appropriate.
        await migrateLocalData();

        // Load every section from Supabase.
        await loadAllData();

        authScreen.hidden = true;
        appShell.hidden = false;

        const currentPage = location.hash.slice(2);
        showPage(currentPage || "dashboard");

    } catch (error) {
        console.error(error);
        showAuthError("Couldn't load your workspace: " + error.message);
        currentWorkspaceId = null;
        currentUserId = null;
        dataLoaded = false;
    }
}

// Queue session changes to avoid simultaneous workspace loading.
let sessionQueue = Promise.resolve();

function queueSession(session) {
    sessionQueue = sessionQueue
        .then(() => handleSession(session))
        .catch(error => {
            console.error("Session error:", error);
            showAuthError(error.message);
        });

    return sessionQueue;
}

// Switch between sign-in and sign-up.
authToggle.addEventListener("click", () => {
    isSignUp = !isSignUp;
    showAuthError("");
    updateAuthForm();
});

// Sign in or create an account.
authSubmit.addEventListener("click", async () => {
    const email = authEmail.value.trim();
    const password = authPassword.value;

    showAuthError("");

    if (!email || !password) {
        showAuthError("Enter your email and password.");
        return;
    }

    authSubmit.disabled = true;
    authSubmit.textContent = "Please wait...";

    try {
        let result;

        if (isSignUp) {
            result = await supabaseClient.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: window.location.origin
                }
            });
        } else {
            result = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });
        }

        if (result.error) throw result.error;

        if (isSignUp && !result.data.session) {
            showAuthError(
                "Account created! Check your email to confirm your address, then sign in."
            );
            return;
        }

        await queueSession(result.data.session);

    } catch (error) {
        showAuthError(error.message);
    } finally {
        authSubmit.disabled = false;
        updateAuthForm();
    }
});

// Sign out.
document.getElementById("sign-out-button")
    .addEventListener("click", async () => {
        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            alert("Couldn't sign out: " + error.message);
        }
    });

// Listen for authentication changes.
supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
        queueSession(session);
    }
});

// Check for an existing login.
async function checkExistingSession() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        showAuthError(error.message);
        return;
    }

    await queueSession(data.session);
}

// ============================================
// START
// ============================================

updateAuthForm();
checkExistingSession();

window.addEventListener("hashchange", () => {
    if (!dataLoaded) return;

    const page = location.hash.slice(2);
    showPage(page || "dashboard");
});
