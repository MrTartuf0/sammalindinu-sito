// Indirizzi e numeri usati in tutto il sito. Qui si cambia tutto.
export const GIOCO = 'https://mrtartuf0.github.io/sammalindinu-gioco/';
export const SEGNALA = 'https://github.com/MrTartuf0/sammalindinu-gioco/issues/new';

// Pagina delle donazioni (Ko-fi, PayPal.Me…). Finché è vuota, il pulsante non compare.
export const DONA = '';

// Contati sul codice del gioco il 31 dicembre 2026 (attrezzi/lab/fatti.js). Qui sono un promemoria: nella pagina
// i numeri stanno scritti nelle frasi di src/testi/it.ts e en.ts, da cambiare insieme a questi.
export const N = {
  missioni: 84, storia: 19, mezzi: 50, trucchi: 52, attrezzi: 14, strade: 6418, edifici: 11832,
  fermate: 243, linee: 15, alberi: 32295, negozi: 1935, sagre: 6, cartoline: 44, stanza: 8, km: [16.4, 8.2],
};

// Bordi della mappa in metri: da qui le percentuali dei segnaposto.
const B = [-5740, -3330, 10644, 4862];
export const suMappa = (x: number, z: number) => ({
  left: +(((x - B[0]) / (B[2] - B[0])) * 100).toFixed(2),
  top: +(((z - B[1]) / (B[3] - B[1])) * 100).toFixed(2),
});

// [velocità km/h, scatto, tenuta, corazza] dai valori veri dei mezzi: vmax, acc, grip, hp.
export const MEZZI: Record<string, [number, number, number, number]> = {
  celestina: [209, 11.2, 1.22, 130], apetta: [68, 4.6, 0.86, 70], pandona: [126, 6.4, 1.06, 115],
  vispa: [97, 6.4, 0.98, 66], cappati: [126, 10.9, 1.04, 86], mitica: [173, 10.8, 1.24, 74],
  fera: [238, 13.5, 1.25, 100], bus: [86, 3.4, 0.95, 400], libellula: [187, 7, 1, 170],
  trattore: [47, 4.2, 1.1, 260], canottu: [12, 2.2, 1, 180], solengu: [76, 11, 1.3, 600],
  punta: [155, 7.4, 1, 100], metanu: [97, 4.5, 1.02, 105], ultra: [166, 7, 1, 80], scafo: [85, 5.6, 1, 190],
};
// La Scureggiona con la fiamma accesa: la velocità misurata nel gioco.
export const ACCESA = 229;
