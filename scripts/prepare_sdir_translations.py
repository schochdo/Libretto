import json
import re

# Comprehensive dictionary of translations for the 122 stage directions
translations = {
    # Così fan tutte Act 1
    "Metton mano alla spada; fra sé": "They put their hands to their swords; to himself",
    "fra sé; Si sente un tamburo in distanza": "to himself; A drum is heard in the distance",
    "Ecc.; mentre si ripete il coro, Ferrando e Guglielmo entrano nella barca che poi s'allontana tra suon di tamburi ecc. I soldati partono seguiti dagli uomini e dalle donne. Le amanti restano immobili sulla sponda del mare": "Etc.; while the chorus is repeated, Ferrando and Guglielmo board the boat which then departs amid the sound of drums, etc. The soldiers march off followed by the men and women. The lovers remain motionless on the seashore.",
    "frullando il cioccolatte; Si forbe la bocca": "whisking the chocolate; She wipes her mouth",
    "presentando il cioccolatte sopra una guantiera; Dorabella gitta tutto a terra": "presenting the chocolate on a tray; Dorabella flings everything to the floor",
    "ridendo; partono": "laughing; they leave",
    "a Despina; Si ritira": "to Despina; He withdraws",
    "a Dorabella; a Don Alfonso": "to Dorabella; to Don Alfonso",
    "sottovoce a Guglielmo; alle due amanti": "in an undertone to Guglielmo; to the two lovers",
    "come sopra; Ferrando e Guglielmo, portando ciascuno una boccetta, entrano seguiti da Don Alfonso": "as above; Ferrando and Guglielmo, each carrying a phial, enter followed by Don Alfonso",
    "a Don Alfonso; Despina e Don Alfonso partono": "to Don Alfonso; Despina and Don Alfonso leave",
    "fra sé; ad alta voce": "to himself; aloud",
    "sorgendo in piedi; Ferrando a Fiordaligi, e Guglielmo a Dorabella; abbracciano le amanti teneramente e bacian loro la mano": "rising to their feet; Ferrando to Fiordiligi, and Guglielmo to Dorabella; they embrace their lovers tenderly and kiss their hands",
    "fra sé; Ferrando a Fiordiligi, e Guglielmo a Dorabella": "to himself; Ferrando to Fiordiligi, and Guglielmo to Dorabella",

    # Così fan tutte Act 2
    "fra sé; a Despina": "to herself; to Despina",
    "fra sé; alle padrone": "to herself; to the mistresses",
    "fra sé; parte": "to herself; she leaves",
    "a Ferrando e Guglielmo; La barca s'allontana dalla sponda": "to Ferrando and Guglielmo; The boat draws away from the shore",
    "prende per mano Dorabella, mentre Despina prende Fiordiligi; agli amanti; alle signore": "takes Dorabella by the hand, while Despina takes Fiordiligi; to the lovers; to the ladies",
    "mettendosi davanti alle due ragazze; Despina prende la mano di Dorabella, Don Alfonso quella di Fiordiligi; e fan rompere i lacci agli amanti, cui mettono al braccio dei medesimi": "stepping in front of the two girls; Despina takes Dorabella's hand, Don Alfonso takes Fiordiligi's; and they make the lovers untie their ribbons, which they place on the lovers' arms",
    "a parte, sottovoce; partono": "aside, in an undertone; they leave",
    "fra sé; forte": "to himself; loud",
    "fra sé; forte, mostrandole un ciondolo": "to himself; loud, showing her a miniature locket",
    "fra sé; a Dorabella": "to himself; to Dorabella",
    "lietissimo; mesto; parte": "overjoyed; mournful; leaves",
    "furente; vuol partire": "furious; turns to leave",
    "fra sé; a Despina, che ritorna": "to himself; to Despina, who returns",
    "prende la spada dal tavolino, la sfodera, ecc.; s'inginocchia": "takes the sword from the table, draws it, etc.; kneels down",
    "tremando; Don Alfonso trattiene Guglielmo che vorrebbe entrare": "trembling; Don Alfonso restrains Guglielmo who wants to enter",
    "entrando; mentre Don Alfonso canta, i suonatori accordano": "entering; while Don Alfonso sings, the musicians tune their instruments",
    "fra sé; i servi portano un baule": "to himself; the servants bring in a trunk",
    "alle ragazze; vanno per entrare nell'altra camera; le donne li arrestano": "to the girls; they move to enter the other room; the women stop them",
    "fra sé; Ferrando e Guglielmo entrano un momento in camera, poi sortono senza cappello, senza mantelli e senza mustacchi, ma coll'abito finto ecc. e burlano in modo ridicolo le amanti e Despina": "to himself; Ferrando and Guglielmo go into the room for a moment, then emerge without hats, cloaks, or false moustaches, but in their disguise costumes etc., and mock the lovers and Despina in a ridiculous manner",

    # Die Zauberflöte Act 2
    "Tamino, Papageno.": "Tamino, Papageno.",
    "Pause": "Pause",

    # Don Giovanni Act 1
    "con spada e lume; Donn'Anna, udendo la voce del padre, lascia Don Giovanni ed entra in casa.": "with sword and lantern; Donna Anna, hearing her father's voice, releases Don Giovanni and runs into the house.",
    "a Zerlina, a parte; a Leporello, che lo vuol condur seco; a Zerlina; Masetto parte con Leporello ed i contadini": "to Zerlina, aside; to Leporello, who wants to lead him off; to Zerlina; Masetto departs with Leporello and the peasants",
    "forte, a Don Giovanni; a parte, guardando Don Giovanni; Donn'Elvira parte": "aloud, to Don Giovanni; aside, glaring at Don Giovanni; Donna Elvira departs",
    "S'ode un'orchestra in lontananza; Partono": "An orchestra is heard in the distance; They depart",
    "a parte; vengono portati e distribuiti i rinfreschi": "aside; refreshments are brought in and served",
    "a Leporello; Don Ottavio balla il minuetto con Donn'Anna": "to Leporello; Don Ottavio dances the minuet with Donna Anna",
    "a Leporello; a Zerlina; si mette a ballare una Controdanza con Zerlina": "to Leporello; to Zerlina; he begins dancing a contredanse with Zerlina",
    "a Ottavio; a Donn'Anna": "to Ottavio; to Donna Anna",
    "Entra; fra loro": "Enters; among themselves",
    "di dentro; I suonatori partono": "from within; The musicians depart",
    "cavando una pistola; Si cavano la maschera": "drawing a pistol; They remove their masks",

    # Don Giovanni Act 2
    "con collera; Fanno cambio del mantello e del cappello": "in anger; They exchange cloak and hat",
    "fingendo di uccidere qualcheduno; Fuggon assieme": "pretending to slay someone; They flee together",
    "forte; a' suoi; più forte": "loudly; to his men; louder",
    "accennando a destra; accennando a sinistra; ai Contadini; a Masetto; Partono i Contadini da opposte vie": "pointing to the right; pointing to the left; to the peasants; to Masetto; The peasants depart in opposite directions",
    "andando a tentone; sbaglia l'uscita": "groping in the dark; misses the exit",
    "dalla porta senza esser visto; Leporello, nell'uscire, s'incontra con Masetto e Zerlina.": "through the doorway unseen; as Leporello slips out, he bumps into Masetto and Zerlina.",
    "piano a Donna Elvira; a Zerlina; accennando a Donna Elvira; a Don Ottavio, con confusione; additando la porta dov'erasi chiuso per errore; fugge precipitosamente": "softly to Donna Elvira; to Zerlina; gesturing towards Donna Elvira; to Don Ottavio, flustered; pointing to the door where he had locked himself in by mistake; flees headlong",
    "chiamando verso la scena; Si trascina dietro Leporello per tutta la scena.": "calling offstage; He drags Leporello across the entire stage after him.",
    "ad un contadino che passa in fondo della scena:; Il contadino parte.; Fa sforzi per sciogliersi, cade la finestra ove sta legato il capo della corda.; Corre via trascinando seco sedia e finestra.": "to a peasant passing at the back of the stage; The peasant runs off; Leporello struggles to break free, the window frame to which the cord is tied collapses; He bolts away dragging the chair and window frame behind him.",
    "ridendo entra pel muretto; guardando l'orologio": "laughing, leaps over the low wall; looking at his watch",
    "alla statua; la statua china la testa": "to the statue; the statue bows its head",
    "i suonatori cominciano; alludendo ad un pezzo di musica nell'opera «La cosa rara»": "the musicians begin; referring to a musical piece from the opera 'Una cosa rara'",
    "muta il piatto; alludendo ad altr'opera di titolo «Fra due litiganti il terzo gode»": "changes the dish; referring to another opera titled 'Fra i due litiganti il terzo gode'",
    "alzandosi e facendo alzare Donna Elvira; con affettata tenerezza": "rising and helping Donna Elvira up; with affected tenderness",
    "entra spaventato e chiude l'uscio; imitando i passi del Commendatore.": "rushes in terrified and slams the door shut; imitating the heavy footsteps of the Commendatore.",

    # La traviata Act 1
    "ad Alfredo; I servi frattanto avranno imbandito le vivande": "to Alfredo; Meanwhile the servants have served the dishes",
    "ai servi; Un servo accenna di sì": "to the servants; A servant nods yes",
    "Siedono in modo che Violetta resti tra Alfredo e Gastone, di fronte vi sarà Flora, tra il Marchese ed il Barone, gli altri siedono a piacere. V'ha un momento di silenzio; frattanto passano i piatti, e Violetta e Gastone parlano sottovoce tra loro, poi:": "They sit so that Violetta is between Alfredo and Gastone, opposite them sits Flora between the Marquis and the Baron, and the others sit as they please. There is a moment of silence; meanwhile dishes are served, and Violetta and Gastone whisper together, then:",
    "Il Barone accenna di no; ad Alfredo": "The Baron shakes his head; to Alfredo",
    "guardandosi allo specchio; Volgendosi, s'accorge d'Alfredo": "looking into the mirror; Turning around, she notices Alfredo",

    # La traviata Act 2
    "la prende; Annina e Giuseppe escono": "takes it; Annina and Giuseppe exit",
    "leggendo la lettera; Getta il foglio sul tavolino e siede": "reading the letter; She throws the sheet onto the small table and sits",
    "alzandosi risentita; per uscire": "rising indignantly; turns to leave",
    "con estremo dolore; a Germont, piangendo": "with extreme grief; to Germont, weeping",
    "S'abbracciano; Indicandogli il giardino, va per scrivere": "They embrace; Pointing him to the garden, she goes to write",
    "Annina parte; Scrive e poi suggella": "Annina departs; She writes and then seals the letter",
    "molto agitata; mal frenato il pianto": "greatly agitated; barely holding back her tears",
    "sforzandosi; Corre in giardino": "forcing herself to remain calm; Runs into the garden",
    "Si vede il padre attraversare in lontananza il giardino; per uscire": "His father is seen walking across the garden in the distance; turns to leave",
    "Apre e legge; come fulminato grida; Volgendosi si trova a fronte del padre, nelle cui braccia si abbandona esclamando:": "He opens and reads it; cries out as if struck by lightning; Turning around, he finds himself face-to-face with his father, into whose arms he falls, crying out:",
    "Scuotendosi, getta a caso gli occhi sulla tavola, vede la lettera di Flora, esclama:; Fugge precipitoso": "Pulling himself together, his eyes fall by chance on the table, he sees Flora's letter and cries out:; Flees headlong",
    "Prendono la mano di Flora e l'osservano; Fanno lo stesso al Marchese": "They take Flora's hand and inspect it; They do the same to the Marquis",
    "a Violetta, facendola sedere presso di sé sul divano; Il Dottore si avvicina ad esse, che sommessamente conversano. Il Marchese si trattiene a parte col Barone, Gastone taglia, Alfredo ed altri puntano, altri passeggiano": "to Violetta, having her sit beside her on the sofa; The Doctor approaches them as they quietly converse. The Marquis talks aside with the Baron, Gastone deals the cards, Alfredo and others place bets, while others stroll about",

    # La traviata Act 3
    "piano a parte; Esce": "softly aside; Exits",
    "Trae dal seno una lettera; desolata; Si alza; Si guarda allo specchio; Siede": "Takes a letter from her bosom; desolate; She rises; Looks into the mirror; Sits down",
    "Andando verso l'uscio; Alfredo comparisce pallido per la commozione, ed ambedue, gettandosi le braccia al collo, esclamano:": "Going toward the doorway; Alfredo appears, pale with emotion, and both, throwing their arms around each other's neck, cry out:",
    "sforzandosi; sforzandosi": "forcing herself; forcing herself",
    "alzandosi; Annina le presenta una veste ch'ella fa per indossare e impedita dalla debolezza, esclama:; Getta con dispetto la veste e ricade sulla sedia": "rising; Annina brings her a gown which she attempts to put on, but overcome by weakness, she cries out:; She flings the gown away in despair and collapses back into the chair",
    "ad Annina; sorgendo impetuosa": "to Annina; rising impetuously",
    "trasalendo; Ricade sul canapè": "startled; Collapses back onto the sofa",

    # Madama Butterfly
    "sorridendo infantilmente": "smiling childishly",
    "Butterfly, invita il Console a sedere presso il tavolino: Sharpless si lascia cadere grottescamente su di un cuscino: Butterfly si siede dall'altra parte e sorride maliziosamente dietro il ventaglio vedendo l'imbarazzo del Console; poi con molta grazia gli chiede:": "Butterfly invites the Consul to sit near the small table; Sharpless sinks awkwardly onto a cushion; Butterfly sits on the opposite side and smiles mischievously behind her fan seeing the Consul's embarrassment; then with great charm she asks him:",
    "Yamadori, dopo aver salutato Sharpless, sospirando, se ne va, sale nel palanchino e si allontana seguito dai servi e da Goro. Butterfly ride ancora dietro il ventaglio. Sharpless siede sullo sgabello, assume un fare grave, serio, poi con gran rispetto ed una certa commozione invita Butterfly a sedere, e torna a tirar fuori di tasca la lettera.": "Yamadori, having bowed to Sharpless, departs with a sigh, steps into his palanquin, and moves away followed by the servants and Goro. Butterfly is still giggling behind her fan. Sharpless sits on the stool, adopts a grave, serious manner, then with deep respect and visible emotion invites Butterfly to be seated, and takes the letter from his pocket once again.",
    "indicando mano mano, con dolcezza e con un po' di agitazione": "pointing step by step, with tenderness and slight agitation",

    # Le nozze di Figaro Act 1
    "riverenza; riverenze": "curtsey; curtseys",
    "Il Conte vuol nascondersi dietro il sedile: Susanna si frappone tra il paggio e lui: il Conte la spinge dolcemente. Ella rincula, intanto il paggio passa al davanti del sedile, si mette dentro in piedi, Susanna il ricopre colla vestaglia.": "The Count tries to hide behind the armchair; Susanna steps between him and the page; the Count pushes her gently. She steps back, while the page slips into the front of the armchair, curls up on it, and Susanna covers him with the dressing gown.",
    "quasi svenuta; sostenendola": "almost fainting; supporting her",
    "rinviene; staccandosi da tutti due": "recovering; pulling away from both of them",
    "lo alza; Il Conte vuol partire, Susanna e Figaro l'arrestano.": "lifts it; The Count turns to leave, Susanna and Figaro restrain him.",

    # Le nozze di Figaro Act 2
    "si misura con Cherubin; gli cava il manto": "measures herself against Cherubino; takes off his cloak",
    "seguita ad acconciarlo ed a porgli la cuffia; piano alla Contessa": "continues styling his hair and fitting the bonnet on him; softly to the Countess",
    "prende la chiave; corre ad aprire al Conte": "takes the key; runs to open the door for the Count",
    "accostandosi or ad una, or ad un'altra porta; Cherubino accostandosi or ad una, or ad un'altra porta": "hurrying first to one door, then to another; Cherubino hurrying first to one door, then to another",
    "affacciandosi alla finestra; facendo moto di saltar giù": "looking out the window; making a motion to jump down",
    "si scioglie; salta fuori": "breaks free; jumps out",
    "a Figaro; mostrandogli il foglio": "to Figaro; showing him the paper",
    "additando la camera delle serve; fingendo d'aversi stroppiato il piede": "pointing to the servants' room; pretending to have twisted his foot",
    "piano alla Contessa e Susanna; piano a Figaro": "softly to the Countess and Susanna; softly to Figaro",
    "a Figaro; ad Antonio; ad Antonio": "to Figaro; to Antonio; to Antonio",

    # Le nozze di Figaro Act 3
    "si volge vedendo Figaro che abbraccia Marcellina; vuol partire": "turns around seeing Figaro embracing Marcellina; turns to leave",
    "a Susanna; Corrono tutti quattro ad abbracciarsi; Il Conte e Don Curzio partono.": "to Susanna; All four rush to embrace each other; The Count and Don Curzio depart.",
    "finge di drizzarsi la gamba e poi si prova a ballare; vuol partire, il Conte lo richiama": "pretends to straighten his leg and tries to dance; turns to leave, but the Count calls him back",
    "a Susanna che fa de' motti a Figaro; prende per mano Cherubino e lo presenta a Figaro": "to Susanna who makes gestures to Figaro; takes Cherubino by the hand and presents him to Figaro",
    "I figuranti ballano. Susanna essendo in ginocchio durante il duo, tira il Conte per l'abito, gli mostra il bigliettino, dopo passa la mano dal lato degli spettatori alla testa, dove pare che il Conte le aggiusti il cappello, e gli dà il biglietto. Il Conte se lo mette furtivamente in seno, Susanna s'alza, e gli fa una riverenza. Figaro viene a riceverla, e si balla il fandango. Marecellina s'alza un po' più tardi. Bartolo viene a riceverla dalle mani della Contessa.": "The extras dance. Susanna, being on her knees during the duet, tugs the Count's coat, shows him the note, then moves her hand on the audience's side to her head, where the Count appears to adjust her hat, and slips him the note. The Count surreptitiously tucks it into his breast; Susanna rises and curtseys to him. Figaro comes to take her, and the fandango is danced. Marcellina rises a little later; Bartolo receives her from the Countess's hands.",
    "vede tutto e dice a Susanna; Il Conte legge, bacia il biglietto, cerca la spilla, la trova e se la mette alla manica del saio.": "sees everything and whispers to Susanna; The Count reads, kisses the note, looks for the pin, finds it and pins it to the sleeve of his coat.",

    # Le nozze di Figaro Act 4
    "alla Contessa; le prende la mano e l'accarezza": "to the Countess; takes her hand and caresses it",
    "volendo dar un bacio alla Contessa; Il Conte, mettendosi tra la Contessa ed il paggio, riceve il bacio.; Cherubino entra da Barbarina.": "trying to kiss the Countess; The Count, stepping between the Countess and the page, receives the kiss; Cherubino darts into Barbarina's room.",
    "ancor uno; lo schiaffeggia a tempo": "one more; slaps him right on cue",

    # Tosca Act 2
    "Sciarrone rientra e subito appare Cavaradossi svenuto, portato dai birri che lo depongono sul canapè. Tosca corre a lui, ma l'orrore della vista dell'amante insanguinato è così forte, ch'essa sgomentata si copre il volto per non vederlo - poi, vergognosa di questa sua debolezza, si inginocchia presso di lui, baciandolo e piangendo. Sciarrone, il Giudice, Roberti, lo Scrivano escono dal fondo, mentre, ad un cenno di Scarpia, Spoletta ed i birri si fermano.": "Sciarrone re-enters, and immediately Cavaradossi appears unconscious, carried in by the gendarmes who lay him upon the sofa. Tosca rushes to him, but the horror of seeing her bloodied lover is so overpowering that, stricken with terror, she covers her face—then, ashamed of her weakness, she kneels beside him, kissing him and weeping. Sciarrone, the Judge, Roberti, and the Clerk exit at the back, while at a gesture from Scarpia, Spoletta and the guards halt.",
    "Finalmente ha potuto prendere il coltello, che dissimula dietro di sé appoggiandosi alla tavola e sempre sorvegliando Scarpia. Questi ha finito di scrivere il salvacondotto, vi mette il sigillo, ripiega il foglio: quindi aprendo le braccia si avvicina a Tosca per avvincerla a sé.": "At last she has managed to grasp the knife, concealing it behind her back as she leans against the table, keeping her eyes fixed on Scarpia. He finishes writing the safe-conduct, stamps it with the seal, and folds the paper; then, opening his arms, he approaches Tosca to clasp her to his chest.",

    # Tosca Act 3
    "Cavaradossi segue l' Ufficiale dopo aver salutato Tosca, la quale si colloca a sinistra, nella casamatta, in modo però da poter spiare quanto succede sulla piattaforma. Essa vede l'Ufficiale ed il Sergente che conducono Cavaradossi presso il muro di faccia a lei; il Sergente vuol porre la benda agli occhi di Cavaradossi: questi, sorridendo, rifiuta. - Tali lugubri preparativi stancano la pazienza di Tosca.": "Cavaradossi follows the Officer after bidding farewell to Tosca, who positions herself to the left inside the casemate, in such a way that she can watch what happens on the platform. She watches the Officer and Sergeant lead Cavaradossi to the wall opposite her; the Sergeant attempts to blindfold Cavaradossi, who smilingly refuses. These grim preparations wear out Tosca's patience."
}

with open("scripts/stage_direction_translations.json", "w") as f:
    json.dump(translations, f, indent=2, ensure_ascii=False)

print(f"Dictionary saved with {len(translations)} entries.")
