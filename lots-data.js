/* =========================================================================
   lots-data.js — Source unique des lots (statuts, surfaces, médias)
   Les Jardins de Sade · 21/23 rue Sade, Antibes
   Statuts : apartment → 'disponible' | 'offre' ; commerce → 'louer' | 'resa'
   Surfaces commerciales publiées ; surfacePlan = métré plans APS indice D (03.12.2026).
   ========================================================================= */
window.ARTHAUD_LOTS = {
 "program": {
  "name": "Les Jardins de Sade",
  "capacity": 21
 },
 "lots": [
  {
   "ref": "JDS-THYM",
   "key": "thym",
   "name": "Appartement Thym",
   "kind": "apartment",
   "status": "disponible",
   "floor": "R+2",
   "type": "T2",
   "surface": 29.85,
   "budget": "inf-400k",
   "band": "inf-40",
   "price": "365 000 €",
   "surfacePlan": 29.35,
   "views3dOld": true,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-thym-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-thym-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "views": [
    {
     "slug": "salon",
     "fr": "Séjour",
     "en": "Living room",
     "small": {
      "src": "/assets/img/sade/3d/thym-salon-800.webp",
      "w": 800,
      "h": 597
     },
     "large": {
      "src": "/assets/img/sade/3d/thym-salon-1200.webp",
      "w": 1200,
      "h": 896
     },
     "de": "Wohnzimmer",
     "sv": "Vardagsrum",
     "nb": "Stue"
    },
    {
     "slug": "salon-2",
     "fr": "Séjour, coin télévision",
     "en": "Living room, TV corner",
     "small": {
      "src": "/assets/img/sade/3d/thym-salon-2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/thym-salon-2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Wohnzimmer, TV-Ecke",
     "sv": "Vardagsrum, tv-hörna",
     "nb": "Stue, TV-krok"
    },
    {
     "slug": "cuisine",
     "fr": "Cuisine ouverte",
     "en": "Open kitchen",
     "small": {
      "src": "/assets/img/sade/3d/thym-cuisine-800.webp",
      "w": 800,
      "h": 597
     },
     "large": {
      "src": "/assets/img/sade/3d/thym-cuisine-1200.webp",
      "w": 1200,
      "h": 896
     },
     "de": "Offene Küche",
     "sv": "Öppet kök",
     "nb": "Åpent kjøkken"
    },
    {
     "slug": "chambre",
     "fr": "Chambre",
     "en": "Bedroom",
     "small": {
      "src": "/assets/img/sade/3d/thym-chambre-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/thym-chambre-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer",
     "sv": "Sovrum",
     "nb": "Soverom"
    },
    {
     "slug": "salle-eau",
     "fr": "Salle d'eau",
     "en": "Shower room",
     "small": {
      "src": "/assets/img/sade/3d/thym-salle-eau-800.webp",
      "w": 800,
      "h": 1071
     },
     "large": {
      "src": "/assets/img/sade/3d/thym-salle-eau-896.webp",
      "w": 896,
      "h": 1200
     },
     "de": "Duschbad",
     "sv": "Duschrum",
     "nb": "Bad med dusj"
    }
   ],
   "cover": "salon",
   "slug": {
    "fr": "appartement-thym",
    "en": "apartment-thym",
    "de": "wohnung-thym",
    "sv": "lagenhet-thym",
    "nb": "leilighet-thym"
   }
  },
  {
   "ref": "JDS-MYRTE",
   "key": "myrte",
   "name": "Appartement Myrte",
   "kind": "apartment",
   "status": "disponible",
   "floor": "R+2",
   "type": "T2",
   "surface": 27.95,
   "budget": "inf-400k",
   "band": "inf-40",
   "price": "395 000 €",
   "surfacePlan": 27.3,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-myrte-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-myrte-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "views": [
    {
     "slug": "sejour",
     "fr": "Séjour et coin repas",
     "en": "Living and dining area",
     "small": {
      "src": "/assets/img/sade/3d/myrte-sejour-800.webp",
      "w": 800,
      "h": 1071
     },
     "large": {
      "src": "/assets/img/sade/3d/myrte-sejour-896.webp",
      "w": 896,
      "h": 1200
     },
     "de": "Wohnzimmer und Essbereich",
     "sv": "Vardagsrum och matplats",
     "nb": "Stue og spiseplass"
    },
    {
     "slug": "chambre",
     "fr": "Chambre",
     "en": "Bedroom",
     "small": {
      "src": "/assets/img/sade/3d/myrte-chambre-800.webp",
      "w": 800,
      "h": 600
     },
     "large": {
      "src": "/assets/img/sade/3d/myrte-chambre-1448.webp",
      "w": 1448,
      "h": 1086
     },
     "de": "Schlafzimmer",
     "sv": "Sovrum",
     "nb": "Soverom"
    },
    {
     "slug": "chambre-2",
     "fr": "Chambre, côté dressing",
     "en": "Bedroom, wardrobe side",
     "small": {
      "src": "/assets/img/sade/3d/myrte-chambre-2-800.webp",
      "w": 800,
      "h": 600
     },
     "large": {
      "src": "/assets/img/sade/3d/myrte-chambre-2-1448.webp",
      "w": 1448,
      "h": 1086
     },
     "de": "Schlafzimmer, Ankleideseite",
     "sv": "Sovrum, mot klädkammaren",
     "nb": "Soverom, mot garderoben"
    },
    {
     "slug": "salle-eau",
     "fr": "Salle d'eau",
     "en": "Shower room",
     "small": {
      "src": "/assets/img/sade/3d/myrte-salle-eau-800.webp",
      "w": 800,
      "h": 600
     },
     "large": {
      "src": "/assets/img/sade/3d/myrte-salle-eau-1448.webp",
      "w": 1448,
      "h": 1086
     },
     "de": "Duschbad",
     "sv": "Duschrum",
     "nb": "Bad med dusj"
    }
   ],
   "cover": "sejour",
   "slug": {
    "fr": "appartement-myrte",
    "en": "apartment-myrte",
    "de": "wohnung-myrte",
    "sv": "lagenhet-myrte",
    "nb": "leilighet-myrte"
   }
  },
  {
   "ref": "JDS-FIGUIER",
   "key": "figuier",
   "name": "Appartement Figuier",
   "kind": "apartment",
   "status": "disponible",
   "floor": "R+3",
   "type": "T4",
   "surface": 89.85,
   "budget": "sup-1m",
   "band": "70-100",
   "price": "1 095 000 €",
   "surfacePlan": 88.1,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-figuier-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-figuier-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "views": [
    {
     "slug": "salon",
     "fr": "Séjour et salle à manger",
     "en": "Living and dining room",
     "small": {
      "src": "/assets/img/sade/3d/figuier-salon-800.webp",
      "w": 800,
      "h": 597
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-salon-1200.webp",
      "w": 1200,
      "h": 896
     },
     "de": "Wohn- und Esszimmer",
     "sv": "Vardagsrum och matsal",
     "nb": "Stue og spisestue"
    },
    {
     "slug": "salon-tv",
     "fr": "Salon",
     "en": "Sitting room",
     "small": {
      "src": "/assets/img/sade/3d/figuier-salon-tv-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-salon-tv-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Salon",
     "sv": "Salong",
     "nb": "Salong"
    },
    {
     "slug": "cuisine",
     "fr": "Cuisine et salle à manger",
     "en": "Kitchen and dining room",
     "small": {
      "src": "/assets/img/sade/3d/figuier-cuisine-800.webp",
      "w": 800,
      "h": 597
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-cuisine-1200.webp",
      "w": 1200,
      "h": 896
     },
     "de": "Küche und Esszimmer",
     "sv": "Kök och matsal",
     "nb": "Kjøkken og spisestue"
    },
    {
     "slug": "entree",
     "fr": "Entrée, banquette sous fenêtre",
     "en": "Entrance with window seat",
     "small": {
      "src": "/assets/img/sade/3d/figuier-entree-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-entree-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Eingang mit Fensterbank",
     "sv": "Entré med fönsterbänk",
     "nb": "Entré med vindusbenk"
    },
    {
     "slug": "chambre-1",
     "fr": "Chambre 1",
     "en": "Bedroom 1",
     "small": {
      "src": "/assets/img/sade/3d/figuier-chambre-1-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-chambre-1-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer 1",
     "sv": "Sovrum 1",
     "nb": "Soverom 1"
    },
    {
     "slug": "chambre-2",
     "fr": "Chambre 2",
     "en": "Bedroom 2",
     "small": {
      "src": "/assets/img/sade/3d/figuier-chambre-2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-chambre-2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer 2",
     "sv": "Sovrum 2",
     "nb": "Soverom 2"
    },
    {
     "slug": "chambre-3",
     "fr": "Chambre 3",
     "en": "Bedroom 3",
     "small": {
      "src": "/assets/img/sade/3d/figuier-chambre-3-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-chambre-3-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer 3",
     "sv": "Sovrum 3",
     "nb": "Soverom 3"
    },
    {
     "slug": "salle-eau",
     "fr": "Salle d'eau",
     "en": "Shower room",
     "small": {
      "src": "/assets/img/sade/3d/figuier-salle-eau-800.webp",
      "w": 800,
      "h": 1071
     },
     "large": {
      "src": "/assets/img/sade/3d/figuier-salle-eau-896.webp",
      "w": 896,
      "h": 1200
     },
     "de": "Duschbad",
     "sv": "Duschrum",
     "nb": "Bad med dusj"
    }
   ],
   "cover": "salon",
   "slug": {
    "fr": "appartement-figuier",
    "en": "apartment-figuier",
    "de": "wohnung-figuier",
    "sv": "lagenhet-figuier",
    "nb": "leilighet-figuier"
   }
  },
  {
   "ref": "JDS-JASMIN",
   "key": "jasmin",
   "name": "Appartement Jasmin",
   "kind": "apartment",
   "status": "disponible",
   "floor": "R+3",
   "type": "T3",
   "surface": 45.25,
   "budget": "400k-700k",
   "band": "40-70",
   "price": "535 000 €",
   "surfacePlan": 43.8,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-jasmin-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-jasmin-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "views": [
    {
     "slug": "sejour",
     "fr": "Séjour ouvert sur la cuisine",
     "en": "Living room opening onto the kitchen",
     "small": {
      "src": "/assets/img/sade/3d/jasmin-sejour-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/jasmin-sejour-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Wohnzimmer, offen zur Küche",
     "sv": "Vardagsrum öppet mot köket",
     "nb": "Stue åpen mot kjøkkenet"
    },
    {
     "slug": "cuisine",
     "fr": "Cuisine",
     "en": "Kitchen",
     "small": {
      "src": "/assets/img/sade/3d/jasmin-cuisine-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/jasmin-cuisine-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Küche",
     "sv": "Kök",
     "nb": "Kjøkken"
    },
    {
     "slug": "chambre",
     "fr": "Chambre",
     "en": "Bedroom",
     "small": {
      "src": "/assets/img/sade/3d/jasmin-chambre-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/jasmin-chambre-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer",
     "sv": "Sovrum",
     "nb": "Soverom"
    },
    {
     "slug": "chambre-2",
     "fr": "Chambre, côté dressing",
     "en": "Bedroom, wardrobe side",
     "small": {
      "src": "/assets/img/sade/3d/jasmin-chambre-2-800.webp",
      "w": 800,
      "h": 597
     },
     "large": {
      "src": "/assets/img/sade/3d/jasmin-chambre-2-1200.webp",
      "w": 1200,
      "h": 896
     },
     "de": "Schlafzimmer, Ankleideseite",
     "sv": "Sovrum, mot klädkammaren",
     "nb": "Soverom, mot garderoben"
    },
    {
     "slug": "salle-eau",
     "fr": "Salle d'eau",
     "en": "Shower room",
     "small": {
      "src": "/assets/img/sade/3d/jasmin-salle-eau-800.webp",
      "w": 800,
      "h": 600
     },
     "large": {
      "src": "/assets/img/sade/3d/jasmin-salle-eau-1448.webp",
      "w": 1448,
      "h": 1086
     },
     "de": "Duschbad",
     "sv": "Duschrum",
     "nb": "Bad med dusj"
    }
   ],
   "cover": "sejour",
   "slug": {
    "fr": "appartement-jasmin",
    "en": "apartment-jasmin",
    "de": "wohnung-jasmin",
    "sv": "lagenhet-jasmin",
    "nb": "leilighet-jasmin"
   }
  },
  {
   "ref": "JDS-EUCALYPTUS",
   "key": "eucalyptus",
   "name": "Appartement Eucalyptus",
   "kind": "apartment",
   "status": "disponible",
   "floor": "R+3 · Duplex",
   "type": "T3",
   "surface": 47.8,
   "budget": "400k-700k",
   "band": "40-70",
   "price": "595 000 €",
   "surfacePlan": 45.6,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-eucalyptus-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-eucalyptus-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "planLabel": {
    "fr": "Plan indice D — niveau principal et mezzanine",
    "en": "Floor plan (rev. D) — main level and mezzanine",
    "de": "Grundriss (Index D) — Hauptebene und Galerie",
    "sv": "Planritning (index D) — huvudplan och loft",
    "nb": "Plantegning (indeks D) — hovedplan og hems"
   },
   "views": [
    {
     "slug": "salon",
     "fr": "Salon, vue sur les toits",
     "en": "Living room, rooftop view",
     "small": {
      "src": "/assets/img/sade/3d/eucalyptus-salon-800.webp",
      "w": 800,
      "h": 644
     },
     "large": {
      "src": "/assets/img/sade/3d/eucalyptus-salon-1152.webp",
      "w": 1152,
      "h": 928
     },
     "de": "Wohnzimmer mit Blick über die Dächer",
     "sv": "Vardagsrum med utsikt över taken",
     "nb": "Stue med utsikt over takene"
    },
    {
     "slug": "sam",
     "fr": "Coin repas, accès terrasse",
     "en": "Dining corner, terrace access",
     "small": {
      "src": "/assets/img/sade/3d/eucalyptus-sam-800.webp",
      "w": 800,
      "h": 537
     },
     "large": {
      "src": "/assets/img/sade/3d/eucalyptus-sam-1264.webp",
      "w": 1264,
      "h": 848
     },
     "de": "Essbereich mit Terrassenzugang",
     "sv": "Matplats med utgång till terrassen",
     "nb": "Spiseplass med utgang til terrassen"
    },
    {
     "slug": "cuisine",
     "fr": "Cuisine et escalier de la mezzanine",
     "en": "Kitchen and mezzanine staircase",
     "small": {
      "src": "/assets/img/sade/3d/eucalyptus-cuisine-800.webp",
      "w": 800,
      "h": 512
     },
     "large": {
      "src": "/assets/img/sade/3d/eucalyptus-cuisine-1200.webp",
      "w": 1200,
      "h": 768
     },
     "de": "Küche und Treppe zur Galerie",
     "sv": "Kök och trappa till loftet",
     "nb": "Kjøkken og trapp til hemsen"
    },
    {
     "slug": "chambre-1",
     "fr": "Chambre 1",
     "en": "Bedroom 1",
     "small": {
      "src": "/assets/img/sade/3d/eucalyptus-chambre-1-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/eucalyptus-chambre-1-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer 1",
     "sv": "Sovrum 1",
     "nb": "Soverom 1"
    },
    {
     "slug": "chambre-2",
     "fr": "Chambre en mezzanine",
     "en": "Mezzanine bedroom",
     "small": {
      "src": "/assets/img/sade/3d/eucalyptus-chambre-2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/eucalyptus-chambre-2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Galerieschlafzimmer",
     "sv": "Sovloft",
     "nb": "Hemssoverom"
    },
    {
     "slug": "salle-bain",
     "fr": "Salle de bains",
     "en": "Bathroom",
     "small": {
      "src": "/assets/img/sade/3d/eucalyptus-salle-bain-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/eucalyptus-salle-bain-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Badezimmer",
     "sv": "Badrum",
     "nb": "Baderom"
    }
   ],
   "cover": "salon",
   "slug": {
    "fr": "appartement-eucalyptus",
    "en": "apartment-eucalyptus",
    "de": "wohnung-eucalyptus",
    "sv": "lagenhet-eucalyptus",
    "nb": "leilighet-eucalyptus"
   }
  },
  {
   "ref": "JDS-CYPRES",
   "key": "cypres",
   "name": "Appartement Cyprès",
   "kind": "apartment",
   "status": "offre",
   "floor": "R+1",
   "type": "T3",
   "surface": 74.9,
   "budget": "700k-1m",
   "band": "70-100",
   "price": "890 000 €",
   "surfacePlan": 74.7,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-cypres-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-cypres-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "views": [
    {
     "slug": "sejour",
     "fr": "Séjour et salle à manger",
     "en": "Living and dining room",
     "small": {
      "src": "/assets/img/sade/3d/cypres-sejour-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-sejour-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Wohn- und Esszimmer",
     "sv": "Vardagsrum och matsal",
     "nb": "Stue og spisestue"
    },
    {
     "slug": "cuisine",
     "fr": "Cuisine ouverte sur le coin repas",
     "en": "Open kitchen and dining area",
     "small": {
      "src": "/assets/img/sade/3d/cypres-cuisine-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-cuisine-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Offene Küche zum Essbereich",
     "sv": "Öppet kök mot matplatsen",
     "nb": "Åpent kjøkken mot spiseplassen"
    },
    {
     "slug": "salon",
     "fr": "Salon",
     "en": "Sitting room",
     "small": {
      "src": "/assets/img/sade/3d/cypres-salon-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-salon-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Salon",
     "sv": "Salong",
     "nb": "Salong"
    },
    {
     "slug": "entree",
     "fr": "Entrée et cuisine",
     "en": "Entrance and kitchen",
     "small": {
      "src": "/assets/img/sade/3d/cypres-entree-800.webp",
      "w": 800,
      "h": 442
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-entree-1600.webp",
      "w": 1600,
      "h": 883
     },
     "de": "Eingang und Küche",
     "sv": "Entré och kök",
     "nb": "Entré og kjøkken"
    },
    {
     "slug": "chambre-1",
     "fr": "Chambre principale",
     "en": "Main bedroom",
     "small": {
      "src": "/assets/img/sade/3d/cypres-chambre-1-800.webp",
      "w": 800,
      "h": 450
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-chambre-1-1600.webp",
      "w": 1600,
      "h": 900
     },
     "de": "Hauptschlafzimmer",
     "sv": "Huvudsovrum",
     "nb": "Hovedsoverom"
    },
    {
     "slug": "chambre-2",
     "fr": "Chambre 2",
     "en": "Second bedroom",
     "small": {
      "src": "/assets/img/sade/3d/cypres-chambre-2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-chambre-2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer 2",
     "sv": "Sovrum 2",
     "nb": "Soverom 2"
    },
    {
     "slug": "chambre-2-vue",
     "fr": "Chambre 2 — vue sur les toits",
     "en": "Second bedroom — rooftop view",
     "small": {
      "src": "/assets/img/sade/3d/cypres-chambre-2-vue-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-chambre-2-vue-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer 2 — Blick über die Dächer",
     "sv": "Sovrum 2 — utsikt över taken",
     "nb": "Soverom 2 — utsikt over takene"
    },
    {
     "slug": "salle-eau",
     "fr": "Salle d'eau",
     "en": "Shower room",
     "small": {
      "src": "/assets/img/sade/3d/cypres-salle-eau-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/cypres-salle-eau-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Duschbad",
     "sv": "Duschrum",
     "nb": "Bad med dusj"
    }
   ],
   "cover": "sejour",
   "slug": {
    "fr": "appartement-cypres",
    "en": "apartment-cypres",
    "de": "wohnung-cypres",
    "sv": "lagenhet-cypres",
    "nb": "leilighet-cypres"
   }
  },
  {
   "ref": "JDS-ROMARIN",
   "key": "romarin",
   "name": "Appartement Romarin",
   "kind": "apartment",
   "status": "offre",
   "floor": "R+1",
   "type": "T2",
   "surface": 30.65,
   "budget": "inf-400k",
   "band": "inf-40",
   "price": "350 000 €",
   "surfacePlan": 30.7,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-romarin-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-romarin-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "views": [
    {
     "slug": "salon",
     "fr": "Séjour, mur en pierre",
     "en": "Living room, stone wall",
     "small": {
      "src": "/assets/img/sade/3d/romarin-salon-800.webp",
      "w": 800,
      "h": 602
     },
     "large": {
      "src": "/assets/img/sade/3d/romarin-salon-1445.webp",
      "w": 1445,
      "h": 1088
     },
     "de": "Wohnzimmer mit Natursteinwand",
     "sv": "Vardagsrum med stenvägg",
     "nb": "Stue med steinvegg"
    },
    {
     "slug": "salon-tv",
     "fr": "Salon, coin télévision",
     "en": "Sitting room, TV corner",
     "small": {
      "src": "/assets/img/sade/3d/romarin-salon-tv-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/romarin-salon-tv-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Salon, TV-Ecke",
     "sv": "Salong, tv-hörna",
     "nb": "Salong, TV-krok"
    },
    {
     "slug": "chambre",
     "fr": "Chambre",
     "en": "Bedroom",
     "small": {
      "src": "/assets/img/sade/3d/romarin-chambre-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/romarin-chambre-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer",
     "sv": "Sovrum",
     "nb": "Soverom"
    },
    {
     "slug": "salle-eau",
     "fr": "Salle d'eau",
     "en": "Shower room",
     "small": {
      "src": "/assets/img/sade/3d/romarin-salle-eau-800.webp",
      "w": 800,
      "h": 1071
     },
     "large": {
      "src": "/assets/img/sade/3d/romarin-salle-eau-896.webp",
      "w": 896,
      "h": 1200
     },
     "de": "Duschbad",
     "sv": "Duschrum",
     "nb": "Bad med dusj"
    }
   ],
   "cover": "salon",
   "slug": {
    "fr": "appartement-romarin",
    "en": "apartment-romarin",
    "de": "wohnung-romarin",
    "sv": "lagenhet-romarin",
    "nb": "leilighet-romarin"
   }
  },
  {
   "ref": "JDS-LAVANDE",
   "key": "lavande",
   "name": "Appartement Lavande",
   "kind": "apartment",
   "status": "offre",
   "floor": "R+1",
   "type": "T2",
   "surface": 27.8,
   "budget": "inf-400k",
   "band": "inf-40",
   "price": "370 000 €",
   "surfacePlan": 27.75,
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-lavande-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-lavande-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "views": [
    {
     "slug": "sejour",
     "fr": "Séjour — coin repas et bibliothèque murale",
     "en": "Living area — dining nook and wall library",
     "small": {
      "src": "/assets/img/sade/3d/lavande-sejour-v2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/lavande-sejour-v2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Wohnzimmer — Essbereich und Wandbibliothek",
     "sv": "Vardagsrum — matplats och platsbyggd bokhylla",
     "nb": "Stue — spiseplass og bokhylle på veggen"
    },
    {
     "slug": "cuisine",
     "fr": "Cuisine ouverte sur le coin repas",
     "en": "Kitchen open to the dining nook",
     "small": {
      "src": "/assets/img/sade/3d/lavande-cuisine-v2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/lavande-cuisine-v2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Offene Küche zum Essbereich",
     "sv": "Öppet kök mot matplatsen",
     "nb": "Åpent kjøkken mot spiseplassen"
    },
    {
     "slug": "chambre",
     "fr": "Chambre — côté dressing",
     "en": "Bedroom — wardrobe side",
     "small": {
      "src": "/assets/img/sade/3d/lavande-chambre-v2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/lavande-chambre-v2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer — Ankleideseite",
     "sv": "Sovrum — mot klädkammaren",
     "nb": "Soverom — mot garderoben"
    },
    {
     "slug": "chambre-2",
     "fr": "Chambre — côté verrière",
     "en": "Bedroom — glazed-screen side",
     "small": {
      "src": "/assets/img/sade/3d/lavande-chambre-2-v2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/lavande-chambre-2-v2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Schlafzimmer — Seite Glaswand",
     "sv": "Sovrum — mot glaspartiet",
     "nb": "Soverom — mot glassveggen"
    },
    {
     "slug": "salle-eau",
     "fr": "Salle d’eau — douche à l’italienne",
     "en": "Shower room — walk-in shower",
     "small": {
      "src": "/assets/img/sade/3d/lavande-salle-eau-v2-800.webp",
      "w": 800,
      "h": 447
     },
     "large": {
      "src": "/assets/img/sade/3d/lavande-salle-eau-v2-1376.webp",
      "w": 1376,
      "h": 768
     },
     "de": "Duschbad — bodengleiche Dusche",
     "sv": "Duschrum — walk-in-dusch",
     "nb": "Bad — walk-in-dusj"
    }
   ],
   "cover": "sejour",
   "slug": {
    "fr": "appartement-lavande",
    "en": "apartment-lavande",
    "de": "wohnung-lavande",
    "sv": "lagenhet-lavande",
    "nb": "leilighet-lavande"
   }
  },
  {
   "ref": "JDS-COM-1",
   "key": "commerce-1",
   "name": "Commerce 1 — rez-de-chaussée",
   "kind": "commerce",
   "status": "resa",
   "floor": "RDC",
   "type": "commerce",
   "surface": 43.7,
   "budget": "",
   "band": "40-70",
   "price": "45 000 € / an",
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-commerce-1-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-commerce-1-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "cover": "plan"
  },
  {
   "ref": "JDS-COM-2",
   "key": "commerce-2",
   "name": "Commerce 2 — rez-de-chaussée",
   "kind": "commerce",
   "status": "louer",
   "floor": "RDC",
   "type": "commerce",
   "surface": 86.21,
   "budget": "",
   "band": "70-100",
   "price": "96 000 € / an",
   "plan": {
    "small": {
     "src": "/assets/img/sade/plans/plan-commerce-2-1100.webp",
     "w": 1100,
     "h": 778
    },
    "large": {
     "src": "/assets/img/sade/plans/plan-commerce-2-2200.webp",
     "w": 2200,
     "h": 1555
    }
   },
   "cover": "plan"
  }
 ]
};
