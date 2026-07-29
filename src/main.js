import {
  galleryImages,
  images,
  menuItems,
  navItems,
  openingHours,
  restaurant,
  storyCards
} from "./content.js";

const app = document.getElementById("app");
const languageCodes = ["EN", "NL", "ES", "FR"];
const translations = {
  NL: {
    Home: "Home",
    About: "Over ons",
    Menu: "Menu",
    Gallery: "Galerij",
    Reviews: "Reviews",
    Contact: "Contact",
    "Reserve a Table": "Reserveer een tafel",
    "Change language": "Taal wijzigen",
    "Open menu": "Menu openen",
    "Bar Restaurante": "Bar Restaurant",
    "Roses · Santa Margarita · Costa Brava": "Roses - Santa Margarita - Costa Brava",
    "Roses - Santa Margarita - Costa Brava": "Roses - Santa Margarita - Costa Brava",
    "Authentic Mediterranean": "Authentiek Mediterraans",
    Dining: "Dineren",
    "Where Spanish soul meets Dutch craftsmanship. Fresh seafood, sun-ripened produce and honest cooking, served with the warmth of the sea.": "Waar Spaanse ziel en Nederlands vakmanschap samenkomen. Verse zeevruchten, zonrijpe producten en eerlijke gerechten, geserveerd met de warmte van de zee.",
    "View Menu": "Bekijk menu",
    "Scroll ↓": "Scroll omlaag",
    "La Vela terrace overlooking the Mediterranean at sunset": "La Vela terras met uitzicht op de Middellandse Zee bij zonsondergang",
    "Our Story": "Ons verhaal",
    "A taste of the sea,": "Een smaak van de zee,",
    "rooted in tradition": "geworteld in traditie",
    "Tucked into the lively heart of Santa Margarita in Roses, La Vela is a bar and restaurant where the Mediterranean meets the North Sea. Our kitchen blends Spanish classics - paella, fresh fish, tapas - with subtle Dutch touches inherited from our owners' heritage.": "In het levendige hart van Santa Margarita in Roses is La Vela een bar en restaurant waar de Middellandse Zee de Noordzee ontmoet. Onze keuken combineert Spaanse klassiekers - paella, verse vis en tapas - met subtiele Nederlandse invloeden.",
    "Airy interiors, a breezy terrace and a menu built around local catch and market produce make every visit feel like a small holiday.": "Lichte interieurs, een luchtig terras en een menu met lokale vangst en marktproducten maken elk bezoek tot een kleine vakantie.",
    "Years serving guests": "Jaar gasten ontvangen",
    "The La Vela team in front of the restaurant": "Het La Vela team voor het restaurant",
    Local: "Lokaal",
    "Catch of the day": "Vangst van de dag",
    Terrace: "Terras",
    "Sea-view seating": "Zitplaatsen met zeezicht",
    "Dutch-Spanish": "Nederlands-Spaans",
    "Owner-run": "Door eigenaren geleid",
    "The Menu": "Het menu",
    "Curated with the": "Samengesteld met de",
    Mediterranean: "Middellandse Zee",
    "Five worlds on one table. Every dish designed to be shared, savoured and paired with a glass of something wonderful.": "Vijf werelden op een tafel. Elk gerecht is gemaakt om te delen, van te genieten en te combineren met een mooi glas.",
    Fish: "Vis",
    Meat: "Vlees",
    Appetizers: "Voorgerechten",
    Desserts: "Desserts",
    Wines: "Wijnen",
    "View Full Menu": "Volledig menu",
    "Our Full Menu": "Ons volledige menu",
    "Sourced daily from local markets and the Roses fishing port.": "Dagelijks ingekocht op lokale markten en in de vissershaven van Roses.",
    "Close full menu": "Volledig menu sluiten",
    "Reserve a table from menu": "Reserveer een tafel vanuit het menu",
    "Download PDF": "PDF downloaden",
    "Download menu PDF": "Menu-PDF downloaden",
    "Pan con Tomate": "Pan con Tomate",
    "Toasted country bread rubbed with tomato, garlic and olive oil.": "Geroosterd boerenbrood ingewreven met tomaat, knoflook en olijfolie.",
    "Patatas Bravas": "Patatas Bravas",
    "Crispy potatoes, spicy brava sauce and saffron aioli.": "Krokante aardappelen, pittige bravas-saus en saffraan-aioli.",
    "Croquetas de Jamon": "Croquetas de Jamon",
    "Creamy Iberian ham croquettes with citrus mayo.": "Romige Iberische hamkroketten met citrusmayo.",
    "Gambas al Ajillo": "Gambas al Ajillo",
    "Garlic prawns with chilli, parsley and grilled bread.": "Knoflookgarnalen met chili, peterselie en gegrild brood.",
    "Calamares": "Calamares",
    "Lightly fried squid with lemon and sea salt.": "Licht gefrituurde inktvis met citroen en zeezout.",
    "Grilled Sea Bass": "Gegrilde zeebaars",
    "Local sea bass with herbs, lemon and olive oil.": "Lokale zeebaars met kruiden, citroen en olijfolie.",
    "Seafood Paella": "Zeevruchtenpaella",
    "Classic saffron rice with mussels, prawns and calamari.": "Klassieke saffraanrijst met mosselen, garnalen en calamares.",
    "Dorada a la Plancha": "Dorada a la plancha",
    "Grilled gilt-head bream with market vegetables.": "Gegrilde dorade met marktgroenten.",
    "Entrecote": "Entrecote",
    "Chargrilled rib steak with fries and chimichurri.": "Gegrilde rib steak met friet en chimichurri.",
    "Iberian Pork": "Iberisch varkensvlees",
    "Slow-cooked pork shoulder with smoked paprika jus.": "Langzaam gegaarde varkensschouder met gerookte paprikajus.",
    "Crema Catalana": "Crema catalana",
    "Burnt citrus custard with cinnamon and orange.": "Gebrande citruscustard met kaneel en sinaasappel.",
    "Tarta de Queso": "Tarta de queso",
    "Basque-style cheesecake with berry compote.": "Baskische cheesecake met bessencompote.",
    "House Cava": "Huiscava",
    "Bright Catalan sparkling wine, perfect with tapas.": "Frisse Catalaanse mousserende wijn, perfect bij tapas.",
    "Roses Blanco": "Roses blanco",
    "Crisp white wine with citrus and sea breeze notes.": "Frisse witte wijn met citrus en zeebries.",
    "Small plates, big flavour - from patatas bravas to jamon iberico.": "Kleine gerechten, grote smaak - van patatas bravas tot jamon iberico.",
    "Fresh Mediterranean catch grilled to perfection.": "Verse mediterrane vangst, perfect gegrild.",
    "Chargrilled steaks and slow-cooked Iberian classics.": "Gegrilde steaks en langzaam gegaarde Iberische klassiekers.",
    "Crema catalana, tarta de queso and seasonal fruits.": "Crema catalana, tarta de queso en seizoensfruit.",
    "A curated cellar of Catalan and Spanish estates.": "Een zorgvuldig gekozen kelder met Catalaanse en Spaanse huizen.",
    "A glimpse inside": "Een blik binnen",
    "Grilled steak with fries and salad": "Gegrilde steak met friet en salade",
    "Meatballs in rich tomato sauce": "Gehaktballetjes in rijke tomatensaus",
    "Dessert served with cream": "Dessert geserveerd met room",
    "Fresh seafood platter": "Verse zeevruchtenschotel",
    "Restaurant terrace and street view": "Restaurantterras en straatzicht",
    "Mediterranean dish close-up": "Close-up van mediterraan gerecht",
    "La Vela dining room": "La Vela eetzaal",
    "Wine and tapas": "Wijn en tapas",
    "Finished dessert plate": "Leeg dessertbord",
    Reservations: "Reserveringen",
    "Reserve your table by the sea": "Reserveer je tafel aan zee",
    "Tell us when you are coming and we will prepare a spot for you on the terrace or inside the dining room.": "Laat ons weten wanneer je komt en wij bereiden een plek voor op het terras of in het restaurant.",
    "Direct line": "Direct nummer",
    WhatsApp: "WhatsApp",
    "Call now": "Bel nu",
    "Full name": "Volledige naam",
    Email: "E-mail",
    Phone: "Telefoon",
    Guests: "Gasten",
    Date: "Datum",
    Time: "Tijd",
    Message: "Bericht",
    "Special requests, allergies...": "Speciale wensen, allergieen...",
    "Request Reservation": "Reservering aanvragen",
    "Opening Hours": "Openingstijden",
    "When to visit us": "Wanneer kun je langskomen",
    Monday: "Maandag",
    Closed: "Gesloten",
    "Tuesday - Thursday": "Dinsdag - donderdag",
    "Friday - Saturday": "Vrijdag - zaterdag",
    Sunday: "Zondag",
    Location: "Locatie",
    "La Vela location": "La Vela locatie",
    "Find us in Santa Margarita": "Vind ons in Santa Margarita",
    Address: "Adres",
    Parking: "Parkeren",
    "Av. de la Costa Brava, Santa Margarita": "Av. de la Costa Brava, Santa Margarita",
    "17480 Roses, Girona · Spain": "17480 Roses, Girona - Spanje",
    "Free street parking nearby": "Gratis parkeren in de buurt",
    "Public lot 3 min walk": "Openbare parking op 3 minuten lopen",
    "Guest Reviews": "Gastenreviews",
    "Loved by locals & travellers": "Geliefd bij locals en reizigers",
    "\"One of our favourite stops on the Costa Brava. The paella is outstanding and the terrace at sunset is unbeatable.\"": "\"Een van onze favoriete plekken aan de Costa Brava. De paella is fantastisch en het terras bij zonsondergang is onovertroffen.\"",
    "Amsterdam, NL · via Google": "Amsterdam, NL - via Google",
    "Amsterdam, NL - via Google": "Amsterdam, NL - via Google",
    "Previous review": "Vorige review",
    "Next review": "Volgende review",
    "Review 1": "Review 1",
    "Review 2": "Review 2",
    "Review 3": "Review 3",
    "Get in Touch": "Neem contact op",
    "We'd love to hear from you": "We horen graag van je",
    "Message us": "Stuur ons een bericht",
    Explore: "Ontdek",
    Hours: "Uren",
    Visit: "Bezoek",
    "Authentic Mediterranean dining with a Dutch touch, on the Costa Brava.": "Authentiek mediterraan dineren met een Nederlands tintje, aan de Costa Brava.",
    "© 2026 La Vela Bar Restaurante. All rights reserved.": "© 2026 La Vela Bar Restaurante. Alle rechten voorbehouden.",
    "Roses · Costa Brava · España": "Roses - Costa Brava - Spanje",
    "Roses, Girona · Spain": "Roses, Girona - Spanje",
    "Roses, Girona - Spain": "Roses, Girona - Spanje",
    "Santa Margarita, Roses": "Santa Margarita, Roses",
    "Thank you. We will confirm your reservation shortly.": "Dank je wel. We bevestigen je reservering zo snel mogelijk."
  },
  ES: {
    Home: "Inicio",
    About: "Nosotros",
    Menu: "Carta",
    Gallery: "Galeria",
    Reviews: "Resenas",
    Contact: "Contacto",
    "Reserve a Table": "Reservar mesa",
    "Change language": "Cambiar idioma",
    "Open menu": "Abrir menu",
    "Bar Restaurante": "Bar Restaurante",
    "Roses · Santa Margarita · Costa Brava": "Roses - Santa Margarita - Costa Brava",
    "Roses - Santa Margarita - Costa Brava": "Roses - Santa Margarita - Costa Brava",
    "Authentic Mediterranean": "Autentica experiencia",
    Dining: "Mediterranea",
    "Where Spanish soul meets Dutch craftsmanship. Fresh seafood, sun-ripened produce and honest cooking, served with the warmth of the sea.": "Donde el alma espanola se encuentra con la artesania holandesa. Marisco fresco, productos al sol y cocina honesta, servida con la calidez del mar.",
    "View Menu": "Ver carta",
    "Scroll ↓": "Desplazar",
    "La Vela terrace overlooking the Mediterranean at sunset": "Terraza de La Vela con vistas al Mediterraneo al atardecer",
    "Our Story": "Nuestra historia",
    "A taste of the sea,": "Un sabor del mar,",
    "rooted in tradition": "con raices en la tradicion",
    "Tucked into the lively heart of Santa Margarita in Roses, La Vela is a bar and restaurant where the Mediterranean meets the North Sea. Our kitchen blends Spanish classics - paella, fresh fish, tapas - with subtle Dutch touches inherited from our owners' heritage.": "En el corazon de Santa Margarita en Roses, La Vela es un bar restaurante donde el Mediterraneo se encuentra con el Mar del Norte. Nuestra cocina combina clasicos espanoles - paella, pescado fresco y tapas - con sutiles toques holandeses.",
    "Airy interiors, a breezy terrace and a menu built around local catch and market produce make every visit feel like a small holiday.": "Interiores luminosos, una terraza con brisa y una carta basada en pesca local y productos de mercado hacen que cada visita se sienta como unas pequenas vacaciones.",
    "Years serving guests": "Anos recibiendo clientes",
    "The La Vela team in front of the restaurant": "El equipo de La Vela delante del restaurante",
    Local: "Local",
    "Catch of the day": "Pesca del dia",
    Terrace: "Terraza",
    "Sea-view seating": "Mesas con vistas al mar",
    "Dutch-Spanish": "Holandes-Espanol",
    "Owner-run": "Gestion familiar",
    "The Menu": "La carta",
    "Curated with the": "Inspirada en el",
    Mediterranean: "Mediterraneo",
    "Five worlds on one table. Every dish designed to be shared, savoured and paired with a glass of something wonderful.": "Cinco mundos en una mesa. Cada plato esta pensado para compartir, saborear y acompanar con una buena copa.",
    Fish: "Pescado",
    Meat: "Carne",
    Appetizers: "Entrantes",
    Desserts: "Postres",
    Wines: "Vinos",
    "View Full Menu": "Carta completa",
    "Our Full Menu": "Nuestra carta completa",
    "Sourced daily from local markets and the Roses fishing port.": "Productos diarios de mercados locales y del puerto pesquero de Roses.",
    "Close full menu": "Cerrar carta completa",
    "Reserve a table from menu": "Reservar mesa desde la carta",
    "Download PDF": "Descargar PDF",
    "Download menu PDF": "Descargar carta PDF",
    "Pan con Tomate": "Pan con tomate",
    "Toasted country bread rubbed with tomato, garlic and olive oil.": "Pan de payes tostado con tomate, ajo y aceite de oliva.",
    "Patatas Bravas": "Patatas bravas",
    "Crispy potatoes, spicy brava sauce and saffron aioli.": "Patatas crujientes, salsa brava picante y alioli de azafran.",
    "Croquetas de Jamon": "Croquetas de jamon",
    "Creamy Iberian ham croquettes with citrus mayo.": "Croquetas cremosas de jamon iberico con mayonesa citrica.",
    "Gambas al Ajillo": "Gambas al ajillo",
    "Garlic prawns with chilli, parsley and grilled bread.": "Gambas con ajo, guindilla, perejil y pan tostado.",
    "Calamares": "Calamares",
    "Lightly fried squid with lemon and sea salt.": "Calamares fritos con limon y sal marina.",
    "Grilled Sea Bass": "Lubina a la plancha",
    "Local sea bass with herbs, lemon and olive oil.": "Lubina local con hierbas, limon y aceite de oliva.",
    "Seafood Paella": "Paella de marisco",
    "Classic saffron rice with mussels, prawns and calamari.": "Arroz clasico con azafran, mejillones, gambas y calamares.",
    "Dorada a la Plancha": "Dorada a la plancha",
    "Grilled gilt-head bream with market vegetables.": "Dorada a la plancha con verduras de mercado.",
    "Entrecote": "Entrecot",
    "Chargrilled rib steak with fries and chimichurri.": "Entrecot a la brasa con patatas y chimichurri.",
    "Iberian Pork": "Cerdo iberico",
    "Slow-cooked pork shoulder with smoked paprika jus.": "Paleta cocinada lentamente con jugo de pimenton ahumado.",
    "Crema Catalana": "Crema catalana",
    "Burnt citrus custard with cinnamon and orange.": "Crema tostada de citricos con canela y naranja.",
    "Tarta de Queso": "Tarta de queso",
    "Basque-style cheesecake with berry compote.": "Tarta de queso estilo vasco con compota de frutos rojos.",
    "House Cava": "Cava de la casa",
    "Bright Catalan sparkling wine, perfect with tapas.": "Cava catalan fresco, perfecto con tapas.",
    "Roses Blanco": "Roses blanco",
    "Crisp white wine with citrus and sea breeze notes.": "Vino blanco fresco con notas citricas y marinas.",
    "Small plates, big flavour - from patatas bravas to jamon iberico.": "Platos pequenos, gran sabor - desde patatas bravas hasta jamon iberico.",
    "Fresh Mediterranean catch grilled to perfection.": "Pescado fresco del Mediterraneo a la parrilla.",
    "Chargrilled steaks and slow-cooked Iberian classics.": "Carnes a la brasa y clasicos ibericos cocinados lentamente.",
    "Crema catalana, tarta de queso and seasonal fruits.": "Crema catalana, tarta de queso y fruta de temporada.",
    "A curated cellar of Catalan and Spanish estates.": "Una bodega seleccionada de casas catalanas y espanolas.",
    "A glimpse inside": "Un vistazo a",
    "Grilled steak with fries and salad": "Filete a la parrilla con patatas y ensalada",
    "Meatballs in rich tomato sauce": "Albondigas en salsa de tomate",
    "Dessert served with cream": "Postre servido con nata",
    "Fresh seafood platter": "Fuente de marisco fresco",
    "Restaurant terrace and street view": "Terraza del restaurante y vista de la calle",
    "Mediterranean dish close-up": "Primer plano de plato mediterraneo",
    "La Vela dining room": "Comedor de La Vela",
    "Wine and tapas": "Vino y tapas",
    "Finished dessert plate": "Plato de postre terminado",
    Reservations: "Reservas",
    "Reserve your table by the sea": "Reserva tu mesa junto al mar",
    "Tell us when you are coming and we will prepare a spot for you on the terrace or inside the dining room.": "Dinos cuando vienes y prepararemos una mesa en la terraza o en el comedor.",
    "Direct line": "Linea directa",
    WhatsApp: "WhatsApp",
    "Call now": "Llamar",
    "Full name": "Nombre completo",
    Email: "Email",
    Phone: "Telefono",
    Guests: "Personas",
    Date: "Fecha",
    Time: "Hora",
    Message: "Mensaje",
    "Special requests, allergies...": "Peticiones especiales, alergias...",
    "Request Reservation": "Solicitar reserva",
    "Opening Hours": "Horario",
    "When to visit us": "Cuando visitarnos",
    Monday: "Lunes",
    Closed: "Cerrado",
    "Tuesday - Thursday": "Martes - jueves",
    "Friday - Saturday": "Viernes - sabado",
    Sunday: "Domingo",
    Location: "Ubicacion",
    "La Vela location": "Ubicacion de La Vela",
    "Find us in Santa Margarita": "Encuentranos en Santa Margarita",
    Address: "Direccion",
    Parking: "Aparcamiento",
    "Av. de la Costa Brava, Santa Margarita": "Av. de la Costa Brava, Santa Margarita",
    "17480 Roses, Girona · Spain": "17480 Roses, Girona - Espana",
    "Free street parking nearby": "Aparcamiento gratuito cerca",
    "Public lot 3 min walk": "Parking publico a 3 minutos andando",
    "Guest Reviews": "Opiniones",
    "Loved by locals & travellers": "Querido por locales y viajeros",
    "\"One of our favourite stops on the Costa Brava. The paella is outstanding and the terrace at sunset is unbeatable.\"": "\"Una de nuestras paradas favoritas en la Costa Brava. La paella es excelente y la terraza al atardecer es inmejorable.\"",
    "Amsterdam, NL · via Google": "Amsterdam, NL - via Google",
    "Amsterdam, NL - via Google": "Amsterdam, NL - via Google",
    "Previous review": "Opinion anterior",
    "Next review": "Siguiente opinion",
    "Review 1": "Opinion 1",
    "Review 2": "Opinion 2",
    "Review 3": "Opinion 3",
    "Get in Touch": "Contacto",
    "We'd love to hear from you": "Nos encantaria saber de ti",
    "Message us": "Escribenos",
    Explore: "Explorar",
    Hours: "Horario",
    Visit: "Visitanos",
    "Authentic Mediterranean dining with a Dutch touch, on the Costa Brava.": "Autentica cocina mediterranea con un toque holandes en la Costa Brava.",
    "© 2026 La Vela Bar Restaurante. All rights reserved.": "© 2026 La Vela Bar Restaurante. Todos los derechos reservados.",
    "Roses · Costa Brava · España": "Roses - Costa Brava - Espana",
    "Roses, Girona · Spain": "Roses, Girona - Espana",
    "Roses, Girona - Spain": "Roses, Girona - Espana",
    "Santa Margarita, Roses": "Santa Margarita, Roses",
    "Thank you. We will confirm your reservation shortly.": "Gracias. Confirmaremos tu reserva lo antes posible."
  }
};
const originalText = new WeakMap();

