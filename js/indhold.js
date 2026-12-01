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
  ],

  parti: {
    id: "SG-2027-001",
    trin: [
      {
        titel: "Indsamling",
        tekst: "Skaller fra palmekerner indsamles hos et kooperativ af palmeoliebønder.",
        hvorfor: "Vi dokumenterer hvor og af hvem biomassen er produceret, så vi kan stå inde for, hvordan folk bliver behandlet (governance), og for at der ikke er ryddet skov.",
        data: [
          ["Parti-ID", "SG-2027-001"],
          ["Leverandør", "Kooperativ A, Delta State"],
          ["Biomasse", "Skaller fra palmekerner"],
          ["Vægt", "1.000 kg"],
          ["Fugtindhold", "12 %"],
          ["Dato", "2. februar 2027"]
        ]
      },
      {
        titel: "Pyrolyse",
        tekst: "Skallerne omdannes til biokul i ShenGaias kontinuerlige anlæg.",
        hvorfor: "Temperatur og tid afgør kvaliteten, og hvor stabilt kulstoffet er.",
        data: [
          ["Anlæg", "ShenGaia pilotanlæg"],
          ["Temperatur", "550 °C"],
          ["Opholdstid", "20 min"],
          ["Biomasse ind", "1.000 kg"],
          ["Biokul ud", "280 kg"],
          ["Energikilde", "Solceller og renset syngas"]
        ]
      },
      {
        titel: "Analyse",
        tekst: "En prøve fra partiet analyseres på laboratorium.",
        hvorfor: "Viser hvor meget kulstof der er bundet, og at biokullet er sikkert at bruge i landbruget.",
        data: [
          ["Kulstofindhold", "78 %"],
          ["H/C-forhold", "0,4"],
          ["pH", "9,5"],
          ["Laboratorium", "Under afklaring"]
        ]
      },
      {
        titel: "Gødning",
        tekst: "Biokullet blandes med gødning og leveres til distributøren.",
        hvorfor: "Partiet følges videre, så det kan spores helt ud til den, der bruger det.",
        data: [
          ["Biokul i blandingen", "280 kg"],
          ["Færdig gødning", "1.400 kg"],
          ["Aftager", "Feraj Ventures"],
          ["Leveret", "20. februar 2027"]
        ]
      },
      {
        titel: "Marken",
        tekst: "Gødningen bruges på marker hos palmeoliebønderne og hos andre landmænd.",
        hvorfor: "Kreditten kræver, at biokullet ender i jorden.",
        data: [
          ["Bruger", "Bonde i Kooperativ A"],
          ["Areal", "2 ha"],
          ["Jordtype", "Sandet og sur"],
          ["pH før", "5,2"],
          ["Udbragt", "3. marts 2027"]
        ]
      },
      {
        titel: "CO₂-kredit",
        tekst: "Det bundne kulstof beregnes og udstedes som kredit.",
        hvorfor: "Køberen kan se præcis hvilket parti, hvilken mark og hvilken beregning kreditten bygger på.",
        data: [
          ["Bundet kulstof", "218 kg"],
          ["Svarer til", "800 kg CO₂"],
          ["Fradrag for usikkerhed", "25 %"],
          ["Kredit", "0,6 ton CO₂"],
          ["Standard og register", "Under afklaring"],
          ["Køber", "Dansk virksomhed"]
        ]
      }
    ]
  }
};
