// Array base
let pesiBase = [2, 5, 1, 1, 7, 3, 12, 6, 9, 3];

// Chiediamo all'operazione da svolgere
const scelta = prompt(
  "Scegli un'operazione:\n" +
    "- peso medio\n" +
    "- peso massimo\n" +
    "- peso minimo\n" +
    "- numero di giocattoli"
);

// PESO MEDIO
if (scelta === "peso medio") {
  let somma = 0;

  for (let i = 0; i < pesiBase.length; i++) {
    somma += pesiBase[i];
  }

  let media = somma / pesiBase.length;
  console.log("Peso medio:", media);

  // PESO MASSIMO
} else if (scelta === "peso massimo") {
  let max = pesiBase[0];

  for (let i = 1; i < pesiBase.length; i++) {
    if (pesiBase[i] > max) {
      max = pesiBase[i];
    }
  }

  console.log("Peso massimo:", max);

  // PESO MINIMO
} else if (scelta === "peso minimo") {
  let min = pesiBase[0];

  for (let i = 1; i < pesiBase.length; i++) {
    if (pesiBase[i] < min) {
      min = pesiBase[i];
    }
  }

  console.log("Peso minimo:", min);

  // NUMERO DI GIOCATTOLI
} else if (scelta === "numero di giocattoli") {
  console.log("Numero di giocattoli:", pesiBase.length);

  // SCELTA NON VALIDA
} else {
  console.log("Operazione non valida ❌");
}
