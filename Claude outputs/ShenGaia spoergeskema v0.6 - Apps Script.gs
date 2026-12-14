/**
 * ShenGaia – spørgeskema version 0.6
 * Kort feedbackskema med kun "need-to-know"-spørgsmål.
 * Tilsagn og støtteerklæring gives stadig i popups på siden. Popuppen er uændret.
 *
 * Det er nyt i forhold til version 0.5:
 *  - Alle får samme vurdering af oplægget (6 spørgsmål, heraf 2 med fritekst).
 *  - Rollespørgsmålet kommer efter vurderingen. Kun virksomheder får de sidste spørgsmål,
 *    alle andre sender skemaet direkte.
 *  - "Hvad gav mest tillid?" er afkrydsning. Svarmulighederne følger Suchmans (1995) tre former
 *    for legitimitet (se kommentaren ved spørgsmålet), så svarene kan tælles og kobles til teorien.
 *  - Barrierer og bidrag ud over penge er afkrydsning og kun for virksomheder.
 *  - Fjernet: kendskab til CO₂-kreditter, beslutningstager, organisationstype, "mest tillid" som
 *    fritekst, "ændre én ting" (er lagt sammen med "tvivl") og det dobbelte virksomhedsnavn.
 *
 * Antal spørgsmål (ud over det forudfyldte om tilsagn/støtteerklæring):
 *  - Studerende, fagfolk og andre: 6
 *  - Virksomheder: 11 + tilbud om støtteerklæring
 *
 * Sådan bruges scriptet:
 * 1. Gå til https://script.google.com og log ind med samme Gmail-konto som v0.5.
 * 2. Klik "Nyt projekt", slet den tomme kode, og indsæt hele denne fil.
 * 3. Tjek teksten i FORDELING herunder, så den passer med siden.
 * 4. Vælg funktionen "byggSkema" øverst, og klik "Kør". Godkend adgangen.
 * 5. Åbn "Udførelseslog". De to links til "Giv feedback" skal sættes ind i OPSAETNING i
 *    CTA-koden (feedbackEfterTilsagn og feedbackEfterStoette), ligesom ved v0.5.
 *    Linket i menuen "Giv feedback ↗" skal også skiftes til det nye link uden forudfyldt svar.
 *
 * Scriptet ændrer ikke v0.5. Det opretter en ny formular med sit eget svarark.
 * Kør det kun én gang.
 */
