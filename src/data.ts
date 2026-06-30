import { Curriculum, TimelineEvent, MapPin, QuizQuestion, VaultItem, LeaderboardUser } from './types';

export const curriculumData: Curriculum = {
  '10': [
    {
      id: 'c10s1',
      title: 'Rise of Nationalism in India',
      subject: 'History',
      episodes: [
        {
          id: 'e101',
          episodeNumber: 1,
          title: 'The Spark of Satyagraha',
          duration: '14 mins',
          videoUrl: 'https://www.youtube.com/embed/S_g4YisR_uM', // Sample video on Satyagraha / Indian Nationalism
          isFree: true,
          notesContent: `### Episode 01 Notes: The Spark of Satyagraha

**Satyagraha: The Power of Truth**
Satyagraha was a novel method of mass agitation, which Mahatma Gandhi pioneered in South Africa and then brought to India in 1915. It emphasized the power of truth and the need to search for truth.

#### 1. Key Principles of Satyagraha:
- **Non-violence (Ahimsa):** Gandhi believed that non-violence is a weapon of the strong, not the weak. It can unite all Indians.
- **Moral Force:** It suggested that if the cause is true and the struggle is against injustice, physical force is not necessary.
- **Appeal to Conscience:** A satyagrahi does not seek to destroy the oppressor, but to make them see the truth.

#### 2. Early Satyagrahas in India:
- **Champaran (Bihar, 1917):** To struggle against the oppressive indigo plantation system.
- **Kheda (Gujarat, 1917):** Demanding relaxation in revenue collection due to crop failure and plague.
- **Ahmedabad (Gujarat, 1918):** To support cotton mill workers demanding higher wages.`,
          assignmentQuestion: 'Explain the three early Satyagraha movements organized by Mahatma Gandhi in India, highlighting their respective objectives and locations.'
        },
        {
          id: 'e102',
          episodeNumber: 2,
          title: 'The Rowlatt Act & Jallianwala Bagh',
          duration: '18 mins',
          videoUrl: 'https://www.youtube.com/embed/N-Ria9D18jQ',
          isFree: true,
          notesContent: `### Episode 02 Notes: Rowlatt Act & Jallianwala Bagh Massacre

**The Rowlatt Act (1919)**
The Imperial Legislative Council passed this act despite united opposition from Indian members.
- It gave the government enormous powers to repress political activities.
- Allowed detention of political prisoners without trial for up to two years.

**Jallianwala Bagh Massacre (13 April 1919)**
- **Background:** A large crowd gathered at Jallianwala Bagh in Amritsar. Some came to protest the arrest of leaders (Satyapal & Saifuddin Kitchlew); others came to attend the annual Baisakhi fair.
- **General Dyer\'s Action:** Being from outside the city, many villagers were unaware of the martial law that had been imposed. General Dyer entered the area, blocked the exit points, and opened fire on the peaceful crowd, killing hundreds.
- **His Objective:** To 'produce a moral effect', to create in the minds of satyagrahis a feeling of terror and awe.
- **Aftermath:** Crowds took to the streets in North Indian towns. Strikes, clashes with police, and attacks on government buildings followed. Gandhi called off the movement due to violence.`,
          assignmentQuestion: 'What was the Rowlatt Act? Why did Indians protest against it, and how did British authorities retaliate?'
        },
        {
          id: 'e103',
          episodeNumber: 3,
          title: 'Non-Cooperation to Civil Disobedience',
          duration: '22 mins',
          videoUrl: 'https://www.youtube.com/embed/RkS7_76j4X4',
          isFree: false,
          notesContent: `### Episode 03 Notes: Non-Cooperation and Salt Satyagraha

**Why Non-Cooperation?**
In his famous book *Hind Swaraj* (1909), Mahatma Gandhi declared that British rule was established in India with the cooperation of Indians. If Indians refused to cooperate, British rule would collapse within a year.

#### 1. The Khilafat Movement Integration:
- To bring Hindus and Muslims together, Gandhi took up the Khilafat issue, led by Muhammad Ali and Shaukat Ali, protesting against the harsh treatment meted out to the Ottoman Caliph.

#### 2. The Civil Disobedience & Salt March (1930):
- **Why Salt?** Salt was something consumed by both rich and poor, and was an essential food item. The tax on salt and government monopoly over its manufacture revealed the most oppressive face of British rule.
- **The March:** On 12 March 1930, Gandhi started his famous march from Sabarmati Ashram to Dandi with 78 trusted volunteers. It was a 240-mile journey. On 6 April 1930, he reached Dandi and violated the law by manufacturing salt.`,
          assignmentQuestion: 'Analyze why Mahatma Gandhi chose "Salt" as the ultimate symbol of protest to unite the nation in 1930.'
        }
      ]
    },
    {
      id: 'c10s2',
      title: 'Resources and Minerals',
      subject: 'Geography',
      episodes: [
        {
          id: 'e104',
          episodeNumber: 1,
          title: 'Classification of Resources',
          duration: '12 mins',
          videoUrl: 'https://www.youtube.com/embed/n4K_b6I-b0M',
          isFree: true,
          notesContent: `### Episode 01 Notes: Resources & Sustainable Development

**What is a Resource?**
Everything available in our environment which can be used to satisfy our needs, provided it is technologically accessible, economically feasible, and culturally acceptable.

#### 1. Classification of Resources:
- **On the basis of Origin:** Biotic (living, e.g., flora, fauna) and Abiotic (non-living, e.g., rocks, metals).
- **On the basis of Exhaustibility:** Renewable (solar, wind) and Non-Renewable (coal, petroleum).
- **On the basis of Ownership:** Individual, Community, National, and International resources.
- **On the basis of Status of Development:** Potential, Developed, Stock, and Reserves.

#### 2. Sustainable Development:
Development should take place without damaging the environment, and development in the present should not compromise the needs of future generations.
- **Rio de Janeiro Earth Summit 1992:** First international earth summit. Discussed global climate change and adopted **Agenda 21** for achieving global sustainable development.`,
          assignmentQuestion: 'Differentiate between Stock and Reserve resources with suitable examples.'
        },
        {
          id: 'e105',
          episodeNumber: 2,
          title: 'Metallic & Non-Metallic Minerals',
          duration: '16 mins',
          videoUrl: 'https://www.youtube.com/embed/oG09K8_bE9k',
          isFree: false,
          notesContent: `### Episode 02 Notes: Metallic & Non-Metallic Minerals

**What is a Mineral?**
A homogenous, naturally occurring substance with a definable internal structure.

#### 1. Ferrous Minerals:
- Accounts for about three-fourths of the total value of the production of metallic minerals.
- **Iron Ore:** Magnetite is the finest iron ore with up to 70% iron content, possessing excellent magnetic qualities. Hematite has 50-60% iron.
- Major iron ore belts in India: Odisha-Jharkhand, Durg-Bastar-Chandrapur, Bellary-Chitradurga, Maharashtra-Goa.

#### 2. Non-Ferrous Minerals:
- India is critically deficient in reserves and production of Copper and Bauxite.
- **Bauxite:** Formed by decomposition of a wide variety of rocks rich in aluminium silicates. Major producer: Odisha (Panchpatmali).`,
          assignmentQuestion: 'Locate the major iron ore belts of India and explain why Odisha-Jharkhand belt is highly industrial.'
        }
      ]
    },
    {
      id: 'c10s3',
      title: 'Power Sharing & Federalism',
      subject: 'Civics',
      episodes: [
        {
          id: 'e106',
          episodeNumber: 1,
          title: 'The Story of Belgium & Sri Lanka',
          duration: '15 mins',
          videoUrl: 'https://www.youtube.com/embed/g2_Bv83vEaI',
          isFree: true,
          notesContent: `### Episode 01 Notes: Power Sharing Case Studies

**Power Sharing** is desirable because it helps reduce the possibility of conflict between social groups.

#### 1. Belgium Accommodation:
- **Ethnic Composition:** 59% Dutch speakers (Flemish region), 40% French speakers (Wallonia region), 1% German.
- **The Accommodation Model:** 
  1. Equal representation of Dutch and French-speaking ministers in the Central Government.
  2. Many powers of central government given to State Governments.
  3. Brussels (capital) has a separate government with equal representation.
  4. **Community Government:** Elected by people belonging to one language community to handle cultural, educational, and language issues.

#### 2. Sri Lanka Majoritarianism:
- **Ethnic Composition:** 74% Sinhala speakers (mostly Buddhist), 18% Tamil speakers (mostly Hindu/Muslim).
- **Majoritarian Measures (1956 Act):**
  1. Sinhala declared the only official language.
  2. State protection to Buddhism.
  3. Sinhalas preferred in university and government jobs.
- **Result:** Civil war due to alienation of the Tamil minority.`,
          assignmentQuestion: 'Compare the approaches of Belgium and Sri Lanka to solving their internal ethnic diversity problems.'
        }
      ]
    }
  ],
  '11': [
    {
      id: 'c11s1',
      title: 'Writing and City Life',
      subject: 'History',
      episodes: [
        {
          id: 'e111',
          episodeNumber: 1,
          title: 'The Mesopotamia Civilization',
          duration: '18 mins',
          videoUrl: 'https://www.youtube.com/embed/fdslC_67kY8',
          isFree: true,
          notesContent: `### Episode 01 Notes: Mesopotamia - Writing & City Life

**Introduction to Mesopotamia**
Mesopotamia (derived from Greek words *Mesos* meaning middle and *Potamos* meaning river) lies between the Tigris and Euphrates rivers, now part of modern Iraq.

#### 1. Urbanization Factors:
- Highly fertile land in the Southern desert region due to silt brought by rivers.
- Development of copper tools, canals, and river transports.
- Division of labor and organized administration inside cities like Uruk and Ur.

#### 2. Cuneiform Script:
- Writing began around 3200 BCE, consisting of pictographic signs.
- Written on wet clay tablets using a reed cut obliquely to make wedge-shaped marks (Cuneiform).
- Used for keeping transactions, recording land ownership, and legal codes.`,
          assignmentQuestion: 'How did writing help organize trade and temple administration in ancient Sumerian cities?'
        }
      ]
    }
  ],
  '12': [
    {
      id: 'c12s1',
      title: 'Bricks, Beads and Bones',
      subject: 'History',
      episodes: [
        {
          id: 'e121',
          episodeNumber: 1,
          title: 'The Harappan Seals & Town Planning',
          duration: '20 mins',
          videoUrl: 'https://www.youtube.com/embed/mK9k2t8xI6I',
          isFree: true,
          notesContent: `### Episode 01 Notes: Harappan Seals & Urban Planning

**The Harappan Civilisation** (also known as the Indus Valley Civilisation) is dated between c. 2600 and 1900 BCE.

#### 1. Unique Town Planning of Mohenjodaro:
- **The Citadel:** Smaller but higher, built on mud-brick platforms, walled. Contained special structures like the Great Bath and Warehouse.
- **The Lower Town:** Larger but lower, also walled. Residential buildings with central courtyards.
- **Advanced Drainage System:** Streets and drains laid in a grid pattern intersecting at right angles. Drains were covered and had manholes.

#### 2. The Harappan Seal:
- Made of steatite, usually featuring animal motifs and script.
- Used to facilitate long-distance communication and maintain identity of ownership.`,
          assignmentQuestion: 'Discuss the key urban planning features of Mohenjodaro that show an advanced level of civil engineering.'
        }
      ]
    }
  ]
};