const frenchTranslations = {
  Home: "Accueil",
  About: "À propos",
  Menu: "Carte",
  Gallery: "Galerie",
  Reviews: "Avis",
  Contact: "Contact",
  "Reserve a Table": "Réserver une table",
  "Change language": "Changer de langue",
  "Open menu": "Ouvrir le menu",
  "Bar Restaurante": "Bar-restaurant",
  "Roses · Santa Margarita · Costa Brava": "Roses · Santa Margarita · Costa Brava",
  "Roses - Santa Margarita - Costa Brava": "Roses · Santa Margarita · Costa Brava",
  "Authentic Mediterranean": "Cuisine méditerranéenne",
  Dining: "authentique",
  "Where Spanish soul meets Dutch craftsmanship. Fresh seafood, sun-ripened produce and honest cooking, served with the warmth of the sea.": "Quand l’âme espagnole rencontre le savoir-faire néerlandais. Fruits de mer frais, produits mûris au soleil et cuisine sincère, servis avec toute la chaleur de la Méditerranée.",
  "View Menu": "Voir la carte",
  "Scroll ↓": "Défiler ↓",
  "La Vela terrace overlooking the Mediterranean at sunset": "Terrasse de La Vela avec vue sur la Méditerranée au coucher du soleil",
  "Our Story": "Notre histoire",
  "A taste of the sea,": "Un goût de la mer,",
  "rooted in tradition": "ancré dans la tradition",
  "Tucked into the lively heart of Santa Margarita in Roses, La Vela is a bar and restaurant where the Mediterranean meets the North Sea. Our kitchen blends Spanish classics - paella, fresh fish, tapas - with subtle Dutch touches inherited from our owners' heritage.": "Au cœur du quartier animé de Santa Margarita à Roses, La Vela est un bar-restaurant où la Méditerranée rencontre la mer du Nord. Notre cuisine associe les classiques espagnols — paella, poisson frais et tapas — à de subtiles touches néerlandaises héritées des origines de nos propriétaires.",
  "Airy interiors, a breezy terrace and a menu built around local catch and market produce make every visit feel like a small holiday.": "Un intérieur lumineux, une terrasse bercée par la brise et une carte composée de poissons locaux et de produits du marché transforment chaque visite en véritables petites vacances.",
  "Years serving guests": "Années au service de nos clients",
  "The La Vela team in front of the restaurant": "L’équipe de La Vela devant le restaurant",
  Local: "Local",
  "Catch of the day": "Pêche du jour",
  Terrace: "Terrasse",
  "Sea-view seating": "Tables avec vue sur la mer",
  "Dutch-Spanish": "Néerlandais-espagnol",
  "Owner-run": "Géré par les propriétaires",
  "The Menu": "La carte",
  "Curated with the": "Inspirée par la",
  Mediterranean: "Méditerranée",
  "Five worlds on one table. Every dish designed to be shared, savoured and paired with a glass of something wonderful.": "Plusieurs univers réunis autour d’une même table. Chaque plat est conçu pour être partagé, savouré et accompagné d’un excellent verre.",
  "Four menu sections filled with La Vela favourites, from fresh appetizers to seafood, grilled meats and tapas.": "Quatre rubriques réunissant les incontournables de La Vela : entrées fraîches, poissons et fruits de mer, viandes grillées et tapas.",
  Fish: "Poissons",
  Meat: "Viandes",
  Appetizers: "Entrées",
  Tapas: "Tapas",
  Desserts: "Desserts",
  Wines: "Vins",
  "Salads, carpaccio, fish soup and bread with allioli.": "Salades, carpaccio, soupe de poisson et pain à l’aïoli.",
  "Grilled steaks, brochettes, duck, lamb and house favourites.": "Viandes grillées, brochettes, canard, agneau et spécialités de la maison.",
  "Paella, fresh fish, shellfish and Mediterranean seafood dishes.": "Paella, poissons frais, coquillages et plats méditerranéens aux fruits de mer.",
  "Small plates including patatas bravas, croquettes and gambas.": "Petites assiettes comprenant patatas bravas, croquettes et gambas.",
  "View Full Menu": "Voir toute la carte",
  "Our Full Menu": "Notre carte complète",
  "Sourced daily from local markets and the Roses fishing port.": "Des produits sélectionnés chaque jour sur les marchés locaux et au port de pêche de Roses.",
  "Close full menu": "Fermer la carte complète",
  "Reserve a table from menu": "Réserver une table depuis la carte",
  "Download PDF": "Télécharger le PDF",
  "Download menu PDF": "Télécharger la carte en PDF",
  "Pan con Tomate": "Pain à la tomate",
  "Toasted country bread rubbed with tomato, garlic and olive oil.": "Pain de campagne grillé frotté à la tomate et à l’ail, avec de l’huile d’olive.",
  "Patatas Bravas": "Patatas bravas",
  "Crispy potatoes, spicy brava sauce and saffron aioli.": "Pommes de terre croustillantes, sauce brava relevée et aïoli au safran.",
  "Croquetas de Jamon": "Croquettes au jambon",
  "Creamy Iberian ham croquettes with citrus mayo.": "Croquettes fondantes au jambon ibérique et mayonnaise aux agrumes.",
  "Gambas al Ajillo": "Gambas à l’ail",
  "Garlic prawns with chilli, parsley and grilled bread.": "Gambas à l’ail avec piment, persil et pain grillé.",
  Calamares: "Calamars",
  "Lightly fried squid with lemon and sea salt.": "Calamars légèrement frits avec citron et sel marin.",
  "Grilled Sea Bass": "Bar grillé",
  "Local sea bass with herbs, lemon and olive oil.": "Bar local aux herbes, au citron et à l’huile d’olive.",
  "Seafood Paella": "Paella aux fruits de mer",
  "Classic saffron rice with mussels, prawns and calamari.": "Riz traditionnel au safran avec moules, gambas et calamars.",
  "Dorada a la Plancha": "Dorade à la plancha",
  "Grilled gilt-head bream with market vegetables.": "Dorade grillée accompagnée de légumes du marché.",
  Entrecote: "Entrecôte",
  "Chargrilled rib steak with fries and chimichurri.": "Entrecôte grillée au charbon de bois avec frites et chimichurri.",
  "Iberian Pork": "Porc ibérique",
  "Slow-cooked pork shoulder with smoked paprika jus.": "Épaule de porc mijotée avec jus au paprika fumé.",
  "Crema Catalana": "Crème catalane",
  "Burnt citrus custard with cinnamon and orange.": "Crème aux agrumes caramélisée, parfumée à la cannelle et à l’orange.",
  "Tarta de Queso": "Tarte au fromage",
  "Basque-style cheesecake with berry compote.": "Cheesecake basque accompagné d’une compotée de fruits rouges.",
  "House Cava": "Cava de la maison",
  "Bright Catalan sparkling wine, perfect with tapas.": "Vin effervescent catalan frais, idéal avec les tapas.",
  "Roses Blanco": "Roses blanc",
  "Crisp white wine with citrus and sea breeze notes.": "Vin blanc vif aux notes d’agrumes et d’air marin.",
  "Small plates, big flavour - from patatas bravas to jamon iberico.": "Petites assiettes, grandes saveurs — des patatas bravas au jambon ibérique.",
  "Fresh Mediterranean catch grilled to perfection.": "Poissons frais de Méditerranée grillés à la perfection.",
  "Chargrilled steaks and slow-cooked Iberian classics.": "Viandes grillées au charbon et classiques ibériques mijotés.",
  "Crema catalana, tarta de queso and seasonal fruits.": "Crème catalane, tarte au fromage et fruits de saison.",
  "A curated cellar of Catalan and Spanish estates.": "Une sélection soignée de domaines catalans et espagnols.",
  "Mixed Salad": "Salade composée",
  "Mixed Salad test": "Salade composée test",
  "Duck Salad": "Salade de canard",
  "Burrata Salad": "Salade de burrata",
  "Fish Salad": "Salade de poisson",
  "Goat Cheese Salad": "Salade au chèvre",
  "Caesar Salad": "Salade César",
  Carpaccio: "Carpaccio",
  "Meat Carpaccio": "Carpaccio de viande",
  "Fish Carpaccio": "Carpaccio de poisson",
  "Fish Soup": "Soupe de poisson",
  "Bread with Allioli": "Pain à l’aïoli",
  Lasagna: "Lasagnes",
  "Mixed Brochette": "Brochette mixte",
  "Chicken Brochette": "Brochette de poulet",
  "Hamburger Royal (250 g)": "Hamburger Royal (250 g)",
  Bavette: "Bavette",
  "Entrecôte": "Entrecôte",
  "Rib Steak": "Côte de bœuf",
  "Lamb Chop": "Côtelette d’agneau",
  "Steak Tartare": "Steak tartare",
  "Duck Breast": "Magret de canard",
  "Tenderloin Rossini (200 g)": "Filet de bœuf Rossini (200 g)",
  "Tenderloin (200 g)": "Filet de bœuf (200 g)",
  Schnitzel: "Escalope panée",
  "Pork Tenderloin": "Filet mignon de porc",
  "Paella Royale": "Paella royale",
  "Fish Brochette": "Brochette de poisson",
  "Mixed Grilled Fish": "Assortiment de poissons grillés",
  "Salmon Steak": "Pavé de saumon",
  "Fish Tartare": "Tartare de poisson",
  Cod: "Cabillaud",
  Zarzuela: "Zarzuela",
  Mussels: "Moules",
  "Tuna Steak": "Steak de thon",
  Dorado: "Dorade",
  Sole: "Sole",
  Calamari: "Calamars",
  Gambas: "Gambas",
  Chipirones: "Petits calamars",
  "Mushrooms with Allioli": "Champignons à l’aïoli",
  "Mussels with Allioli": "Moules à l’aïoli",
  "Catalan Mussels": "Moules à la catalane",
  "Padrón Peppers": "Piments de Padrón",
  "Bread with Tomato": "Pain à la tomate",
  "Mixed Tapas": "Assortiment de tapas",
  "Mixed Cheese": "Assortiment de fromages",
  "Ham Plate": "Assiette de jambon",
  Tortilla: "Tortilla",
  Clams: "Palourdes",
  "Large Tapas Platter": "Grand plateau de tapas",
  "Ham Croquettes": "Croquettes au jambon",
  "Cheese Croquettes": "Croquettes au fromage",
  "Chorizo in Wine": "Chorizo au vin",
  "Chicken Wings": "Ailes de poulet",
  "A glimpse inside": "Un aperçu de",
  "Grilled steak with fries and salad": "Steak grillé avec frites et salade",
  "Meatballs in rich tomato sauce": "Boulettes de viande à la sauce tomate",
  "Dessert served with cream": "Dessert servi avec de la crème",
  "Fresh seafood platter": "Plateau de fruits de mer frais",
  "Restaurant terrace and street view": "Terrasse du restaurant et vue sur la rue",
  "Mediterranean dish close-up": "Gros plan sur un plat méditerranéen",
  "La Vela dining room": "Salle de restaurant de La Vela",
  "Wine and tapas": "Vin et tapas",
  "Finished dessert plate": "Assiette de dessert terminée",
  Reservations: "Réservations",
  "Reserve your table by the sea": "Réservez votre table au bord de la mer",
  "Tell us when you are coming and we will prepare a spot for you on the terrace or inside the dining room.": "Indiquez-nous quand vous venez et nous vous préparerons une table en terrasse ou dans la salle du restaurant.",
  "Direct line": "Ligne directe",
  WhatsApp: "WhatsApp",
  "Call now": "Appeler",
  "Full name": "Nom complet",
  Email: "E-mail",
  Phone: "Téléphone",
  Guests: "Personnes",
  Date: "Date",
  Time: "Heure",
  Message: "Message",
  "Special requests, allergies...": "Demandes particulières, allergies…",
  "Request Reservation": "Demander une réservation",
  "Opening Hours": "Horaires d’ouverture",
  "When to visit us": "Quand venir nous voir",
  Monday: "Lundi",
  Closed: "Fermé",
  "Tuesday - Thursday": "Mardi - jeudi",
  "Friday - Saturday": "Vendredi - samedi",
  Sunday: "Dimanche",
  Location: "Localisation",
  "La Vela location": "Emplacement de La Vela",
  "Find us in Santa Margarita": "Retrouvez-nous à Santa Margarita",
  Address: "Adresse",
  Parking: "Stationnement",
  "Av. de la Costa Brava, Santa Margarita": "Av. de la Costa Brava, Santa Margarita",
  "17480 Roses, Girona · Spain": "17480 Roses, Gérone · Espagne",
  "17480 Roses, Girona - Spain": "17480 Roses, Gérone · Espagne",
  "Free street parking nearby": "Stationnement gratuit dans la rue à proximité",
  "Public lot 3 min walk": "Parking public à 3 minutes à pied",
  "Guest Reviews": "Avis de nos clients",
  "Loved by locals & travellers": "Apprécié des habitants et des voyageurs",
  "Recent guest experiences from Google Maps": "Expériences récentes de nos clients sur Google Maps",
  "Reviews supplied by Google Maps": "Avis fournis par Google Maps",
  "Read all reviews on Google": "Lire tous les avis sur Google",
  "Google user": "Utilisateur Google",
  "Google review": "Avis Google",
  "out of 5 stars": "sur 5 étoiles",
  "Translated by Google": "Traduit par Google",
  "Google Maps review": "Avis Google Maps",
  "View original": "Voir l’original",
  "on Google": "sur Google",
  reviews: "avis",
  "Google reviews are unavailable.": "Les avis Google ne sont pas disponibles.",
  "Google reviews are temporarily unavailable.": "Les avis Google sont temporairement indisponibles.",
  "You can still read every review directly on Google Maps.": "Vous pouvez toujours consulter tous les avis directement sur Google Maps.",
  "Previous review": "Avis précédent",
  "Next review": "Avis suivant",
  "Review 1": "Avis 1",
  "Review 2": "Avis 2",
  "Review 3": "Avis 3",
  "Get in Touch": "Nous contacter",
  "We'd love to hear from you": "Nous serions ravis de vous lire",
  "Message us": "Écrivez-nous",
  Explore: "Découvrir",
  Hours: "Horaires",
  Visit: "Nous trouver",
  "Authentic Mediterranean dining with a Dutch touch, on the Costa Brava.": "Une cuisine méditerranéenne authentique avec une touche néerlandaise, sur la Costa Brava.",
  "© 2026 La Vela Bar Restaurante. All rights reserved.": "© 2026 La Vela Bar Restaurante. Tous droits réservés.",
  "Roses · Costa Brava · España": "Roses · Costa Brava · Espagne",
  "Roses, Girona · Spain": "Roses, Gérone · Espagne",
  "Roses, Girona - Spain": "Roses, Gérone · Espagne",
  "Santa Margarita, Roses": "Santa Margarita, Roses",
  "Thank you. We will confirm your reservation shortly.": "Merci. Nous confirmerons votre réservation très prochainement."
};

