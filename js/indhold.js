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
      tekst: "Restprodukter fra palmeolieindustrien bruges til at lave biokul."
    },
    {
      billede: "assets/billeder/biokul-haender.svg",
      alt: "Hænder der holder biokul over mørk jord",
      titel: "Dokumenteret kvalitet",
      tekst: "Hvert parti dokumenteres og testes for kvalitet og blandes med gødning til biokulbaseret gødning (BBF)."
    },
    {
      billede: "assets/billeder/mark.svg",
      alt: "Frodige afgrøder på en mark i Nigeria",
      titel: "Kulstof der bliver i jorden",
      tekst: "Gødningen bruges i landbrugsjord, hvor kulstoffet bindes i hundreder af år og sælges som CO₂-kreditter."
    },
    {
      billede: "assets/billeder/landmaend.svg",
      alt: "Lokale landmænd og operatører ved anlægget",
      titel: "Værdi der bliver lokalt",
      tekst: "Landmænd får del i omsætningen fra solgte CO₂-kreditter og gødning af høj kvalitet til deres marker."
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
      tekst: "Biomassen opsamles hos landmændene, som er registreret i et register. Hvert parti spores helt fra kilden med type og mængde."
    },
    {
      ikon: "anlaeg",
      titel: "Pyrolyse",
      tekst: "Biomassen omdannes til biokul og syngas i en pyrolyseproces. Biokullet bruges til at lave gødning, mens syngassen giver energi til processen."
    },
    {
      ikon: "biokul",
      titel: "Biokul og gødning",
      tekst: "Biokullet blandes med gødning. Kulstoffet måles og kan sælges som CO₂-kredit til danske virksomheder."
    },
    {
      ikon: "lastbil",
      titel: "Distribution",
      tekst: "Gødningen sælges gennem lokale distributører som Feraj Ventures."
    },
    {
      ikon: "spire",
      titel: "Tilbage på marken",
      tekst: "Gødningen spredes på bøndernes egne plantager og sælges også til andre landmænd. En andel af indtægten fra CO₂-kreditterne går tilbage til landmændene i form af en pulje, der hjælper dem i deres erhverv."
    }
  ],

  // People, Planet, Profit
  ppp: [
    {
      titel: "People",
      tekst: "Ekstra indtægt for palmeoliebønder, lokale jobs og en fælles pulje fra kreditsalget, som landmændene får del i."
    },
    {
      titel: "Planet",
      tekst: "Restbiomasse, der ellers brændes af, bliver til biokul, som binder kulstof i jorden i hundreder af år."
    },
    {
      titel: "Profit",
      tekst: "To indtægter, biokulbaseret gødning og CO₂-kreditter, som sammen skal bære forretningen."
    }
  ]
};
