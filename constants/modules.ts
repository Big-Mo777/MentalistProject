export interface Module {
  id: number;
  title: string;
  icon: string;
  description: string;
  progress: number;
  objectives: string[];
  content: {
    sections: {
      title: string;
      text: string;
    }[];
  };
  exercises: {
    id: number;
    title: string;
    description: string;
    completed: boolean;
  }[];
}

export const MODULES: Module[] = [
  {
    id: 1,
    title: 'Observation',
    icon: 'eye',
    description: 'Apprends à observer les micro-gestes, la posture, le regard et l\'attitude générale',
    progress: 0,
    objectives: [
      'Détecter les micro-expressions faciales',
      'Observer les mouvements des mains et leur signification',
      'Analyser la posture et le langage corporel',
      'Développer une attention aux détails'
    ],
    content: {
      sections: [
        {
          title: 'Les fondamentaux de l\'observation',
          text: 'L\'observation est la base du mentalisme. Un mentaliste doit développer une capacité exceptionnelle à remarquer les détails que la plupart des gens manquent. Cela commence par une attention consciente à l\'environnement et aux personnes.'
        },
        {
          title: 'Micro-expressions',
          text: 'Les micro-expressions sont des expressions faciales involontaires qui durent moins d\'une seconde. Elles révèlent les véritables émotions d\'une personne, même lorsqu\'elle essaie de les cacher.'
        },
        {
          title: 'Le langage des mains',
          text: 'Les mains sont extrêmement expressives. Observer leur position, leurs mouvements et leur tension peut révéler le stress, la nervosité, la confiance ou le mensonge.'
        }
      ]
    },
    exercises: [
      {
        id: 1,
        title: 'Observation quotidienne',
        description: 'Pendant 5 minutes, observe une personne dans un lieu public et note 10 détails',
        completed: false
      },
      {
        id: 2,
        title: 'Analyse de photos',
        description: 'Regarde 5 photos de personnes et identifie leur posture dominante',
        completed: false
      }
    ]
  },
  {
    id: 2,
    title: 'Langage du Corps',
    icon: 'user',
    description: 'Maîtrise l\'interprétation du non-verbal, du ton de voix et de la respiration',
    progress: 0,
    objectives: [
      'Comprendre les signaux de la posture',
      'Détecter le stress et la nervosité',
      'Analyser le ton et le rythme vocal',
      'Observer les patterns respiratoires'
    ],
    content: {
      sections: [
        {
          title: 'La posture révèle tout',
          text: 'La façon dont une personne se tient debout ou s\'assoit en dit long sur son état émotionnel. Une posture ouverte indique confiance et réceptivité, tandis qu\'une posture fermée suggère défensivité ou inconfort.'
        },
        {
          title: 'Respiration et émotions',
          text: 'La respiration change avec nos émotions. Une respiration rapide et peu profonde indique stress ou anxiété, tandis qu\'une respiration lente et profonde suggère calme et contrôle.'
        }
      ]
    },
    exercises: [
      {
        id: 1,
        title: 'Miroir corporel',
        description: 'Pratique l\'observation de ta propre posture et comment elle affecte tes émotions',
        completed: false
      }
    ]
  },
  {
    id: 3,
    title: 'Mémoire & Palais Mental',
    icon: 'brain',
    description: 'Développe ta mémoire avec des techniques de mémorisation puissantes',
    progress: 0,
    objectives: [
      'Créer ton palais mental',
      'Mémoriser des séquences de chiffres',
      'Utiliser les associations visuelles',
      'Retenir des informations complexes'
    ],
    content: {
      sections: [
        {
          title: 'Le Palais Mental',
          text: 'Le palais mental, ou méthode des loci, est une technique de mémorisation qui utilise la visualisation spatiale. Tu associes des informations à des lieux familiers dans ton esprit.'
        },
        {
          title: 'Associations créatives',
          text: 'Plus une association est bizarre, exagérée ou émotionnelle, plus elle sera facile à mémoriser. Transforme les informations abstraites en images vivantes.'
        }
      ]
    },
    exercises: [
      {
        id: 1,
        title: 'Construis ton palais',
        description: 'Visualise 10 lieux distincts dans ta maison et associe-leur des objets',
        completed: false
      }
    ]
  },
  {
    id: 4,
    title: 'Suggestion & Influence',
    icon: 'message-circle',
    description: 'Apprends le priming, le langage hypnotique et les techniques d\'influence',
    progress: 0,
    objectives: [
      'Utiliser le priming psychologique',
      'Maîtriser le langage hypnotique',
      'Contrôler ton ton et rythme vocal',
      'Créer des suggestions subtiles'
    ],
    content: {
      sections: [
        {
          title: 'Le Priming',
          text: 'Le priming consiste à préparer subtilement l\'esprit d\'une personne à accepter une idée ou à faire un choix particulier, en utilisant des indices subtils avant la suggestion principale.'
        },
        {
          title: 'Langage hypnotique',
          text: 'Certains patterns linguistiques contournent la résistance consciente et parlent directement au subconscient. Les présuppositions, les doubles contraintes et les suggestions indirectes sont des outils puissants.'
        }
      ]
    },
    exercises: [
      {
        id: 1,
        title: 'Pratique du priming',
        description: 'Expérimente avec des conversations où tu introduis subtilement un concept',
        completed: false
      }
    ]
  },
  {
    id: 5,
    title: 'Cold Reading',
    icon: 'sparkles',
    description: 'Développe ton intuition et ta capacité de lecture à froid',
    progress: 0,
    objectives: [
      'Affiner ton intuition naturelle',
      'Lire l\'énergie émotionnelle',
      'Analyser le regard profondément',
      'Développer l\'auto-observation'
    ],
    content: {
      sections: [
        {
          title: 'L\'art de la lecture à froid',
          text: 'Le cold reading combine observation aiguë, psychologie et intuition pour donner des informations apparemment impossibles à connaître. C\'est un mélange de science et d\'art.'
        },
        {
          title: 'Écoute intuitive',
          text: 'Au-delà des mots, écoute ce qui n\'est pas dit. Les pauses, les hésitations, les changements de ton révèlent souvent plus que les paroles elles-mêmes.'
        }
      ]
    },
    exercises: [
      {
        id: 1,
        title: 'Lecture intuitive',
        description: 'Regarde une photo et écris tes premières impressions sans jugement',
        completed: false
      }
    ]
  },
  {
    id: 6,
    title: 'Techniques Avancées',
    icon: 'zap',
    description: 'Maîtrise les forçages psychologiques et les prédictions crédibles',
    progress: 0,
    objectives: [
      'Utiliser les forçages psychologiques',
      'Créer des prédictions convaincantes',
      'Maîtriser le mind reading apparent',
      'Combiner plusieurs techniques'
    ],
    content: {
      sections: [
        {
          title: 'Forçages psychologiques',
          text: 'Un forçage psychologique guide subtilement une personne vers un choix spécifique tout en lui donnant l\'illusion de libre arbitre. C\'est une combinaison de suggestion et de psychologie.'
        },
        {
          title: 'Mind Reading crédible',
          text: 'Le véritable art du mentaliste est de présenter ses déductions comme de la lecture de pensées, en créant une expérience mystérieuse et captivante.'
        }
      ]
    },
    exercises: [
      {
        id: 1,
        title: 'Pratique du forçage',
        description: 'Expérimente avec le forçage équivoque dans une conversation',
        completed: false
      }
    ]
  },
  {
    id: 7,
    title: 'Charisme & Présence',
    icon: 'star',
    description: 'Développe ton charisme, ta voix et ton aura de mentaliste',
    progress: 0,
    objectives: [
      'Maîtriser ta posture et présence',
      'Contrôler ta voix et ton débit',
      'Gérer tes émotions en performance',
      'Créer une aura magnétique'
    ],
    content: {
      sections: [
        {
          title: 'La présence scénique',
          text: 'Un mentaliste captive par sa présence avant même de parler. La posture, le regard et l\'énergie que tu projettes créent une atmosphère de mystère et de confiance.'
        },
        {
          title: 'La voix du mentaliste',
          text: 'Ta voix est ton instrument le plus puissant. Le ton, le rythme, les pauses stratégiques et la modulation créent une expérience hypnotique pour ton audience.'
        }
      ]
    },
    exercises: [
      {
        id: 1,
        title: 'Entraînement vocal',
        description: 'Enregistre-toi en racontant une histoire et analyse ton ton et rythme',
        completed: false
      }
    ]
  }
];
