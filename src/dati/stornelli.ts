// Tre delle dieci strofe di «Stornelli a Dispettu», prese dal gioco (src/20zsb_stornelli.js): [ternano, italiano, inglese].
// a: Lu Borsellu · g: fa rima e punge · h: fa rima, ma è un complimento · w: punge, ma non fa rima. ord: l'ordine in cui si vedono.
type V = [string, string, string];
export const STROFE: { a: V; g: V; h: V; w: V; ord: ('g' | 'h' | 'w')[] }[] = [
  { ord: ['h', 'g', 'w'],
    a: ['Ci’ho la tuta nova e lu borsellu firmatu: quanno passo pe’ lu Corsu te lasso senza fiatu.', 'Ho la tuta nuova e il borsello firmato: quando passo per il Corso ti lascio senza fiato.', 'Brand-new tracksuit, designer bag, no less: when I walk down the Corso I leave you breathless.'],
    g: ['Fiore spampanatu: drento ce sta lu scontrinu, e nun l’hai manco pagatu.', 'Fiore sfiorito: dentro c’è lo scontrino, e non l’hai nemmeno pagato.', 'Withered flower: the receipt is still inside, and you haven’t even paid.'],
    h: ['Fiore vellutatu: te sta proprio bene, pari ’n avvocatu.', 'Fiore vellutato: ti sta proprio bene, sembri un avvocato.', 'Velvet flower: it really suits you, you look like a lawyer.'],
    w: ['Fiore de cipolla: co’ ’sta puzza nun se vede gnente.', 'Fiore di cipolla: con questa puzza non si vede niente.', 'Onion flower: with this smell I can’t see a thing.'] },
  { ord: ['w', 'h', 'g'],
    a: ['Giro tutta notte co’ la musica a cannone: a Terni lu sanno tutti chi è lu padrone.', 'Giro tutta la notte con la musica a cannone: a Terni lo sanno tutti chi è il padrone.', 'I ride around all night with the music on full blast: everyone in Terni knows who is boss at last.'],
    g: ['Fiore de limone: lu sa pure tu’ nonna, che t’aspetta co’ lu ciavattone.', 'Fiore di limone: lo sa pure tua nonna, che ti aspetta col ciabattone.', 'Lemon flower: your grandma knows it too, she’s waiting up with her slipper.'],
    h: ['Fiore de melone: allora bonasera, sor padrone.', 'Fiore di melone: allora buonasera, signor padrone.', 'Melon flower: good evening then, mister boss.'],
    w: ['Fiore de lavanna: la notte io dormo.', 'Fiore di lavanda: la notte io dormo.', 'Lavender flower: at night I sleep.'] },
  { ord: ['g', 'w', 'h'],
    a: ['Lu borsellu miu è pienu de contanti: voatri passate, noatri semo sempre avanti.', 'Il mio borsello è pieno di contanti: voi passate, noi siamo sempre avanti.', 'My bag is full of cash, you should see it shine: you lot come and go, we are first in line.'],
    g: ['Fiore d’acanti: du’ euri de spicci, e je dice contanti.', 'Fiore d’acanti: due euro di spiccioli, e li chiama contanti.', 'Acanthus flower: two euros in coppers, and he calls it cash.'],
    h: ['Fiore de brillanti: beati voatri, che sete sempre avanti.', 'Fiore di brillanti: beati voi, che siete sempre avanti.', 'Diamond flower: lucky you, always first in line.'],
    w: ['Fiore de lattuca: io li sordi li tengo sotto a lu matarazzu.', 'Fiore di lattuga: io i soldi li tengo sotto al materasso.', 'Lettuce flower: I keep my money under the mattress.'] },
];