function byggSkema() {
  var MAIL = 'kontakt@shengaia.com';
  var PRIVATLIV = 'https://kaspershengaia.github.io/ShenGaia-Prototype/#privatliv';

  // TJEK: Skal passe med det, der står på siden og i opgaven.
  var FORDELING = 'Ud af hver 100 kr. fra kreditsalget går 46,50 kr. til landmændene, ' +
    '2,50 kr. til lokalsamfundet og 1 kr. til distributøren.';

  var form = FormApp.create('ShenGaia – Feedback på oplægget (version 0.6)');
  form.setTitle('ShenGaia – Hvad synes du om oplægget?');
  form.setDescription(
    'Tak, fordi du har læst vores oplæg. Skemaet tager 3-4 minutter, og de fleste spørgsmål er klik.\n\n' +
    'Du kan svare uden navn. Svarene bruges i vores bachelorprojekt på UCL og til at udvikle ShenGaia. ' +
    'Læs, hvordan vi behandler oplysningerne: ' + PRIVATLIV);
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setAllowResponseEdits(false);
  form.setConfirmationMessage(
    'Tak for dit svar. Det hjælper os rigtig meget. Du er altid velkommen til at skrive til os på ' + MAIL + '.');

  // ---------- Hjælpefunktioner ----------
  var skala = function (titel, lav, hoej, maks, hjaelp) {
    var it = form.addScaleItem().setTitle(titel).setBounds(1, maks).setLabels(lav, hoej);
    if (hjaelp) it.setHelpText(hjaelp);
    return it;
  };
  var lang = function (titel, hjaelp) {
    var it = form.addParagraphTextItem().setTitle(titel);
    if (hjaelp) it.setHelpText(hjaelp);
    return it;
  };
  var kort = function (titel, hjaelp) {
    var it = form.addTextItem().setTitle(titel);
    if (hjaelp) it.setHelpText(hjaelp);
    return it;
  };
  var afkryds = function (titel, muligheder, hjaelp, maks) {
    var it = form.addCheckboxItem().setTitle(titel).setChoiceValues(muligheder).showOtherOption(true);
    if (hjaelp) it.setHelpText(hjaelp);
    if (maks) it.setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(maks).build());
    return it;
  };

  // =====================================================================
  // SIDE 1: VURDERING AF OPLÆGGET (alle)
  // =====================================================================

  // Udfyldes automatisk af knappen på siden. Bruges kun i analysen, ikke til at styre vejen.
  form.addMultipleChoiceItem()
    .setTitle('Har du givet et tilsagn eller en støtteerklæring på siden?')
    .setHelpText('Er feltet allerede udfyldt, skal du ikke gøre noget.')
    .setChoiceValues(['Ja, et betinget tilsagn', 'Ja, en støtteerklæring', 'Nej, ingen af delene'])
    .setRequired(true);

  // Formidling
  lang('Forklar med dine egne ord, hvad ShenGaia tilbyder',
    'Et par linjer er rigeligt. Der er ingen forkerte svar.')
    .setRequired(true);

  // Underspørgsmål 2
  skala('Hvor troværdig virker ShenGaia som samarbejdspartner?',
    'Ikke troværdig', 'Meget troværdig', 5)
    .setRequired(true);

  // Underspørgsmål 2. Svarmulighederne følger Suchman (1995):
  //   Pragmatisk legitimitet: de to første
  //   Moralsk legitimitet:    de tre næste
  //   Kognitiv legitimitet:   de fire sidste
  // Rækkefølgen kan blandes i formularens indstillinger, hvis I vil undgå, at de første vælges oftest.
  afkryds('Hvad i oplægget gav dig mest tillid?', [
    'Det, man selv får ud af at være med',
    'At piloten er et lille og afgrænset første skridt',
    'Fordelingen af indtægten til landmænd og lokalsamfund',
    'At landmændene selv bestemmer over den lokale pulje',
    'At I er åbne om det, der ikke er på plads endnu',
    'Samarbejdet med Dennis Osadebay University',
    'Rådgiverne i Nigeria og Danmark',
    'Dokumentationen og sporbarheden fra biomasse til mark',
    'Teamet og jeres historie'
  ], 'Vælg højst tre.', 3);

  // Moralsk legitimitet
  skala('Hvor rimelig synes du fordelingen af indtægten fra kreditsalget er?',
    'Slet ikke rimelig', 'Meget rimelig', 5, FORDELING)
    .setRequired(true);

  // Formidling og underspørgsmål 2
  lang('Hvad rejste mest tvivl, eller hvad ville du ændre i oplægget?');

  // =====================================================================
  // SIDE 2: HVEM ER DU? (alle, styrer vejen)
  // =====================================================================
  form.addPageBreakItem().setTitle('Hvem er du?');
  var rolle = form.addMultipleChoiceItem()
    .setTitle('Hvilken af disse beskriver dig bedst?')
    .setHelpText('Repræsenterer du en virksomhed, får du et par spørgsmål mere. Ellers er du færdig her.')
    .setRequired(true);

  // =====================================================================
  // SIDE 3: OM JERES VIRKSOMHED (kun virksomheder)
  // =====================================================================
  var pVirk = form.addPageBreakItem().setTitle('Om jeres virksomhed')
    .setHelpText('De sidste spørgsmål. De hjælper os med at finde ud af, hvem ShenGaia passer bedst til, ' +
      'og hvad der skal til for et samarbejde.');

  // Segmentering
  form.addMultipleChoiceItem()
    .setTitle('Hvor mange ansatte har I?')
    .setChoiceValues(['1–9', '10–49', '50–249', '250 eller flere'])
    .setRequired(true);

  // Kvadrantmodellen, X-aksen
  skala('Hvor teknologisk og vidensintensiv er jeres virksomhed?', 'Meget lidt', 'Meget', 10,
    'Tænk på, hvor meget jeres forretning bygger på teknologi og højtuddannede medarbejdere. ' +
    'Et lokalt familieejet bageri ligger måske omkring 2, en virksomhed der udvikler robotter omkring 10.')
    .setRequired(true);

  // Kvadrantmodellen, Y-aksen
  skala('Hvor meget er jeres virksomhed drevet af et formål ud over at tjene penge?',
    'Slet ikke', 'Det er kernen i alt, vi gør', 10, 'Fx klima, mennesker eller lokalsamfund.')
    .setRequired(true);

  // Underspørgsmål 2 og 3 (barrierer, inkl. fravalgsgrunde)
  afkryds('Hvad holder jer tilbage fra at give et tilsagn lige nu?', [
    'Det passer ikke i vores budget lige nu',
    'Vi vil se resultater fra piloten først',
    'Det passer ikke til vores strategi',
    'Vi er i tvivl om troværdigheden',
    'Der mangler dokumentation for effekten',
    'Det er uklart, hvem der har ansvaret for hvad',
    'Risikoen for vores omdømme er for stor',
    'Det skal drøftes internt først'
  ], 'Vælg gerne flere. Spring over, hvis I allerede har givet et tilsagn.');

  // Underspørgsmål 1 og 3 (eksisterende midler og netværk)
  afkryds('Hvad kunne I bidrage med ud over penge?', [
    'Faglig viden og sparring',
    'Netværk og kontakter',
    'Adgang til kunder eller markeder',
    'Dokumentation og certificering',
    'Synlighed og kommunikation',
    'Teknologi eller produktion',
    'Ingen på nuværende tidspunkt'
  ], 'Vælg gerne flere.');

  var tilbud = form.addMultipleChoiceItem()
    .setTitle('Vil I give en uforpligtende støtteerklæring?')
    .setHelpText('Den er gratis og binder jer ikke til noget. Den viser fonde og andre virksomheder, ' +
      'at der er opbakning til piloten.')
    .setRequired(true);

  // =====================================================================
  // SIDE 4: STØTTEERKLÆRING (kun dem, der siger ja)
  // =====================================================================
  var pStoette = form.addPageBreakItem().setTitle('Jeres støtteerklæring');
  kort('Virksomhedens navn').setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Må vi kontakte jer på et senere tidspunkt?')
    .setChoiceValues(['Ja', 'Nej'])
    .setRequired(true);
  kort('Kontaktperson (valgfrit)', 'Kun hvis vi må kontakte jer.');
  form.addTextItem().setTitle('Mail (valgfrit)').setHelpText('Kun hvis vi må kontakte jer.')
    .setValidation(FormApp.createTextValidation()
      .setHelpText('Skriv en gyldig mailadresse.')
      .requireTextIsEmail().build());

  // =====================================================================
  // FORGRENING
  // =====================================================================
  var SEND = FormApp.PageNavigationType.SUBMIT;

  rolle.setChoices([
    rolle.createChoice('Jeg repræsenterer en virksomhed, der kunne støtte piloten eller købe CO₂-kreditter', pVirk),
    rolle.createChoice('Jeg arbejder fagligt med klima, landbrug eller CO₂-kreditter', SEND),
    rolle.createChoice('Jeg er studerende eller underviser', SEND),
    rolle.createChoice('Andet', SEND)
  ]);

  tilbud.setChoices([
    tilbud.createChoice('Ja, gerne', pStoette),
    tilbud.createChoice('Nej tak', SEND),
    tilbud.createChoice('Det har vi allerede gjort på siden', SEND)
  ]);
  // Siden "Jeres støtteerklæring" er den sidste, så den sender skemaet af sig selv.

  // =====================================================================
  // LINKS TIL KNAPPERNE PÅ SIDEN
  // =====================================================================
  var givet = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE)[0].asMultipleChoiceItem();
  var efterTilsagn = form.createResponse()
    .withItemResponse(givet.createResponse('Ja, et betinget tilsagn'))
    .toPrefilledUrl();
  var efterStoette = form.createResponse()
    .withItemResponse(givet.createResponse('Ja, en støtteerklæring'))
    .toPrefilledUrl();
  var udenNoget = form.createResponse()
    .withItemResponse(givet.createResponse('Nej, ingen af delene'))
    .toPrefilledUrl();

  Logger.log('Rediger formularen: ' + form.getEditUrl());
  Logger.log('Link til "Fortæl os, hvad I synes" på forsiden: ' + udenNoget);
  Logger.log('Link til "Giv feedback" efter et tilsagn: ' + efterTilsagn);
  Logger.log('Link til "Giv feedback" efter en støtteerklæring: ' + efterStoette);
  Logger.log('Link uden forudfyldt svar (menuen og mails): ' + form.getPublishedUrl());
}
