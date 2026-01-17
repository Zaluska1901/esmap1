const turni = new Map();

// turni
turni.set("08:00-09:00", ["S01", "S02", "S03"]);
turni.set("09:00-10:00", ["S04", "S05", "S06"]);
turni.set("10:00-11:00", ["S07", "S08", "S09"]);

const output = document.getElementById("output");

// Stampa tutti i turni
function stampaTurni() {
    output.textContent = "";
    for (let [turno, studenti] of turni) {
        output.textContent += "Turno " + turno + ": " + studenti.join(", ") + "\n";
    }
}

// Conta turni e studenti
function conta() {
    let totaleStudenti = 0;

    for (let studenti of turni.values()) {
        totaleStudenti += studenti.length;
    }

    output.textContent =
        "Numero turni: " + turni.size + "\n" +
        "Numero totale studenti: " + totaleStudenti;
}

// Cerca uno studente
function cercaStudente() {
    let studente = document.getElementById("studenteCerca").value;

    for (let [turno, studenti] of turni) {
        if (studenti.includes(studente)) {
            output.textContent =
                "Studente " + studente + " trovato nel turno " + turno;
            return;
        }
    }

    output.textContent =
        "Studente " + studente + " non presente in nessun turno";
}

// Controlla se lo studente è già prenotato
function studentePresente(studente) {
    for (let studenti of turni.values()) {
        if (studenti.includes(studente)) {
            return true;
        }
    }
    return false;
}

// Aggiunge studente a un turno
function aggiungiStudente() {
    let turno = document.getElementById("turnoAdd").value;
    let studente = document.getElementById("studenteAdd").value;

    if (studentePresente(studente)) {
        output.textContent =
            "Errore: lo studente " + studente +
            " è già prenotato in un altro turno";
        return;
    }

    if (turni.has(turno)) {
        turni.get(turno).push(studente);
        output.textContent =
            "Studente " + studente + " aggiunto al turno " + turno;
    } else {
        output.textContent = "Turno non esistente";
    }
}
function rimuoviStudente() {
    let turno = document.getElementById("turnoRem").value;
    let studente = document.getElementById("studenteRem").value;

    if (turni.has(turno)) {
        let studenti = turni.get(turno);
        let index = studenti.indexOf(studente);

        if (index !== -1) {
            studenti.splice(index, 1);
            output.textContent =
                "Studente " + studente +
                " rimosso dal turno " + turno;
        } else {
            output.textContent = "Studente non trovato nel turno";
        }
    }
}
function turnoMax() {
    let maxTurno = "";
    let maxStudenti = 0;

    for (let [turno, studenti] of turni) {
        if (studenti.length > maxStudenti) {
            maxStudenti = studenti.length;
            maxTurno = turno;
        }
    }

    output.textContent =
        "Turno con il maggior numero di studenti:\n" +
        maxTurno + " (" + maxStudenti + " studenti)";
}
function turniMin() {
    let n = parseInt(document.getElementById("minStudenti").value);
    output.textContent = "Turni con almeno " + n + " studenti:\n";

    for (let [turno, studenti] of turni) {
        if (studenti.length >= n) {
            output.textContent += turno + "\n";
        }
    }
}