function normalizeText(text) {
  return text.trim().replace(/\s+/g, " ");
}

function normalizeLookup(dictionary) {
  return Object.fromEntries(Object.entries(dictionary).map(([key, value]) => [normalizeText(key), value]));
}

translations.NL = normalizeLookup(translations.NL);
translations.ES = normalizeLookup(translations.ES);
translations.FR = normalizeLookup(frenchTranslations);

function translateString(text, language) {
  if (language === "EN") return text;
  return translations[language]?.[normalizeText(text)] || text;
}

const pageMetadata = {
  EN: {
    title: "La Vela Bar Restaurante - Mediterranean Dining in Roses, Spain",
    description: "La Vela Bar Restaurante in Santa Margarita, Roses - authentic Spanish cuisine with Dutch influences, sea-view terrace, tapas, fresh fish and Mediterranean atmosphere."
  },
  FR: {
    title: "La Vela Bar Restaurante - Cuisine méditerranéenne à Roses, Espagne",
    description: "La Vela Bar Restaurante à Santa Margarita, Roses : cuisine espagnole authentique aux influences néerlandaises, terrasse avec vue sur la mer, tapas, poisson frais et ambiance méditerranéenne."
  }
};

function setPageMetadata(language) {
  const metadata = pageMetadata[language] || pageMetadata.EN;
  document.title = metadata.title;
  document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach((element) => {
    element.setAttribute("content", metadata.description);
  });
  document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((element) => {
    element.setAttribute("content", metadata.title);
  });
}