export const timelineEvents: TimelineEvent[] = [
  {
    id: 't1',
    year: '1857',
    title: 'The First War of Independence',
    description: 'The Sepoy Mutiny breaks out in Meerut, marking the first major united armed rebellion against British East India Company rule.',
    category: 'History'
  },
  {
    id: 't2',
    year: '1885',
    title: 'Founding of the Indian National Congress',
    description: 'Allan Octavian Hume forms the Indian National Congress (INC) in Bombay, creating an organized political platform for elite Indian expression.',
    category: 'Civics'
  },
  {
    id: 't3',
    year: '1915',
    title: 'Gandhi Returns to India',
    description: 'Mahatma Gandhi returns from South Africa with his successfully tested weapon of Satyagraha, ready to mobilize Indian peasants and workers.',
    category: 'History'
  },
  {
    id: 't4',
    year: '1919',
    title: 'Rowlatt Act & Jallianwala Bagh',
    description: 'General Dyer fires on peaceful gatherers in Amritsar. Outrage triggers the mobilization of the pan-Indian Non-Cooperation Movement.',
    category: 'History'
  },
  {
    id: 't5',
    year: '1930',
    title: 'The Salt March & Civil Disobedience',
    description: 'Gandhi walks 240 miles to Dandi, violating the British salt tax and launching the countrywide Civil Disobedience Movement.',
    category: 'History'
  },
  {
    id: 't6',
    year: '1947',
    title: 'India Achieves Independence',
    description: 'The Indian Independence Act partition creates sovereign dominions of India and Pakistan, ending nearly two centuries of British Raj.',
    category: 'History'
  },
  {
    id: 't7',
    year: '1950',
    title: 'India Becomes a Republic',
    description: 'The Constitution of India comes into effect. Dr. Rajendra Prasad takes office as the first President, establishing a sovereign, democratic republic.',
    category: 'Civics'
  }
];

