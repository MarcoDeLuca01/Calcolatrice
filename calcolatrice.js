function somma(a, b) {
    return a + b;
}

function sottrazione(a, b) {
    return a - b;
}

function moltiplicazione(a, b) {
    return a * b;
}

function divisione(a, b) {
    if (b === 0) {
        return "Errore: divisione per zero";
    }
    return a / b;
}

function menu() {
    return prompt(
        "CALCOLATRICE\n" +
        "1 - Addizione (+)\n" +
        "2 - Sottrazione (-)\n" +
        "3 - Moltiplicazione (*)\n" +
        "4 - Divisione (/)\n" +
        "0 - Esci\n\n" +
        "Scegli un'operazione:"
    );
}

function calcolatrice() {
    let scelta;

    while (scelta !== "0") {
        scelta = menu();

        if (scelta === "0") {
            console.log("Uscita dalla calcolatrice");
            break;
        }

        let num1 = parseFloat(prompt("Inserisci il primo numero:"));
        let num2 = parseFloat(prompt("Inserisci il secondo numero:"));

        if (isNaN(num1) || isNaN(num2)) {
            console.log("Errore: numeri non validi");
            continue;
        }

        let risultato;

        switch (scelta) {
            case "1":
                risultato = somma(num1, num2);
                break;
            case "2":
                risultato = sottrazione(num1, num2);
                break;
            case "3":
                risultato = moltiplicazione(num1, num2);
                break;
            case "4":
                risultato = divisione(num1, num2);
                break;
            default:
                console.log("Scelta non valida");
                continue;
        }

        console.log("Risultato:", risultato);
    }
}

// Avvio
calcolatrice();
