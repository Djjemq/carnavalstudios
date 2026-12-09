/**
 * Complete trilingual dictionary (ES / FR / EN) and purpose-driven greeting composer.
 */

export const LANGUAGES = ['es', 'fr', 'en'];

export const OPTION_KEYS = {
  music: ['jazz', 'rock', 'pop', 'classical', 'latin', 'lofi', 'acoustic'],
  hobby: ['reading', 'travel', 'art', 'cinema', 'sports', 'nature', 'tech'],
  place: ['ocean', 'mountains', 'forest', 'city'],
  flavor: ['chocolate', 'coffee', 'wine', 'pastry', 'tea', 'gourmet', 'fresh'],
  wish: ['love', 'projects', 'adventures', 'peace', 'surprise'],
};

export const I18N = {
  es: {
    langName: 'Español',
    badgePersonal: 'Edición Navideña · 2026 — 2027',
    badgeClient: 'Felices Fiestas · 2026 — 2027',
    heroTitle: 'Descubre tu tarjeta navideña',
    heroSubtitlePersonal:
      'Elige tus gustos y prepárate para revelar una postal interactiva con música, objetos ilustrados y un deseo lleno de propósito para el 2027.',
    heroSubtitleClient:
      'Gracias por acompañarnos este año. Elige tus gustos y descubre una postal interactiva con propósito para recibir el 2027.',
    previewLabel: 'Vista previa en vivo',
    themeDark: 'Noche',
    themeLight: 'Marfil',
    soundOn: 'Música activa',
    soundOff: 'Activar música',
    shakeSnow: 'Agitar magia',
    step1Label: '1. Tu nombre',
    namePlaceholder: '¿Cómo te llamas?',
    step2Label: '2. Tu música',
    step3Label: '3. Tu pasatiempo',
    step4Label: '4. Tu lugar ideal',
    step5Label: '5. Un sabor favorito',
    step6Label: '6. ¿Qué deseas para el 2027?',
    revealBtnFirst: 'Descubrir mi tarjeta',
    revealBtn: 'Ver mi tarjeta completa',
    showFullMsgBtn: 'Ver mensaje completo',
    hideFullMsgBtn: 'Ocultar mensaje',
    editBtn: 'Personalizar / Editar',
    createOwnBtn: 'Crea tu propia tarjeta',
    downloadBtn: 'Descargar PNG',
    downloadingBtn: 'Generando PNG...',
    shareBtn: 'Compartir enlace',
    copiedToast: '¡Enlace copiado! Ya puedes compartir esta tarjeta.',
    downloadedToast: '¡Tarjeta guardada en alta resolución!',
    nameRequiredToast: 'Escribe tu nombre para personalizar la tarjeta.',
    cardHeaderSeason: 'FELIZ NAVIDAD Y PRÓSPERO 2027',
    cardGreetingPrefix: 'Para',
    cardDefaultRecipient: 'ti',
    signoffPersonalPrefix: 'Con todo nuestro cariño,',
    signoffClientPrefix: 'Con gratitud y los mejores deseos,',
    sharedBanner: 'Recibiste una postal personalizada',
    adminTitle: 'Generador rápido de enlaces',
    adminDesc: 'Pre-llena un enlace para enviarlo por WhatsApp o correo.',
    adminRecipient: 'Nombre del destinatario (opcional)',
    adminMode: 'Versión del enlace',
    adminModePersonal: 'Personal (Familia Menendez)',
    adminModeClient: 'Clientes (Logo Carnaval Studios)',
    adminLang: 'Idioma inicial',
    adminCopy: 'Copiar enlace personalizado',
    adminClose: 'Cerrar',
    music: {
      jazz: {
        label: 'Jazz / Soul',
        purposePhrase: 'un jazz suave y cálido marque el compás de tus días',
      },
      rock: {
        label: 'Rock / Indie',
        purposePhrase: 'la energía del rock y el indie impulse cada nuevo comienzo',
      },
      pop: {
        label: 'Pop / Clásicos',
        purposePhrase: 'tus canciones favoritas celebren cada logro del camino',
      },
      classical: {
        label: 'Clásica / Piano',
        purposePhrase: 'la armonía de un piano sereno acompañe tu claridad',
      },
      latin: {
        label: 'Ritmos Latinos',
        purposePhrase: 'la alegría de los ritmos latinos mantenga vivo tu entusiasmo',
      },
      lofi: {
        label: 'Electrónica / Lo-Fi',
        purposePhrase: 'una frecuencia lo-fi luminosa potencie tu enfoque creativo',
      },
      acoustic: {
        label: 'Acústica / Folk',
        purposePhrase: 'acordes acústicos y honestos abriguen cada paso que des',
      },
    },
    hobby: {
      reading: {
        label: 'Lectura',
        purposePhrase: 'descubrir grandes historias y escribir nuevos capítulos propios',
      },
      travel: {
        label: 'Viajes',
        purposePhrase: 'abrir el mapa, explorar destinos nuevos y coleccionar recuerdos',
      },
      art: {
        label: 'Arte y Fotografía',
        purposePhrase: 'crear belleza, capturar luz propia y dar forma a tus ideas',
      },
      cinema: {
        label: 'Cine y Series',
        purposePhrase: 'emocionarte con grandes relatos y vivir escenas memorables',
      },
      sports: {
        label: 'Deporte',
        purposePhrase: 'cuidar tu energía, moverte con vitalidad y superar tus metas',
      },
      nature: {
        label: 'Naturaleza y Plantas',
        purposePhrase: 'sembrar con paciencia y ver florecer todo lo que cultivas',
      },
      tech: {
        label: 'Videojuegos y Tech',
        purposePhrase: 'explorar mundos nuevos, innovar y conquistar el siguiente nivel',
      },
    },
    place: {
      ocean: {
        label: 'Mar',
        subtitle: 'Playa paradisíaca, arena dorada y brisa turquesa',
        purposePhrase: 'frente a la plenitud de una playa paradisíaca',
      },
      mountains: {
        label: 'Montañas',
        subtitle: 'Cumbres nevadas y cielo despejado',
        purposePhrase: 'con la perspectiva serena de las montañas nevadas',
      },
      forest: {
        label: 'Bosque',
        subtitle: 'Pinos iluminados y refugio cálido',
        purposePhrase: 'en la calma luminosa de un bosque lleno de vida',
      },
      city: {
        label: 'Ciudad',
        subtitle: 'Luces festivas y horizonte nocturno',
        purposePhrase: 'bajo la energía inspiradora de las luces de la ciudad',
      },
    },
    flavor: {
      chocolate: {
        label: 'Chocolate caliente',
        purposePhrase: 'una taza humeante de chocolate caliente',
      },
      coffee: {
        label: 'Café de especialidad',
        purposePhrase: 'un buen café que encienda ideas brillantes',
      },
      wine: {
        label: 'Vino o brindis',
        purposePhrase: 'una copa lista para brindar por lo conquistado',
      },
      pastry: {
        label: 'Repostería navideña',
        purposePhrase: 'el sabor dulce de unas galletas recién horneadas',
      },
      tea: {
        label: 'Té especiado',
        purposePhrase: 'un té aromático para pausar y agradecer',
      },
      gourmet: {
        label: 'Cocina gourmet',
        purposePhrase: 'una mesa abundante llena de grandes sabores',
      },
      fresh: {
        label: 'Frutas / Postre frío',
        purposePhrase: 'la frescura vibrante de un postre favorito',
      },
    },
    wish: {
      love: {
        label: 'Amor y familia',
        closingPersonal:
          'Que tu mayor propósito este 2027 sea cultivar el amor sincero, abrazar sin prisas y atesorar cada instante junto a quienes más quieres.',
        closingClient:
          'Que este 2027 te regale propósito, alegría y tiempo valioso para celebrar y compartir junto a las personas que más quieres.',
      },
      projects: {
        label: 'Nuevos proyectos',
        closingPersonal:
          'Que tu propósito este 2027 sea transformar tus ideas más valientes en proyectos reales que te llenen de orgullo y sentido.',
        closingClient:
          'Que este 2027 impulse proyectos con propósito, metas superadas y grandes éxitos construidos con pasión.',
      },
      adventures: {
        label: 'Nuevas aventuras',
        closingPersonal:
          'Que tu propósito este 2027 sea atreverte a explorar caminos nuevos, vivir experiencias inolvidables y volver siempre con el corazón lleno.',
        closingClient:
          'Que este 2027 te invite a conquistar nuevos horizontes, emprender grandes aventuras y descubrir oportunidades inspiradoras.',
      },
      peace: {
        label: 'Tranquilidad',
        closingPersonal:
          'Que tu propósito este 2027 sea habitar la calma, elegir lo que te da salud y avanzar con serenidad y una sonrisa genuina.',
        closingClient:
          'Que este 2027 te traiga equilibrio, claridad y la tranquilidad necesaria para disfrutar con plenitud cada logro.',
      },
      surprise: {
        label: 'Que me sorprenda la vida',
        closingPersonal:
          'Que tu propósito este 2027 sea mantener la luz encendida y el corazón abierto para recibir sorpresas maravillosas que superen lo imaginado.',
        closingClient:
          'Que este 2027 ilumine tu camino con gratas sorpresas, coincidencias afortunadas y motivos inesperados para celebrar.',
      },
    },
    composeMessage({ place, music, hobby, flavor, wish, isClient }) {
      const opening = isClient
        ? `Deseamos que el 2027 te regale momentos con verdadero propósito ${place.purposePhrase}, que ${music.purposePhrase}, y que nunca te falte el tiempo para ${hobby.purposePhrase} ni el placer de celebrar con ${flavor.purposePhrase}.`
        : `Deseamos que en este 2027 vivas cada día con propósito ${place.purposePhrase}, que ${music.purposePhrase}, y que siempre encuentres espacio para ${hobby.purposePhrase} mientras disfrutas ${flavor.purposePhrase}.`;
      const closing = isClient ? wish.closingClient : wish.closingPersonal;
      return { opening, closing };
    },
  },

  fr: {
    langName: 'Français',
    badgePersonal: 'Édition de Noël · 2026 — 2027',
    badgeClient: 'Joyeuses Fêtes · 2026 — 2027',
    heroTitle: 'Découvrez votre carte de Noël',
    heroSubtitlePersonal:
      'Choisissez vos envies et révélez une carte interactive en musique, en illustrations et avec des vœux porteurs de sens pour 2027.',
    heroSubtitleClient:
      'Merci pour votre confiance cette année. Choisissez vos préférences pour révéler une carte interactive pleine de sens pour 2027.',
    previewLabel: 'Aperçu en direct',
    themeDark: 'Nuit',
    themeLight: 'Ivoire',
    soundOn: 'Musique active',
    soundOff: 'Activer la musique',
    shakeSnow: 'Secouer la magie',
    step1Label: '1. Votre prénom',
    namePlaceholder: 'Comment vous appelez-vous ?',
    step2Label: '2. Votre musique',
    step3Label: '3. Votre passe-temps',
    step4Label: '4. Votre lieu idéal',
    step5Label: '5. Une saveur préférée',
    step6Label: '6. Votre vœu pour 2027',
    revealBtnFirst: 'Découvrir ma carte',
    revealBtn: 'Voir ma carte complète',
    showFullMsgBtn: 'Voir le message complet',
    hideFullMsgBtn: 'Masquer le message',
    editBtn: 'Modifier mes choix',
    createOwnBtn: 'Créer ma propre carte',
    downloadBtn: 'Télécharger en PNG',
    downloadingBtn: 'Création du PNG...',
    shareBtn: 'Partager le lien',
    copiedToast: 'Lien copié ! Vous pouvez partager cette carte.',
    downloadedToast: 'Carte téléchargée en haute résolution !',
    nameRequiredToast: 'Indiquez votre prénom pour personnaliser la carte.',
    cardHeaderSeason: 'JOYEUX NOËL ET BELLE ANNÉE 2027',
    cardGreetingPrefix: 'Pour',
    cardDefaultRecipient: 'vous',
    signoffPersonalPrefix: 'Avec toute notre affection,',
    signoffClientPrefix: 'Avec gratitude et nos meilleurs vœux,',
    sharedBanner: 'Vous avez reçu une carte personnalisée',
    adminTitle: 'Générateur rapide de liens',
    adminDesc: 'Préparez un lien prêt à envoyer par WhatsApp ou e-mail.',
    adminRecipient: 'Nom du destinataire (optionnel)',
    adminMode: 'Version du lien',
    adminModePersonal: 'Personnel (Familia Menendez)',
    adminModeClient: 'Clients (Logo Carnaval Studios)',
    adminLang: 'Langue initiale',
    adminCopy: 'Copier le lien personnalisé',
    adminClose: 'Fermer',
    music: {
      jazz: {
        label: 'Jazz / Soul',
        purposePhrase: 'un jazz chaleureux donne le tempo juste à vos journées',
      },
      rock: {
        label: 'Rock / Indie',
        purposePhrase: 'l’énergie du rock et de l’indie porte chacun de vos élans',
      },
      pop: {
        label: 'Pop / Classiques',
        purposePhrase: 'vos chansons préférées célèbrent chaque belle étape',
      },
      classical: {
        label: 'Classique / Piano',
        purposePhrase: 'la justesse d’un piano inspire votre clarté',
      },
      latin: {
        label: 'Rythmes Latins',
        purposePhrase: 'la joie des rythmes latins nourrisse votre enthousiasme',
      },
      lofi: {
        label: 'Électro / Lo-Fi',
        purposePhrase: 'une mélodie lo-fi lumineuse accompagne votre créativité',
      },
      acoustic: {
        label: 'Acoustique / Folk',
        purposePhrase: 'des accords acoustiques sincères réchauffent chacun de vos pas',
      },
    },
    hobby: {
      reading: {
        label: 'Lecture',
        purposePhrase: 'explorer de beaux récits et écrire vos propres chapitres',
      },
      travel: {
        label: 'Voyages',
        purposePhrase: 'ouvrir le monde et collectionner des horizons inoubliables',
      },
      art: {
        label: 'Art & Photo',
        purposePhrase: 'saisir la beauté et donner vie à vos inspirations',
      },
      cinema: {
        label: 'Cinéma & Séries',
        purposePhrase: 'vibrer devant de grandes histoires et créer des scènes mémorables',
      },
      sports: {
        label: 'Sport',
        purposePhrase: 'cultiver votre vitalité et franchir chaque nouveau défi',
      },
      nature: {
        label: 'Nature & Plantes',
        purposePhrase: 'semer avec patience et voir fleurir ce qui compte vraiment',
      },
      tech: {
        label: 'Jeux vidéo & Tech',
        purposePhrase: 'imaginer de nouveaux mondes et passer au niveau supérieur',
      },
    },
    place: {
      ocean: {
        label: 'Mer',
        subtitle: 'Plage paradisiaque, sable doré et eau turquoise',
        purposePhrase: 'face à la plénitude d’une plage paradisiaque',
      },
      mountains: {
        label: 'Montagnes',
        subtitle: 'Sommets enneigés et air pur',
        purposePhrase: 'avec la hauteur sereine des montagnes enneigées',
      },
      forest: {
        label: 'Forêt',
        subtitle: 'Sapins illuminés et refuge chaleureux',
        purposePhrase: 'dans le calme lumineux d’une forêt vivante',
      },
      city: {
        label: 'Ville',
        subtitle: 'Lumières festives et nuit scintillante',
        purposePhrase: 'sous l’élan inspirant des lumières de la ville',
      },
    },
    flavor: {
      chocolate: {
        label: 'Chocolat chaud',
        purposePhrase: 'une tasse fumante de chocolat chaud',
      },
      coffee: {
        label: 'Café de spécialité',
        purposePhrase: 'un bon café qui éveille les plus belles idées',
      },
      wine: {
        label: 'Vin ou champagne',
        purposePhrase: 'un verre levé pour célébrer vos réussites',
      },
      pastry: {
        label: 'Pâtisseries de Noël',
        purposePhrase: 'la douceur de biscuits fraîchement dorés',
      },
      tea: {
        label: 'Thé épicé',
        purposePhrase: 'un thé parfumé pour savourer chaque pause',
      },
      gourmet: {
        label: 'Cuisine gourmet',
        purposePhrase: 'une belle table riche en saveurs mémorables',
      },
      fresh: {
        label: 'Fruits / Dessert frais',
        purposePhrase: 'la fraîcheur éclatante d’un dessert choisi',
      },
    },
    wish: {
      love: {
        label: 'Amour et famille',
        closingPersonal:
          'Que votre plus beau cap en 2027 soit de cultiver l’amour sincère et de chérir chaque moment partagé avec les vôtres.',
        closingClient:
          'Que 2027 vous offre un bel équilibre, du sens et de précieux moments de joie auprès de vos proches.',
      },
      projects: {
        label: 'Nouveaux projets',
        closingPersonal:
          'Que votre élan en 2027 transforme vos idées audacieuses en projets concrets, lumineux et pleins de sens.',
        closingClient:
          'Que 2027 ouvre la voie à des projets ambitieux, porteurs de sens et couronnés de belles réussites.',
      },
      adventures: {
        label: 'Nouvelles aventures',
        closingPersonal:
          'Que votre cap en 2027 vous invite à oser de nouveaux chemins et à vivre des aventures qui enrichissent l’âme.',
        closingClient:
          'Que 2027 vous entraîne vers de nouveaux horizons, de belles découvertes et des aventures inspirantes.',
      },
      peace: {
        label: 'Tranquillité',
        closingPersonal:
          'Que votre intention pour 2027 soit d’avancer avec calme, clarté et un sourire paisible vers l’essentiel.',
        closingClient:
          'Que 2027 vous apporte sérénité, équilibre et la clarté nécessaire pour savourer pleinement chaque accomplissement.',
      },
      surprise: {
        label: 'Me laisser surprendre',
        closingPersonal:
          'Que votre élan en 2027 garde la porte ouverte à l’inattendu, prêt à accueillir des surprises lumineuses.',
        closingClient:
          'Que 2027 illumine votre route de belles surprises et d’opportunités qui dépassent vos attentes.',
      },
    },
    composeMessage({ place, music, hobby, flavor, wish, isClient }) {
      const opening = isClient
        ? `Nous souhaitons que 2027 vous offre des instants pleins de sens ${place.purposePhrase}, qu’${music.purposePhrase}, et que vous trouviez toujours le temps de ${hobby.purposePhrase} en savourant ${flavor.purposePhrase}.`
        : `Nous vous souhaitons de vivre 2027 avec intention et joie ${place.purposePhrase}, qu’${music.purposePhrase}, tout en gardant le temps de ${hobby.purposePhrase} autour de ${flavor.purposePhrase}.`;
      // Fix clean French elision when music.purposePhrase does not start with vowel
      const cleanOpening = opening.replace(/qu’([^aeiouhéèêàîôùyAEIOUH])/g, 'que $1');
      const closing = isClient ? wish.closingClient : wish.closingPersonal;
      return { opening: cleanOpening, closing };
    },
  },

  en: {
    langName: 'English',
    badgePersonal: 'Holiday Edition · 2026 — 2027',
    badgeClient: 'Season’s Greetings · 2026 — 2027',
    heroTitle: 'Discover your holiday card',
    heroSubtitlePersonal:
      'Pick your favorite things and reveal an interactive keepsake with music, illustrated details, and a purposeful wish for 2027.',
    heroSubtitleClient:
      'Thank you for sharing this year with us. Choose your favorites to reveal an interactive card filled with purpose for 2027.',
    previewLabel: 'Live preview',
    themeDark: 'Night',
    themeLight: 'Ivory',
    soundOn: 'Music playing',
    soundOff: 'Play music',
    shakeSnow: 'Shake magic',
    step1Label: '1. Your name',
    namePlaceholder: 'What is your name?',
    step2Label: '2. Your music',
    step3Label: '3. Your hobby',
    step4Label: '4. Your ideal place',
    step5Label: '5. A favorite flavor',
    step6Label: '6. Your wish for 2027',
    revealBtnFirst: 'Discover my card',
    revealBtn: 'Reveal my full card',
    showFullMsgBtn: 'Read full message',
    hideFullMsgBtn: 'Hide message',
    editBtn: 'Customize / Edit',
    createOwnBtn: 'Create your own card',
    downloadBtn: 'Download PNG',
    downloadingBtn: 'Rendering PNG...',
    shareBtn: 'Share link',
    copiedToast: 'Link copied! Ready to share your card.',
    downloadedToast: 'High-resolution card saved!',
    nameRequiredToast: 'Enter your name to personalize the card.',
    cardHeaderSeason: 'MERRY CHRISTMAS & HAPPY 2027',
    cardGreetingPrefix: 'For',
    cardDefaultRecipient: 'you',
    signoffPersonalPrefix: 'With all our warmth,',
    signoffClientPrefix: 'With gratitude and warmest wishes,',
    sharedBanner: 'Someone crafted a holiday card for you',
    adminTitle: 'Quick link builder',
    adminDesc: 'Create a pre-filled link ready for WhatsApp or email.',
    adminRecipient: 'Recipient name (optional)',
    adminMode: 'Link version',
    adminModePersonal: 'Personal (Familia Menendez)',
    adminModeClient: 'Clients (Carnaval Studios Logo)',
    adminLang: 'Initial language',
    adminCopy: 'Copy custom link',
    adminClose: 'Close',
    music: {
      jazz: {
        label: 'Jazz / Soul',
        purposePhrase: 'warm jazz sets an effortless rhythm for your days',
      },
      rock: {
        label: 'Rock / Indie',
        purposePhrase: 'bright rock and indie energy fuels every fresh start',
      },
      pop: {
        label: 'Pop / Classics',
        purposePhrase: 'your favorite anthems celebrate every milestone ahead',
      },
      classical: {
        label: 'Classical / Piano',
        purposePhrase: 'graceful piano harmonies bring clarity to your path',
      },
      latin: {
        label: 'Latin Rhythms',
        purposePhrase: 'vibrant Latin rhythms keep joy and movement alive',
      },
      lofi: {
        label: 'Electronic / Lo-Fi',
        purposePhrase: 'a luminous lo-fi flow empowers your finest ideas',
      },
      acoustic: {
        label: 'Acoustic / Folk',
        purposePhrase: 'honest acoustic chords warm every step you take',
      },
    },
    hobby: {
      reading: {
        label: 'Reading',
        purposePhrase: 'get lost in great stories and write bold chapters of your own',
      },
      travel: {
        label: 'Travel',
        purposePhrase: 'pack with curiosity, explore new horizons, and gather memories',
      },
      art: {
        label: 'Art & Photography',
        purposePhrase: 'frame golden light and bring meaningful visions to life',
      },
      cinema: {
        label: 'Cinema & Series',
        purposePhrase: 'enjoy unforgettable stories and star in bright moments of your own',
      },
      sports: {
        label: 'Sports & Movement',
        purposePhrase: 'move with vitality, protect your energy, and reach new peaks',
      },
      nature: {
        label: 'Nature & Plants',
        purposePhrase: 'plant with intention and watch everything you nurture bloom',
      },
      tech: {
        label: 'Gaming & Tech',
        purposePhrase: 'explore new worlds, create boldly, and unlock the next level',
      },
    },
    place: {
      ocean: {
        label: 'Ocean',
        subtitle: 'Paradise beach, golden sand and turquoise breeze',
        purposePhrase: 'by the sunlit calm of a paradise beach',
      },
      mountains: {
        label: 'Mountains',
        subtitle: 'Snowy peaks and crisp alpine skies',
        purposePhrase: 'with the crisp perspective of snow-dusted mountains',
      },
      forest: {
        label: 'Forest',
        subtitle: 'Lantern-lit pines and fireside warmth',
        purposePhrase: 'inside the glowing calm of a timeless forest',
      },
      city: {
        label: 'City',
        subtitle: 'Festive lights and midnight skyline',
        purposePhrase: 'beneath the inspiring sparkle of the city skyline',
      },
    },
    flavor: {
      chocolate: {
        label: 'Hot Chocolate',
        purposePhrase: 'a steaming mug of rich hot chocolate',
      },
      coffee: {
        label: 'Specialty Coffee',
        purposePhrase: 'a freshly brewed coffee sparking bright ideas',
      },
      wine: {
        label: 'Wine or Bubbly',
        purposePhrase: 'a raised glass toasting everything ahead',
      },
      pastry: {
        label: 'Holiday Baking',
        purposePhrase: 'the warm sweetness of freshly baked treats',
      },
      tea: {
        label: 'Spiced Tea',
        purposePhrase: 'a fragrant spiced tea for unhurried gratitude',
      },
      gourmet: {
        label: 'Gourmet Food',
        purposePhrase: 'an abundant table full of memorable flavors',
      },
      fresh: {
        label: 'Fresh Fruit / Cold Treat',
        purposePhrase: 'a bright, refreshing favorite treat',
      },
    },
    wish: {
      love: {
        label: 'Love & Family',
        closingPersonal:
          'May your guiding purpose in 2027 be to nurture deep love, linger in warm embraces, and treasure every moment with your people.',
        closingClient:
          'May 2027 bring meaningful purpose, joy, and treasured time celebrating alongside the people who matter most.',
      },
      projects: {
        label: 'New Projects',
        closingPersonal:
          'May your purpose in 2027 turn bold ideas into real creations that fill you with pride and momentum.',
        closingClient:
          'May 2027 spark purposeful projects, rewarding collaborations, and milestones worth celebrating.',
      },
      adventures: {
        label: 'New Adventures',
        closingPersonal:
          'May your purpose in 2027 inspire you to explore uncharted roads and collect stories that light up your heart.',
        closingClient:
          'May 2027 open exciting horizons, fresh discoveries, and adventures that elevate your journey.',
      },
      peace: {
        label: 'Peace & Calm',
        closingPersonal:
          'May your purpose in 2027 be to protect your peace, move with clarity, and carry an unhurried smile every day.',
        closingClient:
          'May 2027 bring steady balance, clarity, and the calm to savor every achievement along the way.',
      },
      surprise: {
        label: 'Let Life Surprise Me',
        closingPersonal:
          'May your purpose in 2027 keep your heart bright and wide open for luminous surprises beyond anything imagined.',
        closingClient:
          'May 2027 brighten your path with welcome surprises and unexpected opportunities worth celebrating.',
      },
    },
    composeMessage({ place, music, hobby, flavor, wish, isClient }) {
      const opening = isClient
        ? `We wish you a 2027 lived with clear purpose ${place.purposePhrase}, where ${music.purposePhrase}, and you always make time to ${hobby.purposePhrase} while savoring ${flavor.purposePhrase}.`
        : `We wish you a 2027 filled with purpose ${place.purposePhrase}, where ${music.purposePhrase}, and you always find time to ${hobby.purposePhrase} alongside ${flavor.purposePhrase}.`;
      const closing = isClient ? wish.closingClient : wish.closingPersonal;
      return { opening, closing };
    },
  },
};

export function detectDefaultLanguage() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = (params.get('l') || params.get('lang') || '').toLowerCase();
  if (LANGUAGES.includes(urlLang)) return urlLang;

  const navLang = (navigator.language || 'es').slice(0, 2).toLowerCase();
  if (LANGUAGES.includes(navLang)) return navLang;
  return 'es';
}