export const mapPins: MapPin[] = [
  {
    id: 'p1',
    state: 'Jharkhand',
    x: 68,
    y: 52,
    resourceType: 'Coal & Iron Ore',
    description: 'Raniganj & Jharia Coal Fields, Singhbhum Iron Mines',
    details: 'Jharkhand houses 32% of India\'s coal reserves and high-grade hematite deposits. It supports giant steel hubs like Jamshedpur (TISCO) and Bokaro.'
  },
  {
    id: 'p2',
    state: 'Odisha',
    x: 65,
    y: 60,
    resourceType: 'Bauxite & Iron Ore',
    description: 'Panchpatmali Bauxite Mines, Keonjhar Iron Ore Belt',
    details: 'Odisha is the leading producer of Iron Ore and Bauxite in India. Over 50% of copper/aluminum feedstock originate here, especially near Koraput.'
  },
  {
    id: 'p3',
    state: 'Rajasthan',
    x: 32,
    y: 44,
    resourceType: 'Copper & Zinc',
    description: 'Khetri Copper Complex, Zawar Lead-Zinc Mines',
    details: 'Rajasthan is highly rich in non-ferrous minerals. The ancient Khetri mines have supported copper mining since the Indus Valley Civilisation.'
  },
  {
    id: 'p4',
    state: 'Karnataka',
    x: 40,
    y: 78,
    resourceType: 'Iron Ore (Kudremukh)',
    description: 'Kudremukh Slurry Pipeline, Bellary-Hospet Belt',
    details: 'Karnataka holds massive magnetite and hematite deposits. The Kudremukh mines are famous for export, transported as slurry via pipeline to Mangalore.'
  },
  {
    id: 'p5',
    state: 'Assam',
    x: 88,
    y: 42,
    resourceType: 'Petroleum & Oil',
    description: 'Digboi Oil Field (Oldest in India), Naharkatiya',
    details: 'Assam is India\'s oldest oil-producing province. Digboi went online in 1889. Refineries are scattered at Numaligarh, Guwahati, and Bongaigaon.'
  },
  {
    id: 'p6',
    state: 'Maharashtra',
    x: 38,
    y: 62,
    resourceType: 'Offshore Petroleum (Mumbai High)',
    description: 'Mumbai High Offshore Station, Sagar Samrat',
    details: 'Mumbai High produces over 60% of India\'s domestic crude oil. Located 176 km off the coast of Mumbai, it uses the Sagar Samrat drill platform.'
  }
];

