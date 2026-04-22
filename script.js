let eleves = [];
let enseignants = [];
let emploiDuTemps = [];

function loadData() {
    const storedEleves = localStorage.getItem("school_eleves");
    const storedEnseignants = localStorage.getItem("school_enseignants");
    const storedEdt = localStorage.getItem("school_edt");
    if(storedEleves) eleves = JSON.parse(storedEleves);
    if(storedEnseignants) enseignants = JSON.parse(storedEnseignants);
    if(storedEdt) emploiDuTemps = JSON.parse(storedEdt);
    else emploiDuTemps = [
        { id: Date.now()+1, matiere: "Mathématiques", creneau: "Lundi 8h-10h" },
        { id: Date.now()+2, matiere: "Physique-Chimie", creneau: "Mardi 10h-12h" },
        { id: Date.now()+3, matiere: "Français", creneau: "Mercredi 13h-15h" }
    ];
}

function saveEleves() { 
    localStorage.setItem("school_eleves", JSON.stringify(eleves)); 
    renderEleves(); 
}

function saveEnseignants() { 
    localStorage.setItem("school_enseignants", JSON.stringify(enseignants)); 
    renderEnseignants(); 
}

function saveEdt() { 
    localStorage.setItem("school_edt", JSON.stringify(emploiDuTemps)); 
    renderEmploiDuTemps(); 
}

function calculEcolage(classe) {
    return ["6eme","5eme","4eme","3eme"].includes(classe) ? 15000 : 20000;
}

function renderEleves() {
    const tbody = document.getElementById("eleveListBody");
    if(!tbody) return;
    if(eleves.length === 0) { 
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Aucun élève inscrit</td></tr>'; 
        return; 
    }
    tbody.innerHTML = eleves.map((e, idx) => `
        <tr>
            <td>${e.nom}</td>
            <td>${e.prenom}</td>
            <td>${e.classe}</td>
            <td>${e.ecolage} Ar</td>
            <td><button class="btn-danger" onclick="supprimerEleve(${idx})">Supprimer</button></td>
        </tr>
    `).join('');
}

window.supprimerEleve = function(idx) { 
    if(confirm("Supprimer cet élève ?")) {
        eleves.splice(idx,1); 
        saveEleves();
    }
};

window.supprimerEnseignant = function(idx) { 
    if(confirm("Supprimer cet enseignant ?")) {
        enseignants.splice(idx,1); 
        saveEnseignants();
    }
};

window.supprimerCours = function(id) { 
    if(confirm("Supprimer ce cours ?")) {
        emploiDuTemps = emploiDuTemps.filter(c => c.id !== id); 
        saveEdt();
    }
};

window.modifierCours = function(id) {
    let cours = emploiDuTemps.find(c => c.id === id);
    let newMatiere = prompt("Nouvelle matière:", cours.matiere);
    if(newMatiere && newMatiere.trim()) cours.matiere = newMatiere.trim();
    let newCreneau = prompt("Nouveau créneau:", cours.creneau);
    if(newCreneau && newCreneau.trim()) cours.creneau = newCreneau.trim();
    saveEdt();
};

function renderEnseignants() {
    const tbody = document.getElementById("enseignantListBody");
    if(enseignants.length === 0) { 
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Aucun enseignant</td></tr>'; 
        return; 
    }
    tbody.innerHTML = enseignants.map((e, idx) => `
        <tr>
            <td>${e.nom}</td>
            <td>${e.prenom}</td>
            <td>${e.fonction}</td>
            <td><button class="btn-danger" onclick="supprimerEnseignant(${idx})">Supprimer</button></td>
        </tr>
    `).join('');
}

function renderEmploiDuTemps() {
    const tbody = document.getElementById("edtTableBody");
    if(emploiDuTemps.length === 0) { 
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">Aucun cours programmé</td></tr>'; 
        return; 
    }
    tbody.innerHTML = emploiDuTemps.map(c => `
        <tr>
            <td>${c.matiere}</td>
            <td>${c.creneau}</td>
            <td>
                <button class="edit-icon" onclick="modifierCours(${c.id})">✏️ Modifier</button>
                <button class="delete-icon" onclick="supprimerCours(${c.id})">🗑 Supprimer</button>
            </td>
        </tr>
    `).join('');
}

function renderMatieres() {
    const container = document.getElementById("matiereListe");
    if(container) {
        container.innerHTML = ["Mathématiques", "Physique-Chimie", "SVT", "Français", "Anglais", "EPS"]
            .map(m => `<div class="matiere-tag">📖 ${m}</div>`).join('');
    }
}

// Navigation
function initNavigation() {
    const buttons = document.querySelectorAll(".nav-btn");
    const pages = document.querySelectorAll(".page");
    
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            let pageId = btn.dataset.page;
            pages.forEach(p => p.classList.remove("active-page"));
            document.getElementById(pageId).classList.add("active-page");
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });
    
    document.querySelector(".nav-btn").classList.add("active");
    document.getElementById("accueil").classList.add("active-page");
}

// Formulaires
function initForms() {
    // Formulaire Élèves
    const eleveForm = document.getElementById("eleveForm");
    if(eleveForm) {
        eleveForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let nom = document.getElementById("eleveNom").value.trim();
            let prenom = document.getElementById("elevePrenom").value.trim();
            let classe = document.getElementById("eleveClasse").value;
            
            if(!nom || !prenom) {
                alert("Veuillez remplir tous les champs");
                return;
            }
            
            eleves.push({
                nom: nom,
                prenom: prenom,
                classe: classe,
                ecolage: calculEcolage(classe)
            });
            saveEleves();
            eleveForm.reset();
            document.getElementById("montantEcolageAffiche").innerText = "—";
            document.getElementById("eleveEcolage").value = "";
        });
    }
    
    // Changement classe pour écolage
    const classeSelect = document.getElementById("eleveClasse");
    if(classeSelect) {
        classeSelect.addEventListener("change", function() {
            let montant = calculEcolage(this.value);
            document.getElementById("montantEcolageAffiche").innerText = montant + " Ar";
            document.getElementById("eleveEcolage").value = montant;
        });
    }
    
    // Formulaire Enseignants
    const enseignantForm = document.getElementById("enseignantForm");
    if(enseignantForm) {
        enseignantForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let nom = document.getElementById("ensNom").value.trim();
            let prenom = document.getElementById("ensPrenom").value.trim();
            let fonction = document.getElementById("ensFonction").value.trim();
            
            if(!nom || !prenom || !fonction) {
                alert("Veuillez remplir tous les champs");
                return;
            }
            
            enseignants.push({ nom, prenom, fonction });
            saveEnseignants();
            enseignantForm.reset();
        });
    }
    
    // Ajouter cours emploi du temps
    const btnAjouter = document.getElementById("btnAjouterCours");
    if(btnAjouter) {
        btnAjouter.addEventListener("click", () => {
            let matiere = document.getElementById("newCoursName").value.trim();
            let creneau = document.getElementById("newCoursJour").value.trim();
            if(matiere && creneau) {
                emploiDuTemps.push({ id: Date.now(), matiere, creneau });
                saveEdt();
                document.getElementById("newCoursName").value = "";
                document.getElementById("newCoursJour").value = "";
            } else {
                alert("Veuillez remplir tous les champs");
            }
        });
    }
}

// Initialisation
document.addEventListener("DOMContentLoaded", () => {
    loadData();
    renderMatieres();
    renderEleves();
    renderEnseignants();
    renderEmploiDuTemps();
    initNavigation();
    initForms();
});