const fullMenuCategories = ["Appetizers", "Meat", "Fish", "Tapas"];
const defaultFullMenuItems = [
  ["Appetizers", "Mixed Salad", "€ 7,00"],
  ["Appetizers", "Duck Salad", "€ 14,90"],
  ["Appetizers", "Burrata Salad", "€ 9,90"],
  ["Appetizers", "Fish Salad", "€ 11,90"],
  ["Appetizers", "Goat Cheese Salad", "€ 11,90"],
  ["Appetizers", "Caesar Salad", "€ 12,90"],
  ["Appetizers", "Carpaccio", "€ 6,00"],
  ["Appetizers", "Meat Carpaccio", "€ 11,50"],
  ["Appetizers", "Fish Carpaccio", "€ 13,00"],
  ["Appetizers", "Fish Soup", "€ 7,50"],
  ["Appetizers", "Bread with Allioli", "€ 3,50"],
  ["Meat", "Lasagna", "€ 11,00"],
  ["Meat", "Mixed Brochette", "€ 18,90"],
  ["Meat", "Chicken Brochette", "€ 17,90"],
  ["Meat", "Hamburger Royal (250 g)", "€ 17,90"],
  ["Meat", "Bavette", "€ 16,40"],
  ["Meat", "Entrecôte", "€ 22,40"],
  ["Meat", "Rib Steak", "€ 25,50"],
  ["Meat", "Lamb Chop", "€ 18,90"],
  ["Meat", "Steak Tartare", "€ 22,30"],
  ["Meat", "Duck Breast", "€ 19,90"],
  ["Meat", "Tenderloin Rossini (200 g)", "€ 24,90"],
  ["Meat", "Tenderloin (200 g)", "€ 22,90"],
  ["Meat", "Schnitzel", "€ 11,90"],
  ["Meat", "Pork Tenderloin", "€ 15,90"],
  ["Fish", "Paella Royale", "€ 17,90"],
  ["Fish", "Fish Brochette", "€ 20,90"],
  ["Fish", "Mixed Grilled Fish", "€ 27,00"],
  ["Fish", "Salmon Steak", "€ 16,90"],
  ["Fish", "Fish Tartare", "€ 23,20"],
  ["Fish", "Cod", "€ 16,90"],
  ["Fish", "Zarzuela", "€ 16,90"],
  ["Fish", "Mussels", "€ 13,90"],
  ["Fish", "Tuna Steak", "€ 16,60"],
  ["Fish", "Dorado", "€ 18,90"],
  ["Fish", "Sole", "€ 22,90"],
  ["Fish", "Calamari", "€ 16,90"],
  ["Fish", "Gambas", "€ 19,90"],
  ["Tapas", "Calamares", "€ 12,50"],
  ["Tapas", "Chipirones", "€ 13,90"],
  ["Tapas", "Mushrooms with Allioli", "€ 7,90"],
  ["Tapas", "Mussels with Allioli", "€ 11,90"],
  ["Tapas", "Catalan Mussels", "€ 8,70"],
  ["Tapas", "Patatas Bravas", "€ 4,80"],
  ["Tapas", "Padrón Peppers", "€ 5,50"],
  ["Tapas", "Bread with Tomato", "€ 3,80"],
  ["Tapas", "Mixed Tapas", "€ 16,90"],
  ["Tapas", "Mixed Cheese", "€ 11,40"],
  ["Tapas", "Ham Plate", "€ 9,80"],
  ["Tapas", "Tortilla", "€ 6,50"],
  ["Tapas", "Clams", "€ 11,90"],
  ["Tapas", "Large Tapas Platter", "€ 30,00"],
  ["Tapas", "Gambas", "€ 7,90"],
  ["Tapas", "Ham Croquettes", "€ 6,90"],
  ["Tapas", "Cheese Croquettes", "€ 6,90"],
  ["Tapas", "Chorizo in Wine", "€ 8,50"],
  ["Tapas", "Chicken Wings", "€ 10,90"]
].map(([category, name, price]) => ({ category, name, description: "", price }));
let fullMenuItems = [...defaultFullMenuItems];

