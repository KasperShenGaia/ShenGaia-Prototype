// Indhold til prototypen. Ret tekster og tal her uden at røre resten af koden.
// Alle tal i partiet er fiktive og kun til illustration.

window.SHENGAIA = {
  // Billeder i karrusellen øverst. Skift et billede ved at lægge filen i assets/billeder
  // og rette "billede" herunder, fx "assets/billeder/raavare.jpg".
  karrusel: [
    {
      billede: "assets/billeder/raavare.svg",
      alt: "Bunker af palmekerneskaller ved pyrolyseanlægget",
      titel: "Restprodukt bliver ressource",
      tekst: "Restprodukter fra palmeolieindustrien skal bruges til at lave biokul."
    },
    {
      billede: "assets/billeder/biokul-haender.svg",
      alt: "Hænder der holder biokul over mørk jord",
      titel: "Dokumenteret kvalitet",
      tekst: "Hvert parti skal dokumenteres, testes for kvalitet og blandes med gødning til biokulbaseret gødning (BBF)."
    },
    {
      billede: "assets/billeder/mark.svg",
      alt: "Frodige afgrøder på en mark i Nigeria",
      titel: "Kulstof der bliver i jorden",
      tekst: "Gødningen skal bruges i landbrugsjord, hvor kulstoffet bindes i hundreder af år og kan sælges som CO₂-kreditter."
    },
    {
      billede: "assets/billeder/landmaend.svg",
      alt: "Lokale landmænd og operatører ved anlægget",
      titel: "Værdi der bliver lokalt",
      tekst: "Landmændene skal have del i indtægten fra solgte CO₂-kreditter og gødning af høj kvalitet til deres marker."
    }
  ],

  // Faserne i det animerede kredsløb. ikon kan være palme, saek, anlaeg, biokul, lastbil eller spire.
  kredslob: [
    {
      ikon: "palme",
      titel: "Palmeolieplantagen",
      tekst: "Bønderne dyrker oliepalmer. Der er mange restprodukter fra olieproduktionen, som de kan sælge til os og opnå ekstra indkomst."
    },
    {
      ikon: "saek",
      titel: "Indsamling",
      tekst: "Biomassen skal opsamles hos landmændene, som bliver registreret i et register. Hvert parti skal spores helt fra kilden med type og mængde."
    },
    {
      ikon: "anlaeg",
      titel: "Pyrolyse",
      tekst: "Biomassen skal omdannes til biokul og syngas i en pyrolyseproces. Biokullet bruges til at lave gødning, mens syngassen giver energi til processen."
    },
    {
      ikon: "biokul",
      titel: "Biokul og gødning",
      tekst: "Biokullet skal blandes med gødning. Kulstoffet måles og kan sælges som CO₂-kredit til danske virksomheder."
    },
    {
      ikon: "lastbil",
      titel: "Distribution",
      tekst: "Gødningen skal sælges gennem lokale distributører som Feraj Ventures."
    },
    {
      ikon: "spire",
      titel: "Tilbage på marken",
      tekst: "Gødningen skal spredes på bøndernes egne plantager og sælges til andre landmænd. En andel af indtægten fra CO₂-kreditterne skal gå tilbage til landmændene gennem en pulje, hvor de selv har indflydelse på, hvordan pengene bruges."
    }
  ]
};