export const practiceQuizzes: { [episodeId: string]: QuizQuestion[] } = {
  'e101': [
    {
      id: 'q1',
      question: 'In which country did Mahatma Gandhi first successfully test the weapon of Satyagraha?',
      options: ['India', 'South Africa', 'England', 'United States'],
      correctAnswer: 1,
      explanation: 'Mahatma Gandhi pioneered and successfully tested Satyagraha in South Africa to fight the racial discrimination faced by Indian immigrants.'
    },
    {
      id: 'q2',
      question: 'Which satyagraha was organized by Gandhi in 1918 to demand higher wages for cotton mill workers?',
      options: ['Kheda Satyagraha', 'Champaran Satyagraha', 'Ahmedabad Mill Strike', 'Dandi Salt March'],
      correctAnswer: 2,
      explanation: 'In 1918, Gandhi led the Ahmedabad cotton mill workers strike to demand a 35% wage hike, establishing non-violent strike arbitration.'
    },
    {
      id: 'q3',
      question: 'What does the term "Ahimsa" literally represent in Gandhian philosophy?',
      options: ['The force of truth', 'Total non-violence in thought, word, and deed', 'A quiet religious boycott', 'Violent self-defense'],
      correctAnswer: 1,
      explanation: 'Ahimsa is the bedrock of Satyagraha, indicating complete non-violence and absolute refusal to cause physical or mental pain to any living being.'
    }
  ],
  'e102': [
    {
      id: 'q4',
      question: 'What made the Rowlatt Act of 1919 deeply oppressive to Indian nationalists?',
      options: [
        'It banned the manufacture of salt',
        'It permitted detaining political prisoners for 2 years without trial',
        'It doubled the land revenue tax on Punjab farmers',
        'It forced students to enlist in the British Army'
      ],
      correctAnswer: 1,
      explanation: 'The Rowlatt Act gave the British Raj massive authority to suspend civil liberties, allowing arrest and holding of political activists without warrants or trials.'
    },
    {
      id: 'q5',
      question: 'Under whose commands did the British army open fire on innocent civilians at Jallianwala Bagh on 13th April 1919?',
      options: ['Lord Curzon', 'Lord Mountbatten', 'General Dyer', 'Sir John Simon'],
      correctAnswer: 2,
      explanation: 'Brigadier-General Reginald Dyer ordered troops to block the exits of Jallianwala Bagh and open fire on the Baisakhi gathering, causing hundreds of deaths.'
    }
  ],
  'e104': [
    {
      id: 'q6',
      question: 'What was the primary resolution and code of action adopted during the 1992 Rio de Janeiro Earth Summit?',
      options: ['The Treaty of Versailles', 'Agenda 21', 'The Kyoto Protocol', 'The Montreal Agreement'],
      correctAnswer: 1,
      explanation: 'Agenda 21 is a non-binding action plan of the United Nations with regard to sustainable development, signed at the Earth Summit in 1992.'
    },
    {
      id: 'q7',
      question: 'Which of the following resources falls under the category of non-renewable exhaustible resources?',
      options: ['Solar Energy', 'Wind Energy', 'Coal & Fossil Fuels', 'Tidal Energy'],
      correctAnswer: 2,
      explanation: 'Fossil fuels like Coal require millions of years to form and are exhausted upon consumption, unable to replenish on human timescales.'
    }
  ]
};