function linkFor(label) {
  return `#${label.toLowerCase()}`;
}

function menuCategoryIcon(category) {
  return {
    Appetizers: "utensils",
    Tapas: "utensils",
    Fish: "fish",
    Meat: "chevronRight",
    Desserts: "dessert",
    Wines: "wine"
  }[category] || "chevronRight";
}

function menuCategoryImage(category) {
  const menuImage = menuItems.find((item) => item.title === category)?.image;
  return menuImage || galleryImages[3][0];
}

function fullMenuItemImage(item) {
  return item.image || menuCategoryImage(item.category);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function safeExternalUrl(value, fallback = "#") {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" ? url.href : fallback;
  } catch {
    return fallback;
  }
}

function normalizeFullMenuItem(item) {
  return {
    category: item.category || "Appetizers",
    name: item.name || "",
    description: item.description || "",
    price: item.price || "",
    image: item.image_url || item.image || ""
  };
}

async function loadFullMenuItemsFromDatabase() {
  try {
    const response = await fetch(`api/menu.php?ts=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json", "Cache-Control": "no-cache" }
    });
    if (!response.ok) throw new Error("Menu API unavailable");
    const payload = await response.json();
    if (!Array.isArray(payload.items)) throw new Error("Invalid menu response");
    fullMenuItems = payload.items.map(normalizeFullMenuItem);
  } catch (error) {
    fullMenuItems = [...defaultFullMenuItems];
  }
}

function sailLogo() {
  return `
    <span aria-hidden="true" class="relative inline-block h-11 w-12 text-white">
      <svg viewBox="0 0 48 44" class="h-full w-full drop-shadow-[0_2px_6px_rgba(15,52,96,0.35)]" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <line x1="22" y1="4" x2="22" y2="32" stroke-width="1.5"></line>
        <path d="M22 5 L22 30 L40 30 Z" fill="currentColor" fill-opacity="0.95" stroke="none"></path>
        <path d="M22 9 L22 30 L9 30 Z" stroke-width="1.75"></path>
        <path d="M2 37 Q10 33 18 37 T34 37 T46 37" stroke-width="1.75" opacity="0.85"></path>
        <path d="M4 41 Q12 38 20 41 T36 41 T46 41" stroke-width="1.25" opacity="0.5"></path>
      </svg>
    </span>
  `;
}

function icon(name, className = "h-5 w-5") {
  const paths = {
    globe: '<circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path>',
    menu: '<path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path>',
    phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>',
    message: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>',
    mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>',
    chevronRight: '<path d="m9 18 6-6-6-6"></path>',
    chevronLeft: '<path d="m15 18-6-6 6-6"></path>',
    x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    download: '<path d="M12 15V3"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path>',
    utensils: '<path d="M4 3v7"></path><path d="M8 3v7"></path><path d="M4 7h4"></path><path d="M6 10v11"></path><path d="M17 3v18"></path><path d="M14 3h3a3 3 0 0 1 0 6h-3"></path>',
    dessert: '<path d="M7 11h10"></path><path d="M8 11 9 21"></path><path d="M16 11l-1 10"></path><path d="M12 11V5"></path><path d="M9 5h6"></path><path d="M10 2h4"></path>',
    wine: '<path d="M8 2h8l-1 8a3 3 0 0 1-6 0Z"></path><path d="M12 13v8"></path><path d="M9 21h6"></path>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>',
    fish: '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"></path><path d="M18 12v.5"></path><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"></path><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"></path>'
  };

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}" aria-hidden="true">
      ${paths[name] || paths.chevronRight}
    </svg>
  `;
}

function header() {
  const desktopLinks = navItems
    .map((item) => `<a href="${linkFor(item)}" class="site-nav-link text-sm font-medium transition-colors text-white/90 hover:text-white">${item}</a>`)
    .join("");
  const mobileLinks = navItems
    .map((item) => `<a href="${linkFor(item)}">${item}</a>`)
    .join("");

  return `
    <header id="site-header" class="site-header fixed inset-x-0 top-0 z-50 transition-all duration-300 bg-transparent py-5">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" class="flex items-center gap-3">
          ${sailLogo()}
          <div class="leading-tight text-white">
            <div class="text-base font-bold tracking-wide">${restaurant.name}</div>
            <div class="text-[10px] uppercase tracking-[0.25em] opacity-70">${restaurant.subtitle}</div>
          </div>
        </a>
        <nav class="site-desktop-nav hidden items-center gap-8 lg:flex">
          ${desktopLinks}
          <button aria-label="Change language" class="site-language-button flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors border-white/40 text-white/90 hover:bg-white/10">
            ${icon("globe", "h-3.5 w-3.5")}<span>EN</span>
          </button>
          <a href="#reservation" class="site-reserve-link rounded-full bg-gradient-sea px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105">Reserve a Table</a>
        </nav>
        <div class="flex items-center gap-2 lg:hidden">
          <button aria-label="Change language" class="site-language-button flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors border-white/40 text-white/90 hover:bg-white/10">
            ${icon("globe", "h-3.5 w-3.5")}<span>EN</span>
          </button>
          <button aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" id="menu-toggle" class="rounded-full p-2 text-white">
            ${icon("menu", "h-6 w-6")}
          </button>
        </div>
      </div>
    </header>
    <div id="mobile-menu" class="mobile-menu lg:hidden" aria-hidden="true">
      <div class="mobile-menu-panel">
        ${mobileLinks}
        <a href="#reservation" class="mobile-menu-cta">Reserve a Table</a>
      </div>
    </div>
  `;
}

function hero() {
  return `
    <section id="home" class="relative min-h-[100svh] w-full overflow-hidden">
      <img src="${images.hero}" alt="La Vela terrace overlooking the Mediterranean at sunset" class="absolute inset-0 h-full w-full object-cover" width="1920" height="1280" />
      <div class="absolute inset-0 bg-hero-overlay"></div>
      <div class="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-6 text-center text-white">
        <span class="mb-6 inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] animate-float-up">
          <span class="h-1.5 w-1.5 rounded-full bg-accent"></span>${restaurant.locationShort}
        </span>
        <h1 class="max-w-4xl text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.5rem] animate-float-up" style="animation-delay:0.1s">
          Authentic Mediterranean <span class="italic font-light">Dining</span>
        </h1>
        <p class="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg animate-float-up" style="animation-delay:0.2s">
          Where Spanish soul meets Dutch craftsmanship. Fresh seafood, sun-ripened produce and honest cooking, served with the warmth of the sea.
        </p>
        <div class="mt-10 flex flex-wrap items-center justify-center gap-4 animate-float-up" style="animation-delay:0.3s">
          <a href="#reservation" class="rounded-full bg-white px-8 py-4 text-sm font-semibold text-primary shadow-card transition-transform hover:scale-105">Reserve a Table</a>
          <button class="rounded-full border border-white/40 glass-dark px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/20">View Menu</button>
        </div>
      </div>
      <div class="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 text-xs uppercase tracking-[0.4em]">Scroll ↓</div>
    </section>
  `;
}

function about() {
  const cards = storyCards
    .map(([title, text]) => `
      <div class="rounded-2xl bg-sea-foam/60 p-4 text-sm shadow-soft">
        <div class="font-semibold text-primary">${title}</div>
        <div class="mt-1 text-xs text-muted-foreground">${text}</div>
      </div>
    `)
    .join("");

  return `
    <section id="about" class="py-24 lg:py-32">
      <div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div class="relative order-2 lg:order-1">
          <div class="absolute -inset-4 rounded-3xl bg-gradient-sea opacity-15 blur-3xl"></div>
          <img src="${images.aboutTeam}" alt="The La Vela team in front of the restaurant" loading="lazy" class="relative rounded-3xl object-cover shadow-card" />
          <div class="absolute -bottom-6 -right-4 hidden rounded-2xl glass p-5 shadow-card sm:block lg:-right-8">
            <div class="text-3xl font-bold text-primary">15+</div>
            <div class="text-xs uppercase tracking-widest text-muted-foreground">Years serving guests</div>
          </div>
        </div>
        <div class="order-1 lg:order-2">
          <span class="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.35em] text-secondary">Our Story</span>
          <h2 class="text-4xl font-bold leading-tight text-primary sm:text-5xl">
            A taste of the sea,<br /><span class="text-gradient-sea italic font-light">rooted in tradition</span>
          </h2>
          <p class="mt-6 text-base leading-relaxed text-muted-foreground">
            Tucked into the lively heart of Santa Margarita in Roses, La Vela is a bar and restaurant where the Mediterranean meets the North Sea.
            Our kitchen blends Spanish classics - paella, fresh fish, tapas - with subtle Dutch touches inherited from our owners' heritage.
          </p>
          <p class="mt-4 text-base leading-relaxed text-muted-foreground">
            Airy interiors, a breezy terrace and a menu built around local catch and market produce make every visit feel like a small holiday.
          </p>
          <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">${cards}</div>
        </div>
      </div>
    </section>
  `;
}

function menuCard(item) {
  const image = item.image
    ? `<img src="${item.image}" alt="${item.title}" loading="lazy" class="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110" />`
    : `
      <div aria-label="Fish" class="relative h-full w-full overflow-hidden bg-gradient-sea">
        <div aria-hidden="true" class="absolute inset-0 opacity-30" style="background-image:radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35) 0, transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.25) 0, transparent 45%)"></div>
        <div class="absolute inset-0 grid place-items-center">${icon("fish", "h-20 w-20 text-white/90 drop-shadow-lg transition-transform duration-[900ms] group-hover:scale-110")}</div>
      </div>
    `;

  return `
    <article class="group overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card ${item.wide ? "sm:col-span-2 lg:col-span-1" : ""}">
      <div class="relative aspect-[4/3] overflow-hidden">
        ${image}
        <div class="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent"></div>
        <div class="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-full glass text-primary">${icon(item.title === "Fish" ? "fish" : "chevronRight")}</div>
      </div>
      <div class="p-7">
        <h3 class="text-2xl font-semibold text-primary">${item.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${item.text}</p>
        <button type="button" data-full-menu-open="${item.title}" class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-transform hover:translate-x-1">
          View Full Menu ${icon("chevronRight", "h-4 w-4")}
        </button>
      </div>
    </article>
  `;
}

function fullMenuModal() {
  const tabs = fullMenuCategories
    .map((category, index) => `
      <button type="button" data-menu-category="${category}" class="full-menu-tab ${index === 0 ? "active" : ""}" aria-pressed="${index === 0}">
        ${icon(menuCategoryIcon(category), "h-4 w-4")}<span>${category}</span>
      </button>
    `)
    .join("");

  return `
    <div id="full-menu-modal" class="full-menu-modal" aria-hidden="true">
      <button type="button" class="full-menu-backdrop" data-full-menu-close aria-label="Close full menu"></button>
      <section class="full-menu-sheet" role="dialog" aria-modal="true" aria-labelledby="full-menu-title">
        <div class="full-menu-hero">
          <img src="${menuCategoryImage("Appetizers")}" alt="Appetizers" loading="lazy" data-full-menu-hero-image />
          <div class="full-menu-hero-overlay"></div>
          <button type="button" class="full-menu-close" data-full-menu-close aria-label="Close full menu">${icon("x", "h-6 w-6")}</button>
          <div class="full-menu-heading">
            <span>The Menu</span>
            <h2 id="full-menu-title">Our Full Menu</h2>
            <p>Sourced daily from local markets and the Roses fishing port.</p>
          </div>
        </div>
        <div class="full-menu-tabs" role="tablist">${tabs}</div>
        <div class="full-menu-list" data-full-menu-list></div>
        <div class="full-menu-actions">
          <a href="#reservation" class="full-menu-reserve" data-full-menu-close>Reserve a Table</a>
          <button type="button" class="full-menu-download" aria-label="Download menu PDF">${icon("download", "h-4 w-4")}<span>Download PDF</span></button>
        </div>
      </section>
    </div>
  `;
}

function menu() {
  return `
    <section id="menu" class="bg-gradient-soft py-24 lg:py-32">
      <div class="mx-auto max-w-7xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <span class="text-xs font-semibold uppercase tracking-[0.35em] text-secondary">The Menu</span>
          <h2 class="mt-4 text-4xl font-bold text-primary sm:text-5xl">Curated with the <span class="italic font-light">Mediterranean</span></h2>
          <p class="mt-4 text-muted-foreground">Four menu sections filled with La Vela favourites, from fresh appetizers to seafood, grilled meats and tapas.</p>
        </div>
        <div class="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${menuItems.map(menuCard).join("")}
        </div>
      </div>
    </section>
    ${fullMenuModal()}
  `;
}

function gallery() {
  const images = galleryImages
    .map(([src, alt, span]) => `
      <button class="group relative overflow-hidden rounded-2xl shadow-soft ${span}">
        <img src="${src}" alt="${alt}" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div class="absolute inset-0 bg-primary/0 transition-colors group-hover:bg-primary/25"></div>
      </button>
    `)
    .join("");

  return `
    <section id="gallery" class="py-24 lg:py-32">
      <div class="mx-auto max-w-7xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <span class="text-xs font-semibold uppercase tracking-[0.35em] text-secondary">Gallery</span>
          <h2 class="mt-4 text-4xl font-bold text-primary sm:text-5xl">A glimpse inside <span class="italic font-light">La Vela</span></h2>
        </div>
        <div class="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-3 lg:auto-rows-[240px] lg:grid-cols-4">
          ${images}
        </div>
      </div>
    </section>
  `;
}

function reservation() {
  return `
    <section id="reservation" class="bg-primary py-24 text-white lg:py-32">
      <div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-2 lg:gap-14">
        <div class="flex flex-col justify-center">
          <span class="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">Reservations</span>
          <h2 class="mt-4 text-4xl font-bold sm:text-5xl">Reserve your table by the sea</h2>
          <p class="mt-5 max-w-xl text-white/75">Tell us when you are coming and we will prepare a spot for you on the terrace or inside the dining room.</p>
          <div class="mt-8 flex items-center gap-4 rounded-3xl bg-white/10 p-5">
            <div class="grid h-12 w-12 place-items-center rounded-full bg-white/10">${icon("phone")}</div>
            <div>
              <div class="text-xs uppercase tracking-widest text-white/60">Direct line</div>
              <div class="mt-1 text-base font-medium">${restaurant.phone}</div>
            </div>
          </div>
        </div>
        <div class="rounded-3xl bg-white p-6 text-foreground shadow-card sm:p-9">
          <div class="mb-6 grid grid-cols-2 gap-3">
            <a href="${restaurant.whatsappHref}" target="_blank" rel="noreferrer" class="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-[1.02]">${icon("message", "h-4 w-4")} WhatsApp</a>
            <a href="${restaurant.phoneHref}" class="flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-[1.02]">${icon("phone", "h-4 w-4")} Call now</a>
          </div>
          <form class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            ${field("Full name", "name", "text", true)}
            ${field("Email", "email", "email", true)}
            ${field("Phone", "phone", "tel")}
            ${field("Guests", "guests", "number", false, "2")}
            ${field("Date", "date", "date", true)}
            ${field("Time", "time", "time", true)}
            <div class="sm:col-span-2">
              <label class="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea name="message" rows="3" class="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/20" placeholder="Special requests, allergies..."></textarea>
            </div>
            <button type="submit" class="sm:col-span-2 mt-2 rounded-full bg-gradient-sea px-6 py-4 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-[1.01]">Request Reservation</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

function field(label, name, type, required = false, value = "") {
  return `
    <div>
      <label class="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">${label}</label>
      <input ${required ? "required" : ""} type="${type}" name="${name}" value="${value}" class="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/20" />
    </div>
  `;
}

function locationAndHours() {
  const hours = openingHours
    .map(([day, time, color]) => `
      <div class="flex items-center justify-between rounded-2xl bg-white p-5 shadow-soft">
        <div class="font-semibold text-primary">${day}</div>
        <div class="text-sm font-medium ${color}">${time}</div>
      </div>
    `)
    .join("");

  return `
    <section class="py-24 lg:py-32">
      <div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-5">
        <div class="lg:col-span-2">
          <span class="text-xs font-semibold uppercase tracking-[0.35em] text-secondary">Opening Hours</span>
          <h2 class="mt-4 text-3xl font-bold text-primary sm:text-4xl">When to visit us</h2>
          <div class="mt-8 space-y-3">${hours}</div>
        </div>
        <div id="location" class="lg:col-span-3">
          <span class="text-xs font-semibold uppercase tracking-[0.35em] text-secondary">Location</span>
          <h2 class="mt-4 text-3xl font-bold text-primary sm:text-4xl">Find us in Santa Margarita</h2>
          <div class="mt-8 overflow-hidden rounded-3xl shadow-card">
            <iframe title="La Vela location" data-google-map src="https://www.google.com/maps?q=Santa+Margarita+Roses+Girona+Spain&output=embed&hl=en" class="h-[360px] w-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
          <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div class="rounded-2xl bg-sea-foam/60 p-5">
              <div class="text-xs uppercase tracking-widest text-muted-foreground">Address</div>
              <div class="mt-1 font-semibold text-primary">Av. de la Costa Brava, Santa Margarita<br />17480 Roses, Girona · Spain</div>
            </div>
            <div class="rounded-2xl bg-sea-foam/60 p-5">
              <div class="text-xs uppercase tracking-widest text-muted-foreground">Parking</div>
              <div class="mt-1 font-semibold text-primary">Free street parking nearby<br />Public lot 3 min walk</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function reviewSection() {
  const fallbackReviewsUrl = "https://www.google.com/maps/search/?api=1&query=Restaurante%20la%20Vela%2C%20Avinguda%20de%20la%20Platja%2028%2C%2017480%20Roses%2C%20Spain";
  return `
    <section id="reviews" class="bg-sea-foam/50 py-24 lg:py-32">
      <div class="mx-auto max-w-7xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <span class="text-xs font-semibold uppercase tracking-[0.35em] text-secondary">Guest Reviews</span>
          <h2 class="mt-4 text-4xl font-bold text-primary sm:text-5xl">Loved by locals & travellers</h2>
          <p class="google-review-summary" data-google-review-summary>Recent guest experiences from Google Maps</p>
        </div>
        <div class="google-reviews-grid" data-google-reviews aria-live="polite">
          ${Array.from({ length: 3 }, () => '<div class="google-review-skeleton" aria-hidden="true"></div>').join("")}
        </div>
        <div class="google-reviews-footer">
          <span class="google-maps-attribution">Reviews supplied by Google Maps</span>
          <a class="google-all-reviews" data-google-all-reviews href="${fallbackReviewsUrl}" target="_blank" rel="noreferrer">Read all reviews on Google ${icon("chevronRight", "h-4 w-4")}</a>
        </div>
      </div>
    </section>
  `;
}

function reviewStars(rating) {
  const roundedRating = Math.round(Math.max(0, Math.min(5, Number(rating) || 0)));
  return Array.from({ length: 5 }, (_, index) => `
    <span class="google-review-star ${index < roundedRating ? "active" : ""}">${icon("star", "h-4 w-4 fill-current")}</span>
  `).join("");
}

function googleReviewCard(review, language = "en") {
  const siteLanguage = language.toUpperCase();
  const translate = (text) => translateString(text, siteLanguage);
  const rawAuthorName = review.author?.name || "Google user";
  const authorName = escapeHtml(rawAuthorName === "Google user" ? translate(rawAuthorName) : rawAuthorName);
  const profileUrl = safeExternalUrl(review.author?.profile_url, "");
  const photoUrl = safeExternalUrl(review.author?.photo_url, "");
  const reviewUrl = safeExternalUrl(review.review_url, "");
  const initials = escapeHtml((review.author?.name || "G").trim().slice(0, 1).toUpperCase());
  const author = profileUrl
    ? `<a href="${escapeHtml(profileUrl)}" target="_blank" rel="noreferrer" class="google-review-author-name">${authorName}</a>`
    : `<span class="google-review-author-name">${authorName}</span>`;

  return `
    <article class="google-review-card">
      <div class="google-review-author">
        ${photoUrl
          ? `<img src="${escapeHtml(photoUrl)}" alt="" class="google-review-avatar" loading="lazy" referrerpolicy="no-referrer">`
          : `<span class="google-review-avatar google-review-avatar-fallback">${initials}</span>`}
        <div class="google-review-author-copy">
          ${author}
          <span>${escapeHtml(review.relative_time || translate("Google review"))}</span>
        </div>
      </div>
      <div class="google-review-stars" aria-label="${escapeHtml(review.rating)} ${escapeHtml(translate("out of 5 stars"))}">${reviewStars(review.rating)}</div>
      <p class="google-review-text">“${escapeHtml(review.text)}”</p>
      <div class="google-review-meta">
        ${review.translated ? `<span>${translate("Translated by Google")}</span>` : `<span>${translate("Google Maps review")}</span>`}
        ${reviewUrl ? `<a href="${escapeHtml(reviewUrl)}" target="_blank" rel="noreferrer">${translate("View original")}</a>` : ""}
      </div>
    </article>
  `;
}

async function loadGoogleReviews(language = "en") {
  const siteLanguage = language.toUpperCase();
  const translate = (text) => translateString(text, siteLanguage);
  const container = document.querySelector("[data-google-reviews]");
  const allReviewsLink = document.querySelector("[data-google-all-reviews]");
  const summary = document.querySelector("[data-google-review-summary]");
  if (!container) return;

  try {
    const response = await fetch(`api/reviews.php?language=${encodeURIComponent(language)}&ts=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json", "Cache-Control": "no-cache" }
    });
    const payload = await response.json();
    const allReviewsUrl = safeExternalUrl(payload.all_reviews_url, "");
    if (allReviewsLink && allReviewsUrl) allReviewsLink.href = allReviewsUrl;
    if (!response.ok || !Array.isArray(payload.reviews) || payload.reviews.length === 0) {
      throw new Error(payload.error || "Google reviews are unavailable.");
    }

    container.innerHTML = payload.reviews.slice(0, 3).map((review) => googleReviewCard(review, language)).join("");
    if (summary) {
      const rating = Number(payload.rating);
      const count = Number(payload.review_count);
      const locale = { EN: "en-GB", NL: "nl-NL", ES: "es-ES", FR: "fr-FR" }[siteLanguage] || "en-GB";
      summary.textContent = Number.isFinite(rating) && Number.isFinite(count)
        ? `${rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ${translate("on Google")} · ${count.toLocaleString(locale)} ${translate("reviews")}`
        : translate("Recent guest experiences from Google Maps");
    }
  } catch {
    container.innerHTML = `
      <div class="google-reviews-unavailable">
        <strong>${translate("Google reviews are temporarily unavailable.")}</strong>
        <span>${translate("You can still read every review directly on Google Maps.")}</span>
      </div>
    `;
  }
}

function contact() {
  const cards = [
    ["Phone", restaurant.phone, restaurant.phoneHref, "phone"],
    ["WhatsApp", "Message us", restaurant.whatsappHref, "message"],
    ["Email", restaurant.email, restaurant.emailHref, "mail"],
    ["Address", "Santa Margarita, Roses", "#location", "pin"]
  ];

  return `
    <section id="contact" class="py-24 lg:py-32">
      <div class="mx-auto max-w-7xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <span class="text-xs font-semibold uppercase tracking-[0.35em] text-secondary">Get in Touch</span>
          <h2 class="mt-4 text-4xl font-bold text-primary sm:text-5xl">We'd love to hear from you</h2>
        </div>
        <div class="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          ${cards.map(([label, value, href, iconName]) => `
            <a href="${href}" class="group rounded-3xl bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
              <div class="grid h-12 w-12 place-items-center rounded-full bg-gradient-sea text-white shadow-soft">${icon(iconName)}</div>
              <div class="mt-5 text-xs uppercase tracking-widest text-muted-foreground">${label}</div>
              <div class="mt-1 font-semibold text-primary">${value}</div>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function footer() {
  return `
    <footer class="bg-primary text-white">
      <div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="flex items-center gap-3">
            <div class="grid h-11 w-11 place-items-center rounded-full bg-white/10"><span class="font-display text-lg font-bold">LV</span></div>
            <div class="leading-tight"><div class="font-bold tracking-wide">${restaurant.name}</div><div class="text-[10px] uppercase tracking-[0.25em] opacity-70">${restaurant.subtitle}</div></div>
          </div>
          <p class="mt-5 max-w-xs text-sm text-white/70">Authentic Mediterranean dining with a Dutch touch, on the Costa Brava.</p>
          <div class="mt-6 flex gap-3">
            <a href="#" aria-label="Instagram" class="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-accent transition-colors">${icon("instagram", "h-4 w-4")}</a>
            <a href="#" aria-label="Facebook" class="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-accent transition-colors">${icon("facebook", "h-4 w-4")}</a>
          </div>
        </div>
        <div>
          <div class="text-xs uppercase tracking-[0.3em] text-white/50">Explore</div>
          <ul class="mt-5 space-y-2 text-sm">${navItems.map((item) => `<li><a href="${linkFor(item)}" class="text-white/80 hover:text-accent transition-colors">${item}</a></li>`).join("")}</ul>
        </div>
        <div>
          <div class="text-xs uppercase tracking-[0.3em] text-white/50">Hours</div>
          <ul class="mt-5 space-y-2 text-sm text-white/80">${openingHours.map(([day, time]) => `<li class="flex justify-between gap-6"><span>${day}</span><span class="text-white/60">${time}</span></li>`).join("")}</ul>
        </div>
        <div>
          <div class="text-xs uppercase tracking-[0.3em] text-white/50">Visit</div>
          <address class="mt-5 not-italic text-sm text-white/80 leading-relaxed">${restaurant.addressLines.join("<br />")}<br /><a href="${restaurant.phoneHref}" class="mt-3 inline-block hover:text-accent">${restaurant.phone}</a></address>
        </div>
      </div>
      <div class="border-t border-white/10">
        <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/50 sm:flex-row">
          <div>© 2026 La Vela Bar Restaurante. All rights reserved.</div>
          <div>Roses · Costa Brava · España</div>
        </div>
      </div>
    </footer>
  `;
}

function attachInteractions() {
  const header = document.getElementById("site-header");
  const menu = document.getElementById("mobile-menu");
  const toggle = document.getElementById("menu-toggle");
  const languageButtons = document.querySelectorAll('button[aria-label="Change language"]');
  const fullMenuModalElement = document.getElementById("full-menu-modal");
  const fullMenuList = fullMenuModalElement?.querySelector("[data-full-menu-list]");
  const fullMenuTabs = fullMenuModalElement?.querySelectorAll("[data-menu-category]");
  const fullMenuHeroImage = fullMenuModalElement?.querySelector("[data-full-menu-hero-image]");

  function syncHeader() {
    header?.classList.toggle("scrolled", window.scrollY > 24);
  }

  function setMenu(open) {
    menu?.classList.toggle("open", open);
    header?.classList.toggle("menu-open", open);
    menu?.setAttribute("aria-hidden", String(!open));
    toggle?.setAttribute("aria-expanded", String(open));
  }

  function currentLanguage() {
    return localStorage.getItem("laVelaLanguage") || "EN";
  }

  function renderFullMenuItems(category = "Appetizers") {
    if (!fullMenuList) return;
    fullMenuList.innerHTML = fullMenuItems
      .filter((item) => item.category === category)
      .map((item) => {
        const itemName = item.name;
        const itemDescription = item.description;
        return `
          <article class="full-menu-item">
            <img class="full-menu-item-image" src="${escapeHtml(fullMenuItemImage(item))}" alt="${escapeHtml(itemName)}" loading="lazy" />
            <div class="full-menu-item-copy">
              <div class="full-menu-item-title">
                <h3>${escapeHtml(itemName)}</h3>
                <strong>${escapeHtml(item.price)}</strong>
              </div>
              ${itemDescription ? `<p>${escapeHtml(itemDescription)}</p>` : ""}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function setFullMenuCategory(category) {
    fullMenuTabs?.forEach((tab) => {
      const isActive = tab.dataset.menuCategory === category;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
    if (fullMenuHeroImage) {
      fullMenuHeroImage.src = menuCategoryImage(category);
      fullMenuHeroImage.alt = translateString(category, currentLanguage());
      fullMenuHeroImage.dataset.originalAlt = category;
    }
    renderFullMenuItems(category);
  }

  function setFullMenuOpen(open) {
    fullMenuModalElement?.classList.toggle("open", open);
    fullMenuModalElement?.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("full-menu-is-open", open);
    if (open) {
      const activeCategory = fullMenuModalElement?.querySelector(".full-menu-tab.active")?.dataset.menuCategory || "Appetizers";
      setFullMenuCategory(activeCategory);
      loadFullMenuItemsFromDatabase().then(() => setFullMenuCategory(activeCategory));
    }
  }

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
  toggle?.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  document.querySelectorAll("#mobile-menu a, a[href^='#']").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.querySelectorAll("[data-full-menu-open]").forEach((button) => {
    button.addEventListener("click", () => {
      setFullMenuCategory(button.dataset.fullMenuOpen || "Appetizers");
      setFullMenuOpen(true);
    });
  });
  document.querySelectorAll("[data-full-menu-close]").forEach((button) => {
    button.addEventListener("click", () => setFullMenuOpen(false));
  });
  fullMenuTabs?.forEach((tab) => {
    tab.addEventListener("click", () => setFullMenuCategory(tab.dataset.menuCategory));
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setFullMenuOpen(false);
  });
  window.addEventListener("focus", () => {
    loadFullMenuItemsFromDatabase().then(() => {
      const activeCategory = fullMenuModalElement?.querySelector(".full-menu-tab.active")?.dataset.menuCategory || "Appetizers";
      setFullMenuCategory(activeCategory);
    });
  });
  document.querySelectorAll("button").forEach((button) => {
    if (button.textContent.trim() === "View Menu") {
      button.addEventListener("click", () => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }));
    }
  });
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.querySelector(".form-note")?.remove();
      const language = localStorage.getItem("laVelaLanguage") || "EN";
      const note = translateString("Thank you. We will confirm your reservation shortly.", language);
      form.insertAdjacentHTML("beforeend", `<div class="form-note sm:col-span-2">${note}</div>`);
    });
  });

  function rememberOriginalText() {
    const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.textContent.trim()) {
        originalText.set(node, node.textContent);
      }
      node = walker.nextNode();
    }
  }

  function setLanguage(language) {
    const dictionary = translations[language] || {};
    localStorage.setItem("laVelaLanguage", language);
    document.documentElement.lang = language.toLowerCase();
    setPageMetadata(language);

    const googleMap = document.querySelector("[data-google-map]");
    const mapLanguage = language.toLowerCase();
    const mapUrl = `https://www.google.com/maps?q=Santa+Margarita+Roses+Girona+Spain&output=embed&hl=${mapLanguage}`;
    if (googleMap && googleMap.getAttribute("src") !== mapUrl) {
      googleMap.setAttribute("src", mapUrl);
    }

    const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      const original = originalText.get(node);
      if (original) {
        const trimmed = original.trim();
        const key = normalizeText(trimmed);
        const replacement = language === "EN" ? trimmed : dictionary[key] || trimmed;
        node.textContent = original.replace(trimmed, replacement);
      }
      node = walker.nextNode();
    }

    document.querySelectorAll("[placeholder]").forEach((field) => {
      if (!field.dataset.originalPlaceholder) {
        field.dataset.originalPlaceholder = field.getAttribute("placeholder");
      }
      const originalPlaceholder = field.dataset.originalPlaceholder;
      field.setAttribute("placeholder", translateString(originalPlaceholder, language));
    });

    document.querySelectorAll("[aria-label], [alt], [title]").forEach((element) => {
      ["aria-label", "alt", "title"].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        const dataKey = `original${attribute
          .split("-")
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join("")}`;
        if (!element.dataset[dataKey]) {
          element.dataset[dataKey] = element.getAttribute(attribute);
        }
        element.setAttribute(attribute, translateString(element.dataset[dataKey], language));
      });
    });

    languageButtons.forEach((button) => {
      const label = button.querySelector("span");
      if (label) label.textContent = language;
    });

    renderFullMenuItems(fullMenuModalElement?.querySelector(".full-menu-tab.active")?.dataset.menuCategory || "Appetizers");
    loadGoogleReviews(language.toLowerCase());
  }

  rememberOriginalText();
  const savedLanguage = localStorage.getItem("laVelaLanguage");
  setLanguage(languageCodes.includes(savedLanguage) ? savedLanguage : "EN");
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const currentLanguage = localStorage.getItem("laVelaLanguage") || "EN";
      const nextLanguage = languageCodes[(languageCodes.indexOf(currentLanguage) + 1) % languageCodes.length];
      setLanguage(nextLanguage);
    });
  });
  setFullMenuCategory("Appetizers");
  loadFullMenuItemsFromDatabase().then(() => {
    const activeCategory = fullMenuModalElement?.querySelector(".full-menu-tab.active")?.dataset.menuCategory || "Appetizers";
    setFullMenuCategory(activeCategory);
  });
}

app.innerHTML = `
  <div class="min-h-screen bg-background text-foreground">
    ${header()}
    ${hero()}
    ${about()}
    ${menu()}
    ${gallery()}
    ${reservation()}
    ${locationAndHours()}
    ${reviewSection()}
    ${contact()}
    ${footer()}
  </div>
`;

attachInteractions();
