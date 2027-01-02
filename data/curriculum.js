const curriculum = {
  classes: [
    {
      id: 'class10',
      name: 'Class 10 CBSE (Mega Practice)',
      emoji: '🎓',
      available: true,
      subjects: [
        {
          id: 'science',
          name: 'Science',
          emoji: '🧪',
          available: true,
          units: [
            {
              id: 'class10-science-ch1',
              name: 'Ch 1: Chemical Reactions and Equations',
              dataFile: 'data/class10/science-ch1.js',
              dataRef: 'class10ScienceCh1',
              available: true
            },
            {
              id: "class10-science-ch2",
              name: "Ch 2: Acids, Bases and Salts",
              dataFile: "data/class10/science-ch2.js",
              dataRef: "class10ScienceCh2",
              available: true
            },
            {
              id: "class10-science-ch3",
              name: "Ch 3: Metals and Non-metals",
              dataFile: "data/class10/science-ch3.js",
              dataRef: "class10ScienceCh3",
              available: true
            },
            {
              id: "class10-science-ch4",
              name: "Ch 4: Carbon and its Compounds",
              dataFile: "data/class10/science-ch4.js",
              dataRef: "class10ScienceCh4",
              available: true
            },
            { id: "class10-science-ch5", name: "Ch 5: Life Processes", dataFile: "data/class10/science-ch5.js", dataRef: "class10ScienceCh5", available: true },
            { id: "class10-science-ch6", name: "Ch 6: Control and Coordination", dataFile: "data/class10/science-ch6.js", dataRef: "class10ScienceCh6", available: true },
      { id: "class10-science-ch7", name: "Ch 7: How do Organisms Reproduce?", dataFile: "data/class10/science-ch7.js", dataRef: "class10ScienceCh7", available: true },
      { id: "class10-science-ch8", name: "Ch 8: Heredity", dataFile: "data/class10/science-ch8.js", dataRef: "class10ScienceCh8", available: true },
      { id: "class10-science-ch9", name: "Ch 9: Light - Reflection and Refraction", dataFile: "data/class10/science-ch9.js", dataRef: "class10ScienceCh9", available: true },
      { id: "class10-science-ch10", name: "Ch 10: The Human Eye and the Colourful World", dataFile: "data/class10/science-ch10.js", dataRef: "class10ScienceCh10", available: true },
      { id: "class10-science-ch11", name: "Ch 11: Electricity", dataFile: "data/class10/science-ch11.js", dataRef: "class10ScienceCh11", available: true },
      { id: "class10-science-ch12", name: "Ch 12: Magnetic Effects of Electric Current", dataFile: "data/class10/science-ch12.js", dataRef: "class10ScienceCh12", available: true },
      { id: "class10-science-ch13", name: "Ch 13: Our Environment", dataFile: "data/class10/science-ch13.js", dataRef: "class10ScienceCh13", available: true }
,
          ],
          tabs: ['learn','examples','visual',{id:'practice',label:'Practice',badge:'practice'},{id:'quiz',label:'Quiz',badge:'quiz'},'revision','mymistakes']
        }
,
      {
        id: 'maths10',
        name: 'Maths (Class 10)',
        emoji: '📐',
        available: true,
        units: [
          {
            id: 'class10-maths-ch1',
            name: 'Ch 1: Real Numbers',
            dataFile: 'data/class10/maths-ch1.js',
            dataRef: 'class10MathsCh1',
            available: true
      },
      {
        id: 'class10-maths-ch2',
        name: 'Ch 2: Polynomials',
        dataFile: 'data/class10/maths-ch2.js',
        dataRef: 'class10MathsCh2',
        available: true
      },
      {
        id: 'class10-maths-ch3',
        name: 'Ch 3: Pair of Linear Equations',
        dataFile: 'data/class10/maths-ch3.js',
        dataRef: 'class10MathsCh3',
        available: true
      },
      {
        id: 'class10-maths-ch4',
        name: 'Ch 4: Quadratic Equations',
        dataFile: 'data/class10/maths-ch4.js',
        dataRef: 'class10MathsCh4',
        available: true
      },
      {
        id: 'class10-maths-ch5',
        name: 'Ch 5: Arithmetic Progressions',
        dataFile: 'data/class10/maths-ch5.js',
        dataRef: 'class10MathsCh5',
        available: true
      },
      {
        id: 'class10-maths-ch6',
        name: 'Ch 6: Triangles',
        dataFile: 'data/class10/maths-ch6.js',
        dataRef: 'class10MathsCh6',
        available: true
      },
      {
        id: 'class10-maths-ch7',
        name: 'Ch 7: Coordinate Geometry',
        dataFile: 'data/class10/maths-ch7.js',
        dataRef: 'class10MathsCh7',
        available: true
      },
      {
        id: 'class10-maths-ch8',
        name: 'Ch 8: Introduction to Trigonometry',
        dataFile: 'data/class10/maths-ch8.js',
        dataRef: 'class10MathsCh8',
        available: true
      },
      {
        id: 'class10-maths-ch9',
        name: 'Ch 9: Applications of Trigonometry',
        dataFile: 'data/class10/maths-ch9.js',
        dataRef: 'class10MathsCh9',
        available: true
      },
      {
        id: 'class10-maths-ch10',
        name: 'Ch 10: Circles',
        dataFile: 'data/class10/maths-ch10.js',
        dataRef: 'class10MathsCh10',
        available: true
      },
      {
        id: 'class10-maths-ch11',
        name: 'Ch 11: Areas Related to Circles',
        dataFile: 'data/class10/maths-ch11.js',
        dataRef: 'class10MathsCh11',
        available: true
      },
      {
        id: 'class10-maths-ch12',
        name: 'Ch 12: Surface Areas and Volumes',
        dataFile: 'data/class10/maths-ch12.js',
        dataRef: 'class10MathsCh12',
        available: true
      },
      {
        id: 'class10-maths-ch13',
        name: 'Ch 13: Statistics',
        dataFile: 'data/class10/maths-ch13.js',
        dataRef: 'class10MathsCh13',
        available: true
      },
      {
        id: 'class10-maths-ch14',
        name: 'Ch 14: Probability',
        dataFile: 'data/class10/maths-ch14.js',
        dataRef: 'class10MathsCh14',
        available: true
      }
        ],
        tabs: [{id:'startfromzero',label:'Start From Zero'},{id:'understand',label:'Understand'},{id:'examples',label:'Examples'},{id:'practice',label:'Practice'},{id:'exam',label:'Exam-Style Qs'},{id:'revision',label:'Revision'},{id:'mymistakes',label:'My Mistakes'}]
      },
      {
        id: 'english10-ff',
        name: 'English — First Flight',
        emoji: '📘',
        available: true,
        units: [
          { id: 'class10-english-ch1', name: 'Ch 1: A Letter to God', dataFile: 'data/class10/english-ch1.js', dataRef: 'class10EnglishCh1', available: true },
          { id: 'class10-english-ch2', name: 'Ch 2: Nelson Mandela - Long Walk to Freedom', dataFile: 'data/class10/english-ch2.js', dataRef: 'class10EnglishCh2', available: true },
          { id: 'class10-english-ch3', name: 'Ch 3: Two Stories about Flying', dataFile: 'data/class10/english-ch3.js', dataRef: 'class10EnglishCh3', available: true },
          { id: 'class10-english-ch4', name: 'Ch 4: From the Diary of Anne Frank', dataFile: 'data/class10/english-ch4.js', dataRef: 'class10EnglishCh4', available: true },
          { id: 'class10-english-ch5', name: 'Ch 5: Glimpses of India', dataFile: 'data/class10/english-ch5.js', dataRef: 'class10EnglishCh5', available: true },
          { id: 'class10-english-ch6', name: 'Ch 6: Mijbil the Otter', dataFile: 'data/class10/english-ch6.js', dataRef: 'class10EnglishCh6', available: true },
          { id: 'class10-english-ch7', name: 'Ch 7: Madam Rides the Bus', dataFile: 'data/class10/english-ch7.js', dataRef: 'class10EnglishCh7', available: true },
          { id: 'class10-english-ch8', name: 'Ch 8: The Sermon at Benares', dataFile: 'data/class10/english-ch8.js', dataRef: 'class10EnglishCh8', available: true },
          { id: 'class10-english-ch9', name: 'Ch 9: The Proposal', dataFile: 'data/class10/english-ch9.js', dataRef: 'class10EnglishCh9', available: true }
        ],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Characters' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Word Meanings' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      },
      {
        id: 'english10-fw',
        name: 'English — Footprints Without Feet',
        emoji: '📚',
        available: true,
        units: [
          { id: 'class10-english-fw-ch1', name: 'Ch 1: A Triumph of Surgery', dataFile: 'data/class10/english-fw-ch1.js', dataRef: 'class10EnglishFwCh1', available: true },
          { id: 'class10-english-fw-ch2', name: "Ch 2: The Thief's Story", dataFile: 'data/class10/english-fw-ch2.js', dataRef: 'class10EnglishFwCh2', available: true },
          { id: 'class10-english-fw-ch3', name: "Ch 3: The Midnight Visitor", dataFile: 'data/class10/english-fw-ch3.js', dataRef: 'class10EnglishFwCh3', available: true },
          { id: 'class10-english-fw-ch4', name: "Ch 4: A Question of Trust", dataFile: 'data/class10/english-fw-ch4.js', dataRef: 'class10EnglishFwCh4', available: true },
          { id: 'class10-english-fw-ch5', name: "Ch 5: Footprints Without Feet", dataFile: 'data/class10/english-fw-ch5.js', dataRef: 'class10EnglishFwCh5', available: true },
          { id: 'class10-english-fw-ch6', name: "Ch 6: The Making of a Scientist", dataFile: 'data/class10/english-fw-ch6.js', dataRef: 'class10EnglishFwCh6', available: true },
          { id: 'class10-english-fw-ch7', name: "Ch 7: The Necklace", dataFile: 'data/class10/english-fw-ch7.js', dataRef: 'class10EnglishFwCh7', available: true },
          { id: 'class10-english-fw-ch8', name: "Ch 8: Bholi", dataFile: 'data/class10/english-fw-ch8.js', dataRef: 'class10EnglishFwCh8', available: true },
          { id: 'class10-english-fw-ch9', name: "Ch 9: The Book That Saved the Earth", dataFile: 'data/class10/english-fw-ch9.js', dataRef: 'class10EnglishFwCh9', available: true }
        ],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Characters' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Word Meanings' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      },
            {
        id: 'english10-grammar',
        name: 'English — Grammar & Writing',
        emoji: '✍️',
        available: true,
        units: [
          { id: 'class10-english-grammar', name: 'Grammar & Writing (Easy Guide)', dataFile: 'data/class10/english-grammar.js', dataRef: 'class10EnglishGrammar', available: true }
        ],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Key Rules' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Grammar Terms' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      },
      {
        id: 'english-fullmocks',
        name: 'English — Full Mocks',
        emoji: '📝',
        available: true,
        units: [],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Characters' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Word Meanings' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      },
      {
        id: 'hindi10-sparsh',

        name: 'Hindi — Sparsh (स्पर्श)',
        emoji: '📕',
        available: true,
        units: [
          { id: 'class10-hindi-sparsh-ch1', name: "Ch 1: साखी (कबीर)", dataFile: 'data/class10/hindi-sparsh-ch1.js', dataRef: 'class10HindiSparshCh1', available: true },
          { id: 'class10-hindi-sparsh-ch2', name: "Ch 2: पद (मीरा)", dataFile: 'data/class10/hindi-sparsh-ch2.js', dataRef: 'class10HindiSparshCh2', available: true },
          { id: 'class10-hindi-sparsh-ch3', name: "Ch 3: मनुष्यता", dataFile: 'data/class10/hindi-sparsh-ch3.js', dataRef: 'class10HindiSparshCh3', available: true },
          { id: 'class10-hindi-sparsh-ch4', name: "Ch 4: पर्वत प्रदेश में पावस", dataFile: 'data/class10/hindi-sparsh-ch4.js', dataRef: 'class10HindiSparshCh4', available: true },
          { id: 'class10-hindi-sparsh-ch5', name: "Ch 5: तोप", dataFile: 'data/class10/hindi-sparsh-ch5.js', dataRef: 'class10HindiSparshCh5', available: true },
          { id: 'class10-hindi-sparsh-ch6', name: "Ch 6: कर चले हम फ़िदा", dataFile: 'data/class10/hindi-sparsh-ch6.js', dataRef: 'class10HindiSparshCh6', available: true },
          { id: 'class10-hindi-sparsh-ch7', name: "Ch 7: आत्मत्राण", dataFile: 'data/class10/hindi-sparsh-ch7.js', dataRef: 'class10HindiSparshCh7', available: true },
          { id: 'class10-hindi-sparsh-ch8', name: "Ch 8: बड़े भाई साहब", dataFile: 'data/class10/hindi-sparsh-ch8.js', dataRef: 'class10HindiSparshCh8', available: true },
          { id: 'class10-hindi-sparsh-ch9', name: "Ch 9: डायरी का एक पन्ना", dataFile: 'data/class10/hindi-sparsh-ch9.js', dataRef: 'class10HindiSparshCh9', available: true },
          { id: 'class10-hindi-sparsh-ch10', name: "Ch 10: तताँरा-वामीरो कथा", dataFile: 'data/class10/hindi-sparsh-ch10.js', dataRef: 'class10HindiSparshCh10', available: true },
          { id: 'class10-hindi-sparsh-ch11', name: "Ch 11: तीसरी कसम के शिल्पकार शैलेंद्र", dataFile: 'data/class10/hindi-sparsh-ch11.js', dataRef: 'class10HindiSparshCh11', available: true },
          { id: 'class10-hindi-sparsh-ch12', name: "Ch 12: अब कहाँ दूसरे के दुख से दुखी होने वाले", dataFile: 'data/class10/hindi-sparsh-ch12.js', dataRef: 'class10HindiSparshCh12', available: true },
          { id: 'class10-hindi-sparsh-ch13', name: "Ch 13: पतझर में टूटी पत्तियाँ", dataFile: 'data/class10/hindi-sparsh-ch13.js', dataRef: 'class10HindiSparshCh13', available: true },
          { id: 'class10-hindi-sparsh-ch14', name: "Ch 14: कारतूस", dataFile: 'data/class10/hindi-sparsh-ch14.js', dataRef: 'class10HindiSparshCh14', available: true }
        ],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Characters' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Word Meanings' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      },
      {
        id: 'hindi10-sanchayan',
        name: 'Hindi — Sanchayan (संचयन)',
        emoji: '📙',
        available: true,
        units: [
          { id: 'class10-hindi-sanchayan-ch1', name: "Ch 1: हरिहर काका", dataFile: 'data/class10/hindi-sanchayan-ch1.js', dataRef: 'class10HindiSanchayanCh1', available: true },
          { id: 'class10-hindi-sanchayan-ch2', name: "Ch 2: सपनों के-से दिन", dataFile: 'data/class10/hindi-sanchayan-ch2.js', dataRef: 'class10HindiSanchayanCh2', available: true },
          { id: 'class10-hindi-sanchayan-ch3', name: "Ch 3: टोपी शुक्ला", dataFile: 'data/class10/hindi-sanchayan-ch3.js', dataRef: 'class10HindiSanchayanCh3', available: true }
        ],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Characters' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Word Meanings' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      },
                    {
        id: 'hindi-fullmocks',
        name: 'Hindi — Full Mocks',
        emoji: '📝',
        available: true,
        units: [],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Characters' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Word Meanings' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      },
      {
        id: 'sst-history',
          name: 'Social Science — History',
          emoji: '🌍',
          available: true,
          units: [
          { id: 'class10-sst-history-ch1', name: "Ch 1: The Rise of Nationalism in Europe", dataFile: 'data/class10/sst-history-ch1.js', dataRef: 'class10SstHistoryCh1', available: true },
          { id: 'class10-sst-history-ch2', name: "Ch 2: Nationalism in India", dataFile: 'data/class10/sst-history-ch2.js', dataRef: 'class10SstHistoryCh2', available: true },
          { id: 'class10-sst-history-ch3', name: "Ch 3: The Making of a Global World", dataFile: 'data/class10/sst-history-ch3.js', dataRef: 'class10SstHistoryCh3', available: true },
          { id: 'class10-sst-history-ch4', name: "Ch 4: The Age of Industrialisation", dataFile: 'data/class10/sst-history-ch4.js', dataRef: 'class10SstHistoryCh4', available: true },
          { id: 'class10-sst-history-ch5', name: "Ch 5: Print Culture and the Modern World", dataFile: 'data/class10/sst-history-ch5.js', dataRef: 'class10SstHistoryCh5', available: true }
        ],
          tabs: [
            { id: 'summary', label: '📖 Summary' },
            { id: 'characters', label: '👥 Characters' },
            { id: 'mcqs', label: '✅ MCQs' },
            { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
            { id: 'truefalse', label: '✔️ True/False' },
            { id: 'important', label: '⭐ Important Questions' },
            { id: 'wordmeanings', label: '📚 Word Meanings' },
            { id: 'quickrevision', label: '⚡ Quick Revision' },
            { id: 'mymistakes', label: '💥 My Mistakes' }
          ]
        },
              {
          id: 'sst-geography',
          name: 'Social Science — Geography',
          emoji: '🌍',
          available: true,
          units: [
          { id: 'class10-sst-geography-ch1', name: "Ch 1: Resources and Development", dataFile: 'data/class10/sst-geography-ch1.js', dataRef: 'class10SstGeographyCh1', available: true },
          { id: 'class10-sst-geography-ch2', name: "Ch 2: Forest and Wildlife Resources", dataFile: 'data/class10/sst-geography-ch2.js', dataRef: 'class10SstGeographyCh2', available: true },
          { id: 'class10-sst-geography-ch3', name: "Ch 3: Water Resources", dataFile: 'data/class10/sst-geography-ch3.js', dataRef: 'class10SstGeographyCh3', available: true },
          { id: 'class10-sst-geography-ch4', name: "Ch 4: Agriculture", dataFile: 'data/class10/sst-geography-ch4.js', dataRef: 'class10SstGeographyCh4', available: true },
          { id: 'class10-sst-geography-ch5', name: "Ch 5: Minerals and Energy Resources", dataFile: 'data/class10/sst-geography-ch5.js', dataRef: 'class10SstGeographyCh5', available: true },
          { id: 'class10-sst-geography-ch6', name: "Ch 6: Manufacturing Industries", dataFile: 'data/class10/sst-geography-ch6.js', dataRef: 'class10SstGeographyCh6', available: true },
          { id: 'class10-sst-geography-ch7', name: "Ch 7: Lifelines of National Economy", dataFile: 'data/class10/sst-geography-ch7.js', dataRef: 'class10SstGeographyCh7', available: true }
        ],
          tabs: [
            { id: 'summary', label: '📖 Summary' },
            { id: 'characters', label: '👥 Characters' },
            { id: 'mcqs', label: '✅ MCQs' },
            { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
            { id: 'truefalse', label: '✔️ True/False' },
            { id: 'important', label: '⭐ Important Questions' },
            { id: 'wordmeanings', label: '📚 Word Meanings' },
            { id: 'quickrevision', label: '⚡ Quick Revision' },
            { id: 'mymistakes', label: '💥 My Mistakes' }
          ]
        },
              {
          id: 'sst-political',
          name: 'Social Science — Political Science',
          emoji: '🌍',
          available: true,
          units: [
          { id: 'class10-sst-political-ch1', name: "Ch 1: Power Sharing", dataFile: 'data/class10/sst-political-ch1.js', dataRef: 'class10SstPoliticalCh1', available: true },
          { id: 'class10-sst-political-ch2', name: "Ch 2: Federalism", dataFile: 'data/class10/sst-political-ch2.js', dataRef: 'class10SstPoliticalCh2', available: true },
          { id: 'class10-sst-political-ch3', name: "Ch 3: Gender, Religion and Caste", dataFile: 'data/class10/sst-political-ch3.js', dataRef: 'class10SstPoliticalCh3', available: true },
          { id: 'class10-sst-political-ch4', name: "Ch 4: Political Parties", dataFile: 'data/class10/sst-political-ch4.js', dataRef: 'class10SstPoliticalCh4', available: true },
          { id: 'class10-sst-political-ch5', name: "Ch 5: Outcomes of Democracy", dataFile: 'data/class10/sst-political-ch5.js', dataRef: 'class10SstPoliticalCh5', available: true }
        ],
          tabs: [
            { id: 'summary', label: '📖 Summary' },
            { id: 'characters', label: '👥 Characters' },
            { id: 'mcqs', label: '✅ MCQs' },
            { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
            { id: 'truefalse', label: '✔️ True/False' },
            { id: 'important', label: '⭐ Important Questions' },
            { id: 'wordmeanings', label: '📚 Word Meanings' },
            { id: 'quickrevision', label: '⚡ Quick Revision' },
            { id: 'mymistakes', label: '💥 My Mistakes' }
          ]
        },
              {
          id: 'sst-economics',
          name: 'Social Science — Economics',
          emoji: '🌍',
          available: true,
          units: [
          { id: 'class10-sst-economics-ch1', name: "Ch 1: Development", dataFile: 'data/class10/sst-economics-ch1.js', dataRef: 'class10SstEconomicsCh1', available: true },
          { id: 'class10-sst-economics-ch2', name: "Ch 2: Sectors of the Indian Economy", dataFile: 'data/class10/sst-economics-ch2.js', dataRef: 'class10SstEconomicsCh2', available: true },
          { id: 'class10-sst-economics-ch3', name: "Ch 3: Money and Credit", dataFile: 'data/class10/sst-economics-ch3.js', dataRef: 'class10SstEconomicsCh3', available: true },
          { id: 'class10-sst-economics-ch4', name: "Ch 4: Globalisation and the Indian Economy", dataFile: 'data/class10/sst-economics-ch4.js', dataRef: 'class10SstEconomicsCh4', available: true },
          { id: 'class10-sst-economics-ch5', name: "Ch 5: Consumer Rights", dataFile: 'data/class10/sst-economics-ch5.js', dataRef: 'class10SstEconomicsCh5', available: true }
        ],
          tabs: [
            { id: 'summary', label: '📖 Summary' },
            { id: 'characters', label: '👥 Characters' },
            { id: 'mcqs', label: '✅ MCQs' },
            { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
            { id: 'truefalse', label: '✔️ True/False' },
            { id: 'important', label: '⭐ Important Questions' },
            { id: 'wordmeanings', label: '📚 Word Meanings' },
            { id: 'quickrevision', label: '⚡ Quick Revision' },
            { id: 'mymistakes', label: '💥 My Mistakes' }
          ]
        },
      {
        id: 'sst-fullmocks',
        name: 'Social Science — Full Mocks',
        emoji: '📝',
        available: true,
        units: [],
        tabs: [
          { id: 'summary', label: '📖 Summary' },
          { id: 'characters', label: '👥 Characters' },
          { id: 'mcqs', label: '✅ MCQs' },
          { id: 'fillblanks', label: '✏️ Fill in the Blanks' },
          { id: 'truefalse', label: '✔️ True/False' },
          { id: 'important', label: '⭐ Important Questions' },
          { id: 'wordmeanings', label: '📚 Word Meanings' },
          { id: 'quickrevision', label: '⚡ Quick Revision' },
          { id: 'mymistakes', label: '💥 My Mistakes' }
        ]
      }
      ]
    },
    {
      id: 'class-1',
      name: 'Class 1',
      emoji: '🎒',
      available: true,
      subjects: [
        {
          id: 'english',
          name: 'English',
          emoji: '📘',
          available: true,
          units: [
            { id: 'ch1', name: 'Ch 1: Two Little Hands', available: true, dataFile: 'data/class1-english-ch1.js', dataRef: 'class1EnglishCh1' },
            { id: 'ch2', name: 'Ch 2: Greetings', available: true, dataFile: 'data/class1-english-ch2.js', dataRef: 'class1EnglishCh2' },
            { id: 'ch3', name: 'Ch 3: Picture Time', available: true, dataFile: 'data/class1-english-ch3.js', dataRef: 'class1EnglishCh3' },
            { id: 'ch4', name: 'Ch 4: The Cap-seller and the Monkeys', available: true, dataFile: 'data/class1-english-ch4.js', dataRef: 'class1EnglishCh4' },
            { id: 'ch5', name: 'Ch 5: A Farm', available: true, dataFile: 'data/class1-english-ch5.js', dataRef: 'class1EnglishCh5' },
            { id: 'ch6', name: 'Ch 6: Fun with Pictures', available: true, dataFile: 'data/class1-english-ch6.js', dataRef: 'class1EnglishCh6' },
            { id: 'ch7', name: 'Ch 7: The Food We Eat', available: true, dataFile: 'data/class1-english-ch7.js', dataRef: 'class1EnglishCh7' },
            { id: 'ch8', name: 'Ch 8: The Four Seasons', available: true, dataFile: 'data/class1-english-ch8.js', dataRef: 'class1EnglishCh8' },
            { id: 'ch9', name: 'Ch 9: Anandi\'s Rainbow', available: true, dataFile: 'data/class1-english-ch9.js', dataRef: 'class1EnglishCh9' }
          ],
          tabs: [
            { id: 'summary', label: '📖 Summary' },
            { id: 'characters', label: '🎭 Characters' },
            { id: 'mcqs', label: '✅ MCQs', badge: 'mcqs' },
            { id: 'fillblanks', label: '✍️ Fill in the Blanks', badge: 'fillblanks' },
            { id: 'truefalse', label: '✔️ True/False', badge: 'truefalse' },
            { id: 'important', label: '❓ Important Questions' },
            { id: 'wordmeanings', label: '📚 Word Meanings' },
            { id: 'quickrevision', label: '⚡ Quick Revision' },
            { id: 'mymistakes', label: '🎯 My Mistakes' }
          ]
        },
        { id: 'maths', name: 'Maths', emoji: '📐', available: true,
          units: [
            { id: 'math-ch1', name: 'Ch 1: Finding the Furry Cat', dataFile: 'data/math-1-ch1.js', dataRef: 'mathClass1Ch1', available: true },
            { id: 'math-ch2', name: 'Ch 2: What is Long? What is Round?', dataFile: 'data/math-1-ch2.js', dataRef: 'mathClass1Ch2', available: true },
            { id: 'math-ch3', name: 'Ch 3: Mango Treat', dataFile: 'data/math-1-ch3.js', dataRef: 'mathClass1Ch3', available: true },
            { id: 'math-ch4', name: 'Ch 4: Making 10', dataFile: 'data/math-1-ch4.js', dataRef: 'mathClass1Ch4', available: true },
            { id: 'math-ch5', name: 'Ch 5: How Many?', dataFile: 'data/math-1-ch5.js', dataRef: 'mathClass1Ch5', available: true },
            { id: 'math-ch6', name: 'Ch 6: Vegetable Farm', dataFile: 'data/math-1-ch6.js', dataRef: 'mathClass1Ch6', available: true },
            { id: 'math-ch7', name: 'Ch 7: Lina\'s Family', dataFile: 'data/math-1-ch7.js', dataRef: 'mathClass1Ch7', available: true },
            { id: 'math-ch8', name: 'Ch 8: Fun with Numbers', dataFile: 'data/math-1-ch8.js', dataRef: 'mathClass1Ch8', available: true },
            { id: 'math-ch9', name: 'Ch 9: Utsav (Patterns)', dataFile: 'data/math-1-ch9.js', dataRef: 'mathClass1Ch9', available: true },
            { id: 'math-1-ch10', name: 'Ch 10: How do I Spend my Day? (Time)', dataFile: 'data/math-1-ch10.js', dataRef: 'mathClass1Ch10', available: true },
            { id: 'math-1-ch11', name: 'Ch 11: How Many Times? (Multiplication)', dataFile: 'data/math-1-ch11.js', dataRef: 'mathClass1Ch11', available: true },
            { id: 'math-1-ch12', name: 'Ch 12: How Much Can We Spend? (Money)', dataFile: 'data/math-1-ch12.js', dataRef: 'mathClass1Ch12', available: true },
            { id: 'math-1-ch13', name: 'Ch 13: So Many Toys (Data Handling)', dataFile: 'data/math-1-ch13.js', dataRef: 'mathClass1Ch13', available: true }
          ],
          tabs: ['learn','examples','visual',{id:'practice',label:'Practice',badge:'practice'},{id:'quiz',label:'Quiz',badge:'quiz'},'revision','mymistakes'] },
        { id: 'hindi', name: 'Hindi', emoji: '🇮🇳', available: true,
          units: [
            { id: 'hindi-1-ch1', name: 'Ch 1: मीना का परिवार', dataFile: 'data/hindi-1-ch1.js', dataRef: 'hindiClass1Ch1', available: true },
            { id: 'hindi-1-ch2', name: 'Ch 2: दादा-दादी', dataFile: 'data/hindi-1-ch2.js', dataRef: 'hindiClass1Ch2', available: true },
            { id: 'hindi-1-ch3', name: 'Ch 3: रीना का दिन', dataFile: 'data/hindi-1-ch3.js', dataRef: 'hindiClass1Ch3', available: true },
            { id: 'hindi-1-ch4', name: 'Ch 4: रानी भी', dataFile: 'data/hindi-1-ch4.js', dataRef: 'hindiClass1Ch4', available: true },
            { id: 'hindi-1-ch5', name: 'Ch 5: मिठाई', dataFile: 'data/hindi-1-ch5.js', dataRef: 'hindiClass1Ch5', available: true },
{ id: 'hindi-1-ch6', name: 'Ch 6: तीन साथी', dataFile: 'data/hindi-1-ch6.js', dataRef: 'hindiClass1Ch6', available: true },
{ id: 'hindi-1-ch7', name: 'Ch 7: वाह, मेरे घोड़े!', dataFile: 'data/hindi-1-ch7.js', dataRef: 'hindiClass1Ch7', available: true },
{ id: 'hindi-1-ch8', name: 'Ch 8: खतरे में साँप', dataFile: 'data/hindi-1-ch8.js', dataRef: 'hindiClass1Ch8', available: true },
{ id: 'hindi-1-ch9', name: 'Ch 9: आलू की सड़क', dataFile: 'data/hindi-1-ch9.js', dataRef: 'hindiClass1Ch9', available: true },
            { id: 'hindi-1-ch10', name: 'Ch 10: झूलम-झूली', dataFile: 'data/hindi-1-ch10.js', dataRef: 'hindiClass1Ch10', available: true },
            { id: 'hindi-1-ch11', name: 'Ch 11: भुट्टे', dataFile: 'data/hindi-1-ch11.js', dataRef: 'hindiClass1Ch11', available: true },
            { id: 'hindi-1-ch12', name: 'Ch 12: फूली रोटी', dataFile: 'data/hindi-1-ch12.js', dataRef: 'hindiClass1Ch12', available: true },
            { id: 'hindi-1-ch13', name: 'Ch 13: मेला', dataFile: 'data/hindi-1-ch13.js', dataRef: 'hindiClass1Ch13', available: true },
            { id: 'hindi-1-ch14', name: 'Ch 14: बरखा और मेघा', dataFile: 'data/hindi-1-ch14.js', dataRef: 'hindiClass1Ch14', available: true },
            { id: 'hindi-1-ch15', name: 'Ch 15: होली', dataFile: 'data/hindi-1-ch15.js', dataRef: 'hindiClass1Ch15', available: true },
            { id: 'hindi-1-ch16', name: 'Ch 16: जन्मदिवस पर पेड़ लगाओ', dataFile: 'data/hindi-1-ch16.js', dataRef: 'hindiClass1Ch16', available: true },
            { id: 'hindi-1-ch17', name: 'Ch 17: हवा', dataFile: 'data/hindi-1-ch17.js', dataRef: 'hindiClass1Ch17', available: true },
            { id: 'hindi-1-ch18', name: 'Ch 18: कितनी प्यारी है दुनिया', dataFile: 'data/hindi-1-ch18.js', dataRef: 'hindiClass1Ch18', available: true },
            { id: 'hindi-1-ch19', name: 'Ch 19: चाँद का बच्चा', dataFile: 'data/hindi-1-ch19.js', dataRef: 'hindiClass1Ch19', available: true }
          ],
          tabs: ['learn','examples','visual','quiz','revision','mymistakes'] }
      ]
    },
    {
      id: 'class-11',
      name: 'Class 11',
      emoji: '🎓',
      available: true,
      subjects: [
        {
          id: 'physics11',
          name: 'Physics',
          emoji: '⚛️',
          available: true,
          units: [
            { id: 'class11-physics-ch1', name: 'Ch 1: Units and Measurements', dataFile: 'data/class11/physics-ch1.js', dataRef: 'class11PhysicsCh1', available: true },
            { id: 'class11-physics-ch2', name: 'Ch 2: Motion in a Straight Line', dataFile: 'data/class11/physics-ch2.js', dataRef: 'class11PhysicsCh2', available: true },
            { id: 'class11-physics-ch3', name: 'Ch 3: Motion in a Plane', dataFile: 'data/class11/physics-ch3.js', dataRef: 'class11PhysicsCh3', available: true },
            { id: 'class11-physics-ch4', name: 'Ch 4: Laws of Motion', dataFile: 'data/class11/physics-ch4.js', dataRef: 'class11PhysicsCh4', available: true },
            { id: 'class11-physics-ch5', name: 'Ch 5: Work, Energy and Power', dataFile: 'data/class11/physics-ch5.js', dataRef: 'class11PhysicsCh5', available: true },
            { id: 'class11-physics-ch6', name: 'Ch 6: System of Particles and Rotational Motion', dataFile: 'data/class11/physics-ch6.js', dataRef: 'class11PhysicsCh6', available: true },
            { id: 'class11-physics-ch7', name: 'Ch 7: Gravitation', dataFile: 'data/class11/physics-ch7.js', dataRef: 'class11PhysicsCh7', available: true },
            { id: 'class11-physics-ch8', name: 'Ch 8: Mechanical Properties of Solids', dataFile: 'data/class11/physics-ch8.js', dataRef: 'class11PhysicsCh8', available: true },
            { id: 'class11-physics-ch9', name: 'Ch 9: Mechanical Properties of Fluids', dataFile: 'data/class11/physics-ch9.js', dataRef: 'class11PhysicsCh9', available: true },
            { id: 'class11-physics-ch10', name: 'Ch 10: Thermal Properties of Matter', dataFile: 'data/class11/physics-ch10.js', dataRef: 'class11PhysicsCh10', available: true },
            { id: 'class11-physics-ch11', name: 'Ch 11: Thermodynamics', dataFile: 'data/class11/physics-ch11.js', dataRef: 'class11PhysicsCh11', available: true },
            { id: 'class11-physics-ch12', name: 'Ch 12: Kinetic Theory', dataFile: 'data/class11/physics-ch12.js', dataRef: 'class11PhysicsCh12', available: true },
            { id: 'class11-physics-ch13', name: 'Ch 13: Oscillations', dataFile: 'data/class11/physics-ch13.js', dataRef: 'class11PhysicsCh13', available: true },
            { id: 'class11-physics-ch14', name: 'Ch 14: Waves', dataFile: 'data/class11/physics-ch14.js', dataRef: 'class11PhysicsCh14', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
        {
          id: 'chemistry11',
          name: 'Chemistry',
          emoji: '🧪',
          available: true,
          units: [
            { id: 'class11-chemistry-ch1', name: 'Ch 1: Some Basic Concepts of Chemistry', dataFile: 'data/class11/chemistry-ch1.js', dataRef: 'class11ChemistryCh1', available: true },
            { id: 'class11-chemistry-ch2', name: 'Ch 2: Structure of Atom', dataFile: 'data/class11/chemistry-ch2.js', dataRef: 'class11ChemistryCh2', available: true },
            { id: 'class11-chemistry-ch3', name: 'Ch 3: Classification of Elements and Periodicity in Properties', dataFile: 'data/class11/chemistry-ch3.js', dataRef: 'class11ChemistryCh3', available: true },
            { id: 'class11-chemistry-ch4', name: 'Ch 4: Chemical Bonding and Molecular Structure', dataFile: 'data/class11/chemistry-ch4.js', dataRef: 'class11ChemistryCh4', available: true },
            { id: 'class11-chemistry-ch5', name: 'Ch 5: Thermodynamics', dataFile: 'data/class11/chemistry-ch5.js', dataRef: 'class11ChemistryCh5', available: true },
            { id: 'class11-chemistry-ch6', name: 'Ch 6: Equilibrium', dataFile: 'data/class11/chemistry-ch6.js', dataRef: 'class11ChemistryCh6', available: true },
            { id: 'class11-chemistry-ch7', name: 'Ch 7: Redox Reactions', dataFile: 'data/class11/chemistry-ch7.js', dataRef: 'class11ChemistryCh7', available: true },
            { id: 'class11-chemistry-ch8', name: 'Ch 8: Organic Chemistry — Some Basic Principles and Techniques', dataFile: 'data/class11/chemistry-ch8.js', dataRef: 'class11ChemistryCh8', available: true },
            { id: 'class11-chemistry-ch9', name: 'Ch 9: Hydrocarbons', dataFile: 'data/class11/chemistry-ch9.js', dataRef: 'class11ChemistryCh9', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
        {
          id: 'maths11',
          name: 'Maths',
          emoji: '📐',
          available: true,
          units: [
            { id: 'class11-maths-ch1', name: 'Ch 1: Sets', dataFile: 'data/class11/maths-ch1.js', dataRef: 'class11MathsCh1', available: true },
            { id: 'class11-maths-ch2', name: 'Ch 2: Relations and Functions', dataFile: 'data/class11/maths-ch2.js', dataRef: 'class11MathsCh2', available: true },
            { id: 'class11-maths-ch3', name: 'Ch 3: Trigonometric Functions', dataFile: 'data/class11/maths-ch3.js', dataRef: 'class11MathsCh3', available: true },
            { id: 'class11-maths-ch4', name: 'Ch 4: Principle of Mathematical Induction', dataFile: 'data/class11/maths-ch4.js', dataRef: 'class11MathsCh4', available: true },
            { id: 'class11-maths-ch5', name: 'Ch 5: Complex Numbers and Quadratic Equations', dataFile: 'data/class11/maths-ch5.js', dataRef: 'class11MathsCh5', available: true },
            { id: 'class11-maths-ch6', name: 'Ch 6: Linear Inequalities', dataFile: 'data/class11/maths-ch6.js', dataRef: 'class11MathsCh6', available: true },
            { id: 'class11-maths-ch7', name: 'Ch 7: Permutations and Combinations', dataFile: 'data/class11/maths-ch7.js', dataRef: 'class11MathsCh7', available: true },
            { id: 'class11-maths-ch8', name: 'Ch 8: Binomial Theorem', dataFile: 'data/class11/maths-ch8.js', dataRef: 'class11MathsCh8', available: true },
            { id: 'class11-maths-ch9', name: 'Ch 9: Sequences and Series', dataFile: 'data/class11/maths-ch9.js', dataRef: 'class11MathsCh9', available: true },
            { id: 'class11-maths-ch10', name: 'Ch 10: Straight Lines', dataFile: 'data/class11/maths-ch10.js', dataRef: 'class11MathsCh10', available: true },
            { id: 'class11-maths-ch11', name: 'Ch 11: Conic Sections', dataFile: 'data/class11/maths-ch11.js', dataRef: 'class11MathsCh11', available: true },
            { id: 'class11-maths-ch12', name: 'Ch 12: Introduction to 3D Geometry', dataFile: 'data/class11/maths-ch12.js', dataRef: 'class11MathsCh12', available: true },
            { id: 'class11-maths-ch13', name: 'Ch 13: Limits and Derivatives', dataFile: 'data/class11/maths-ch13.js', dataRef: 'class11MathsCh13', available: true },
            { id: 'class11-maths-ch14', name: 'Ch 14: Probability', dataFile: 'data/class11/maths-ch14.js', dataRef: 'class11MathsCh14', available: true },
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
                {
          id: 'biology11',
          name: 'Biology',
          emoji: '🧬',
          available: true,
          units: [
            { id: 'class11-biology-ch1', name: 'Ch 1: The Living World', dataFile: 'data/class11/biology-ch1.js', dataRef: 'class11BiologyCh1', available: true },
            { id: 'class11-biology-ch2', name: 'Ch 2: Biological Classification', dataFile: 'data/class11/biology-ch2.js', dataRef: 'class11BiologyCh2', available: true },
            { id: 'class11-biology-ch3', name: 'Ch 3: Plant Kingdom', dataFile: 'data/class11/biology-ch3.js', dataRef: 'class11BiologyCh3', available: true },
            { id: 'class11-biology-ch4', name: 'Ch 4: Animal Kingdom', dataFile: 'data/class11/biology-ch4.js', dataRef: 'class11BiologyCh4', available: true },
            { id: 'class11-biology-ch5', name: 'Ch 5: Morphology of Flowering Plants', dataFile: 'data/class11/biology-ch5.js', dataRef: 'class11BiologyCh5', available: true },
            { id: 'class11-biology-ch6', name: 'Ch 6: Anatomy of Flowering Plants', dataFile: 'data/class11/biology-ch6.js', dataRef: 'class11BiologyCh6', available: true },
            { id: 'class11-biology-ch7', name: 'Ch 7: Structural Organisation in Animals', dataFile: 'data/class11/biology-ch7.js', dataRef: 'class11BiologyCh7', available: true },
            { id: 'class11-biology-ch8', name: 'Ch 8: Cell: The Unit of Life', dataFile: 'data/class11/biology-ch8.js', dataRef: 'class11BiologyCh8', available: true },
            { id: 'class11-biology-ch9', name: 'Ch 9: Biomolecules', dataFile: 'data/class11/biology-ch9.js', dataRef: 'class11BiologyCh9', available: true },
            { id: 'class11-biology-ch10', name: 'Ch 10: Cell Cycle and Cell Division', dataFile: 'data/class11/biology-ch10.js', dataRef: 'class11BiologyCh10', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
                {
          id: 'accountancy11',
          name: 'Accountancy',
          emoji: '💼',
          available: true,
          units: [
            { id: 'class11-accountancy-ch1', name: 'Ch 1: Introduction to Accounting', dataFile: 'data/class11/accountancy-ch1.js', dataRef: 'class11AccountancyCh1', available: true },
            { id: 'class11-accountancy-ch2', name: 'Ch 2: Theory Base of Accounting', dataFile: 'data/class11/accountancy-ch2.js', dataRef: 'class11AccountancyCh2', available: true },
            { id: 'class11-accountancy-ch3', name: 'Ch 3: Recording of Transactions — I', dataFile: 'data/class11/accountancy-ch3.js', dataRef: 'class11AccountancyCh3', available: true },
            { id: 'class11-accountancy-ch4', name: 'Ch 4: Recording of Transactions — II', dataFile: 'data/class11/accountancy-ch4.js', dataRef: 'class11AccountancyCh4', available: true },
            { id: 'class11-accountancy-ch5', name: 'Ch 5: Bank Reconciliation Statement', dataFile: 'data/class11/accountancy-ch5.js', dataRef: 'class11AccountancyCh5', available: true },
            { id: 'class11-accountancy-ch6', name: 'Ch 6: Trial Balance and Rectification of Errors', dataFile: 'data/class11/accountancy-ch6.js', dataRef: 'class11AccountancyCh6', available: true },
            { id: 'class11-accountancy-ch7', name: 'Ch 7: Depreciation, Provisions and Reserves', dataFile: 'data/class11/accountancy-ch7.js', dataRef: 'class11AccountancyCh7', available: true },
            { id: 'class11-accountancy-ch8', name: 'Ch 8: Bills of Exchange', dataFile: 'data/class11/accountancy-ch8.js', dataRef: 'class11AccountancyCh8', available: true },
            { id: 'class11-accountancy-ch9', name: 'Ch 9: Financial Statements — I', dataFile: 'data/class11/accountancy-ch9.js', dataRef: 'class11AccountancyCh9', available: true },
            { id: 'class11-accountancy-ch10', name: 'Ch 10: Financial Statements — II', dataFile: 'data/class11/accountancy-ch10.js', dataRef: 'class11AccountancyCh10', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
                {
          id: 'business11',
          name: 'Business Studies',
          emoji: '📊',
          available: true,
          units: [
            { id: 'class11-business-ch1', name: 'Ch 1: Nature and Significance of Management', dataFile: 'data/class11/business-ch1.js', dataRef: 'class11BusinessCh1', available: true },
            { id: 'class11-business-ch2', name: 'Ch 2: Principles of Management', dataFile: 'data/class11/business-ch2.js', dataRef: 'class11BusinessCh2', available: true },
            { id: 'class11-business-ch3', name: 'Ch 3: Business Environment', dataFile: 'data/class11/business-ch3.js', dataRef: 'class11BusinessCh3', available: true },
            { id: 'class11-business-ch4', name: 'Ch 4: Planning', dataFile: 'data/class11/business-ch4.js', dataRef: 'class11BusinessCh4', available: true },
            { id: 'class11-business-ch5', name: 'Ch 5: Organising', dataFile: 'data/class11/business-ch5.js', dataRef: 'class11BusinessCh5', available: true },
            { id: 'class11-business-ch6', name: 'Ch 6: Staffing', dataFile: 'data/class11/business-ch6.js', dataRef: 'class11BusinessCh6', available: true },
            { id: 'class11-business-ch7', name: 'Ch 7: Directing', dataFile: 'data/class11/business-ch7.js', dataRef: 'class11BusinessCh7', available: true },
            { id: 'class11-business-ch8', name: 'Ch 8: Controlling', dataFile: 'data/class11/business-ch8.js', dataRef: 'class11BusinessCh8', available: true },
            { id: 'class11-business-ch9', name: 'Ch 9: Financial Management', dataFile: 'data/class11/business-ch9.js', dataRef: 'class11BusinessCh9', available: true },
            { id: 'class11-business-ch10', name: 'Ch 10: Financial Markets', dataFile: 'data/class11/business-ch10.js', dataRef: 'class11BusinessCh10', available: true },
            { id: 'class11-business-ch11', name: 'Ch 11: Marketing', dataFile: 'data/class11/business-ch11.js', dataRef: 'class11BusinessCh11', available: true },
            { id: 'class11-business-ch12', name: 'Ch 12: Consumer Protection', dataFile: 'data/class11/business-ch12.js', dataRef: 'class11BusinessCh12', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
                {
          id: 'economics11',
          name: 'Economics',
          emoji: '💹',
          available: true,
          units: [
            { id: 'class11-economics-ch1', name: 'Ch 1: Introduction to Economics', dataFile: 'data/class11/economics-ch1.js', dataRef: 'class11EconomicsCh1', available: true },
            { id: 'class11-economics-ch2', name: "Ch 2: Consumer's Equilibrium", dataFile: 'data/class11/economics-ch2.js', dataRef: 'class11EconomicsCh2', available: true },
            { id: 'class11-economics-ch3', name: 'Ch 3: Demand', dataFile: 'data/class11/economics-ch3.js', dataRef: 'class11EconomicsCh3', available: true },
            { id: 'class11-economics-ch4', name: 'Ch 4: Elasticity of Demand', dataFile: 'data/class11/economics-ch4.js', dataRef: 'class11EconomicsCh4', available: true },
            { id: 'class11-economics-ch5', name: 'Ch 5: Production and Costs', dataFile: 'data/class11/economics-ch5.js', dataRef: 'class11EconomicsCh5', available: true },
            { id: 'class11-economics-ch6', name: 'Ch 6: Forms of Market and Price Determination', dataFile: 'data/class11/economics-ch6.js', dataRef: 'class11EconomicsCh6', available: true },
            { id: 'class11-economics-ch7', name: 'Ch 7: National Income Accounting', dataFile: 'data/class11/economics-ch7.js', dataRef: 'class11EconomicsCh7', available: true },
            { id: 'class11-economics-ch8', name: 'Ch 8: Money and Banking', dataFile: 'data/class11/economics-ch8.js', dataRef: 'class11EconomicsCh8', available: true },
            { id: 'class11-economics-ch9', name: 'Ch 9: Determination of Income and Employment', dataFile: 'data/class11/economics-ch9.js', dataRef: 'class11EconomicsCh9', available: true },
            { id: 'class11-economics-ch10', name: 'Ch 10: Government Budget and the Economy', dataFile: 'data/class11/economics-ch10.js', dataRef: 'class11EconomicsCh10', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
        {
          id: 'history11',
          name: 'History',
          emoji: '🏛️',
          available: true,
          units: [
            { id: 'class11-history-ch1', name: 'Ch 1: From the Beginning of Time', dataFile: 'data/class11/history-ch1.js', dataRef: 'class11HistoryCh1', available: true },
            { id: 'class11-history-ch2', name: 'Ch 2: An Empire Across Three Continents', dataFile: 'data/class11/history-ch2.js', dataRef: 'class11HistoryCh2', available: true }
          ],
          tabs: [
            { id: 'startfromzero', label: 'Start From Zero' },
            { id: 'understand', label: 'Understand' },
            { id: 'examples', label: 'Examples' },
            { id: 'practice', label: 'Practice' },
            { id: 'exam', label: 'Exam-Style Qs' },
            { id: 'revision', label: 'Revision' },
            { id: 'mymistakes', label: 'My Mistakes' }
          ]
        },
        { id: 'political11', name: 'Political Science', emoji: '🗳️', available: false, units: [] },
        { id: 'geography11', name: 'Geography', emoji: '🌍', available: false, units: [] },
        { id: 'psychology11', name: 'Psychology', emoji: '🧠', available: false, units: [] }
      ]
    }
  ],
  getClass: function(id) { return this.classes.find(c => c.id === id); },
  getSubject: function(classId, subjectId) { const cls = this.getClass(classId); return cls ? cls.subjects.find(s => s.id === subjectId) : null; },
  getUnit: function(classId, subjectId, unitId) { const sub = this.getSubject(classId, subjectId); return sub ? sub.units.find(u => u.id === unitId) : null; },
  isAvailable: function(classId, subjectId, unitId) { const unit = this.getUnit(classId, subjectId, unitId); return unit ? unit.available : false; }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = curriculum;
}
























































