export const defaultQuestions: QuizQuestion[] = [
  {
    id: 'qdef1',
    question: 'Who wrote the famous book "Hind Swaraj" in 1909?',
    options: ['Subhas Chandra Bose', 'Jawaharlal Nehru', 'Mahatma Gandhi', 'Bal Gangadhar Tilak'],
    correctAnswer: 2,
    explanation: 'Mahatma Gandhi wrote Hind Swaraj in 1909, explaining that British rule survived in India only because of the voluntary cooperation of Indians.'
  },
  {
    id: 'qdef2',
    question: 'In Belgium, what kind of government is specifically elected to handle language, culture, and educational issues?',
    options: ['Federal Government', 'State Government', 'Community Government', 'Coalition Government'],
    correctAnswer: 2,
    explanation: 'The Community Government is unique to Belgium, elected by members of each linguistic group to prevent cultural majoritarianism.'
  },
  {
    id: 'qdef3',
    question: 'Which state is the largest producer of Bauxite (aluminum ore) in India?',
    options: ['Jharkhand', 'Odisha', 'Gujarat', 'Chhattisgarh'],
    correctAnswer: 1,
    explanation: 'Odisha accounts for over 50% of India\'s total bauxite production, with massive deposits concentrated in the Panchpatmali hills of Koraput.'
  }
];

export const vaultItemsData: VaultItem[] = [
  { id: 'v1', title: 'Class 10 SST Ultimate Board Exam Guide', subject: 'All Subjects', type: 'PDF Guide', size: '14.2 MB', locked: true },
  { id: 'v2', title: '100% Map Syllabus Cheat-Sheet (History + Geography)', subject: 'Geography', type: 'Map Cheat-Sheet', size: '8.7 MB', locked: true },
  { id: 'v3', title: 'Class 12 History Chapter-Wise High-Yield Notes', subject: 'History', type: 'PDF Guide', size: '18.1 MB', locked: true },
  { id: 'v4', title: 'SST Weightage & Blueprint 2026', subject: 'Civics & Economics', type: 'Board Blueprint', size: '4.5 MB', locked: false },
  { id: 'v5', title: 'Class 11 History & Mesopotamia Study Binder', subject: 'History', type: 'PDF Guide', size: '11.3 MB', locked: true }
];

export const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, name: 'Ananya Sharma', score: 1240, badge: 'History Sage' },
  { rank: 2, name: 'Rohan Gupta', score: 1180, badge: 'Map Master' },
  { rank: 3, name: 'Tanishq Roy', score: 1110, badge: 'Civics Ninja' },
  { rank: 4, name: 'Suhail Khan', score: 1040, badge: 'Edusoder Elite' },
  { rank: 5, name: 'Priya Iyer', score: 980, badge: 'Satyagrahi' }
];
