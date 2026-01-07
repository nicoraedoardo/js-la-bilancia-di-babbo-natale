let pesiBonus = [2, "5", 1, 1, "7", null, 12, 6, 9, 3];

let somma = 0;
let count = 0;
let max = null;
let min = null;

// Pulizia e calcoli
for (let i = 0; i < pesiBonus.length; i++) {
  let valore = Number(pesiBonus[i]);

  if (!isNaN(valore)) {
    somma += valore;
    count++;

    if (max === null || valore > max) {
      max = valore;
    }

    if (min === null || valore < min) {
      min = valore;
    }
  }
}

// Risultati
console.log("Peso medio:", somma / count);
console.log("Peso massimo:", max);
console.log("Peso minimo:", min);
console.log("Numero di giocattoli:", count);
