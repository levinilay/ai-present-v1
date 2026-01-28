// Intelligent Flash Card Generator - No API Needed
// Creates smart flash cards from any topic, PDF, or prompt

class FlashCardGenerator {
    constructor() {
        this.knowledgeBase = this.initializeFlashCardKnowledge();
        this.cardTemplates = this.initializeCardTemplates();
    }

    generateFlashCards(input, inputType = 'prompt') {
        // Clean and analyze input
        const cleaned = this.cleanInput(input, inputType);
        const analysis = this.analyzeInput(cleaned, inputType);
        
        // Generate flash cards based on analysis
        const cards = this.createFlashCards(analysis);
        
        return {
            topic: analysis.topic,
            cards: cards,
            totalCards: cards.length
        };
    }

    cleanInput(input, inputType) {
        if (inputType === 'pdf') {
            // Extract text from PDF (simplified - in production would use PDF parser)
            return input.substring(0, 500); // Take first 500 chars as context
        }
        return input.trim();
    }

    analyzeInput(input, inputType) {
        const words = input.toLowerCase().split(/\s+/);
        const topic = this.extractTopic(input, words);
        const category = this.detectCategory(words);
        const complexity = this.detectComplexity(input);
        
        return {
            original: input,
            topic: topic,
            category: category,
            complexity: complexity,
            words: words,
            inputType: inputType
        };
    }

    extractTopic(input, words) {
        // Extract main topic from input
        const significantWords = words.filter(w => w.length > 4).slice(0, 3);
        return significantWords.join(' ') || input.substring(0, 50);
    }

    detectCategory(words) {
        const categories = {
            'language': ['spanish', 'french', 'german', 'italian', 'vocabulary', 'translation', 'words', 'language'],
            'math': ['math', 'algebra', 'geometry', 'calculus', 'formula', 'equation', 'number', 'calculate'],
            'science': ['science', 'biology', 'chemistry', 'physics', 'atom', 'molecule', 'element', 'experiment'],
            'history': ['history', 'date', 'war', 'event', 'historical', 'ancient', 'century', 'battle'],
            'geography': ['geography', 'country', 'capital', 'city', 'continent', 'ocean', 'mountain'],
            'literature': ['literature', 'book', 'author', 'poem', 'novel', 'character', 'plot'],
            'general': []
        };

        const allWords = words.join(' ');
        for (const [category, keywords] of Object.entries(categories)) {
            if (keywords.some(kw => allWords.includes(kw))) {
                return category;
            }
        }
        return 'general';
    }

    detectComplexity(input) {
        const wordCount = input.split(/\s+/).length;
        if (wordCount < 20) return 'simple';
        if (wordCount < 100) return 'medium';
        return 'complex';
    }

    createFlashCards(analysis) {
        const category = analysis.category;
        const topic = analysis.topic;
        
        // Use category-specific generator if available
        const generator = this.getCategoryGenerator(category);
        const cards = generator(analysis);
        
        // Ensure minimum 5 cards, max 20
        while (cards.length < 5) {
            cards.push(...this.generateGenericCards(analysis).slice(0, 5 - cards.length));
        }
        
        return cards.slice(0, 20);
    }

    getCategoryGenerator(category) {
        const generators = {
            'language': (analysis) => this.generateLanguageCards(analysis),
            'math': (analysis) => this.generateMathCards(analysis),
            'science': (analysis) => this.generateScienceCards(analysis),
            'history': (analysis) => this.generateHistoryCards(analysis),
            'geography': (analysis) => this.generateGeographyCards(analysis),
            'literature': (analysis) => this.generateLiteratureCards(analysis),
            'general': (analysis) => this.generateGenericCards(analysis)
        };
        
        return generators[category] || generators.general;
    }

    generateLanguageCards(analysis) {
        const topic = analysis.topic.toLowerCase();
        let language = 'spanish';
        
        if (topic.includes('french')) language = 'french';
        else if (topic.includes('german')) language = 'german';
        else if (topic.includes('italian')) language = 'italian';
        else if (topic.includes('portuguese')) language = 'portuguese';
        else if (topic.includes('japanese')) language = 'japanese';
        else if (topic.includes('chinese')) language = 'chinese';
        
        const vocabularies = this.getLanguageVocabulary(language);
        return vocabularies.map(vocab => ({
            question: vocab.english,
            answer: vocab.translation,
            category: 'language',
            difficulty: vocab.difficulty || 'beginner'
        }));
    }

    getLanguageVocabulary(language) {
        const vocabularies = {
            'spanish': [
                { english: 'Hello', translation: 'Hola', difficulty: 'beginner' },
                { english: 'Thank you', translation: 'Gracias', difficulty: 'beginner' },
                { english: 'Goodbye', translation: 'Adiós', difficulty: 'beginner' },
                { english: 'Please', translation: 'Por favor', difficulty: 'beginner' },
                { english: 'Yes', translation: 'Sí', difficulty: 'beginner' },
                { english: 'No', translation: 'No', difficulty: 'beginner' },
                { english: 'Water', translation: 'Agua', difficulty: 'beginner' },
                { english: 'Food', translation: 'Comida', difficulty: 'beginner' },
                { english: 'House', translation: 'Casa', difficulty: 'beginner' },
                { english: 'Friend', translation: 'Amigo', difficulty: 'beginner' },
                { english: 'Good morning', translation: 'Buenos días', difficulty: 'intermediate' },
                { english: 'How are you?', translation: '¿Cómo estás?', difficulty: 'intermediate' },
                { english: 'I love you', translation: 'Te amo', difficulty: 'intermediate' },
                { english: 'Excuse me', translation: 'Disculpe', difficulty: 'intermediate' },
                { english: 'I don\'t understand', translation: 'No entiendo', difficulty: 'intermediate' }
            ],
            'french': [
                { english: 'Hello', translation: 'Bonjour', difficulty: 'beginner' },
                { english: 'Thank you', translation: 'Merci', difficulty: 'beginner' },
                { english: 'Goodbye', translation: 'Au revoir', difficulty: 'beginner' },
                { english: 'Please', translation: 'S\'il vous plaît', difficulty: 'beginner' },
                { english: 'Yes', translation: 'Oui', difficulty: 'beginner' },
                { english: 'No', translation: 'Non', difficulty: 'beginner' },
                { english: 'Water', translation: 'Eau', difficulty: 'beginner' },
                { english: 'Food', translation: 'Nourriture', difficulty: 'beginner' },
                { english: 'House', translation: 'Maison', difficulty: 'beginner' },
                { english: 'Friend', translation: 'Ami', difficulty: 'beginner' },
                { english: 'Good morning', translation: 'Bonjour', difficulty: 'intermediate' },
                { english: 'How are you?', translation: 'Comment allez-vous?', difficulty: 'intermediate' },
                { english: 'I love you', translation: 'Je t\'aime', difficulty: 'intermediate' }
            ],
            'german': [
                { english: 'Hello', translation: 'Hallo', difficulty: 'beginner' },
                { english: 'Thank you', translation: 'Danke', difficulty: 'beginner' },
                { english: 'Goodbye', translation: 'Auf Wiedersehen', difficulty: 'beginner' },
                { english: 'Please', translation: 'Bitte', difficulty: 'beginner' },
                { english: 'Yes', translation: 'Ja', difficulty: 'beginner' },
                { english: 'No', translation: 'Nein', difficulty: 'beginner' },
                { english: 'Water', translation: 'Wasser', difficulty: 'beginner' },
                { english: 'Food', translation: 'Essen', difficulty: 'beginner' },
                { english: 'House', translation: 'Haus', difficulty: 'beginner' },
                { english: 'Friend', translation: 'Freund', difficulty: 'beginner' }
            ]
        };
        
        return vocabularies[language] || vocabularies.spanish;
    }

    generateMathCards(analysis) {
        return [
            { question: 'What is 2 + 2?', answer: '4', category: 'math', difficulty: 'beginner' },
            { question: 'What is the area of a circle?', answer: 'π × r² (pi times radius squared)', category: 'math', difficulty: 'intermediate' },
            { question: 'What is the Pythagorean theorem?', answer: 'a² + b² = c² (for right triangles)', category: 'math', difficulty: 'intermediate' },
            { question: 'What is 5 × 5?', answer: '25', category: 'math', difficulty: 'beginner' },
            { question: 'What is the square root of 16?', answer: '4', category: 'math', difficulty: 'beginner' },
            { question: 'What is 10 ÷ 2?', answer: '5', category: 'math', difficulty: 'beginner' },
            { question: 'What is 3²?', answer: '9', category: 'math', difficulty: 'beginner' },
            { question: 'What is the formula for circumference of a circle?', answer: 'C = 2πr (2 times pi times radius)', category: 'math', difficulty: 'intermediate' },
            { question: 'What is the formula for volume of a cylinder?', answer: 'V = πr²h (pi times radius squared times height)', category: 'math', difficulty: 'advanced' },
            { question: 'What is the quadratic formula?', answer: 'x = (-b ± √(b²-4ac)) / 2a', category: 'math', difficulty: 'advanced' }
        ];
    }

    generateScienceCards(analysis) {
        return [
            { question: 'What is H₂O?', answer: 'Water (2 hydrogen atoms + 1 oxygen atom)', category: 'science', difficulty: 'beginner' },
            { question: 'What is the chemical symbol for gold?', answer: 'Au', category: 'science', difficulty: 'beginner' },
            { question: 'How many planets are in our solar system?', answer: '8 planets (Pluto is a dwarf planet)', category: 'science', difficulty: 'beginner' },
            { question: 'What is the speed of light?', answer: '299,792,458 meters per second', category: 'science', difficulty: 'intermediate' },
            { question: 'What is the smallest unit of matter?', answer: 'Atom', category: 'science', difficulty: 'beginner' },
            { question: 'What is the formula for photosynthesis?', answer: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', category: 'science', difficulty: 'advanced' },
            { question: 'What is the atomic number of carbon?', answer: '6', category: 'science', difficulty: 'beginner' },
            { question: 'What is the largest organ in the human body?', answer: 'Skin', category: 'science', difficulty: 'beginner' },
            { question: 'What is DNA?', answer: 'Deoxyribonucleic acid - genetic material', category: 'science', difficulty: 'intermediate' },
            { question: 'What is the formula for force?', answer: 'F = ma (force = mass × acceleration)', category: 'science', difficulty: 'intermediate' }
        ];
    }

    generateHistoryCards(analysis) {
        return [
            { question: 'When did World War II end?', answer: '1945', category: 'history', difficulty: 'beginner' },
            { question: 'Who was the first US President?', answer: 'George Washington', category: 'history', difficulty: 'beginner' },
            { question: 'When did the Renaissance begin?', answer: '14th century (around 1300s)', category: 'history', difficulty: 'intermediate' },
            { question: 'When did the Berlin Wall fall?', answer: 'November 9, 1989', category: 'history', difficulty: 'intermediate' },
            { question: 'Who wrote the Declaration of Independence?', answer: 'Thomas Jefferson (with committee)', category: 'history', difficulty: 'beginner' },
            { question: 'When did the Industrial Revolution start?', answer: '1760s in Britain', category: 'history', difficulty: 'intermediate' },
            { question: 'When did World War I begin?', answer: '1914', category: 'history', difficulty: 'beginner' },
            { question: 'Who was the first person on the moon?', answer: 'Neil Armstrong (July 20, 1969)', category: 'history', difficulty: 'beginner' },
            { question: 'When did the American Civil War occur?', answer: '1861-1865', category: 'history', difficulty: 'beginner' },
            { question: 'Who painted the Mona Lisa?', answer: 'Leonardo da Vinci', category: 'history', difficulty: 'beginner' }
        ];
    }

    generateGeographyCards(analysis) {
        return [
            { question: 'What is the capital of France?', answer: 'Paris', category: 'geography', difficulty: 'beginner' },
            { question: 'What is the largest ocean?', answer: 'Pacific Ocean', category: 'geography', difficulty: 'beginner' },
            { question: 'What is the tallest mountain in the world?', answer: 'Mount Everest (8,848 meters)', category: 'geography', difficulty: 'beginner' },
            { question: 'What is the capital of Japan?', answer: 'Tokyo', category: 'geography', difficulty: 'beginner' },
            { question: 'How many continents are there?', answer: '7 continents', category: 'geography', difficulty: 'beginner' },
            { question: 'What is the longest river in the world?', answer: 'Nile River (6,650 km)', category: 'geography', difficulty: 'intermediate' },
            { question: 'What is the capital of Australia?', answer: 'Canberra', category: 'geography', difficulty: 'beginner' },
            { question: 'What is the smallest country in the world?', answer: 'Vatican City', category: 'geography', difficulty: 'intermediate' }
        ];
    }

    generateLiteratureCards(analysis) {
        return [
            { question: 'Who wrote "Romeo and Juliet"?', answer: 'William Shakespeare', category: 'literature', difficulty: 'beginner' },
            { question: 'Who wrote "1984"?', answer: 'George Orwell', category: 'literature', difficulty: 'beginner' },
            { question: 'Who wrote "To Kill a Mockingbird"?', answer: 'Harper Lee', category: 'literature', difficulty: 'beginner' },
            { question: 'Who wrote "The Great Gatsby"?', answer: 'F. Scott Fitzgerald', category: 'literature', difficulty: 'beginner' },
            { question: 'Who wrote "Pride and Prejudice"?', answer: 'Jane Austen', category: 'literature', difficulty: 'beginner' }
        ];
    }

    generateGenericCards(analysis) {
        const topic = analysis.topic;
        const words = topic.split(/\s+/).filter(w => w.length > 3);
        const mainWord = words[0] || topic;
        
        return [
            { 
                question: `What is ${mainWord}?`, 
                answer: `${this.capitalize(mainWord)} is an important concept that involves multiple aspects, principles, and applications in various contexts.`,
                category: 'general',
                difficulty: 'beginner'
            },
            { 
                question: `Why is ${mainWord} important?`, 
                answer: `${this.capitalize(mainWord)} is important because it provides significant benefits, creates value, and enables positive outcomes in both personal and professional contexts.`,
                category: 'general',
                difficulty: 'beginner'
            },
            { 
                question: `How does ${mainWord} work?`, 
                answer: `${this.capitalize(mainWord)} works through a systematic process that involves key steps, principles, and mechanisms that work together to achieve desired results.`,
                category: 'general',
                difficulty: 'intermediate'
            },
            { 
                question: `What are the main benefits of ${mainWord}?`, 
                answer: `The main benefits include improved efficiency, better outcomes, cost savings, enhanced productivity, and positive impact on various aspects.`,
                category: 'general',
                difficulty: 'beginner'
            },
            { 
                question: `Where is ${mainWord} commonly used?`, 
                answer: `${this.capitalize(mainWord)} is commonly used in various industries, educational settings, business contexts, and everyday applications.`,
                category: 'general',
                difficulty: 'beginner'
            },
            { 
                question: `When should you use ${mainWord}?`, 
                answer: `You should use ${mainWord} when you need to solve specific problems, achieve goals, improve processes, or enhance outcomes in relevant situations.`,
                category: 'general',
                difficulty: 'intermediate'
            },
            { 
                question: `What are examples of ${mainWord}?`, 
                answer: `Examples include real-world applications, practical use cases, successful implementations, and demonstrated results in various contexts.`,
                category: 'general',
                difficulty: 'beginner'
            },
            { 
                question: `How to get started with ${mainWord}?`, 
                answer: `Start by understanding the basics, learning fundamental concepts, practicing key skills, and gradually applying knowledge in practical situations.`,
                category: 'general',
                difficulty: 'intermediate'
            },
            { 
                question: `What are the key principles of ${mainWord}?`, 
                answer: `Key principles include understanding core concepts, following best practices, applying systematic approaches, and focusing on continuous improvement.`,
                category: 'general',
                difficulty: 'intermediate'
            },
            { 
                question: `What challenges might you face with ${mainWord}?`, 
                answer: `Common challenges include learning curve, implementation difficulties, resource constraints, and the need for adaptation to specific contexts.`,
                category: 'general',
                difficulty: 'intermediate'
            }
        ];
    }

    initializeFlashCardKnowledge() {
        return {
            // Additional knowledge for intelligent card generation
            concepts: ['definition', 'principle', 'theory', 'method', 'technique', 'strategy'],
            questionTypes: ['what', 'why', 'how', 'when', 'where', 'who'],
            answerStructures: ['definition', 'explanation', 'example', 'process', 'benefit']
        };
    }

    initializeCardTemplates() {
        return {
            definition: (term) => ({
                question: `What is ${term}?`,
                answer: `Definition and explanation of ${term}`
            }),
            process: (topic) => ({
                question: `How does ${topic} work?`,
                answer: `Step-by-step process explanation`
            }),
            benefit: (topic) => ({
                question: `What are the benefits of ${topic}?`,
                answer: `Key benefits and advantages`
            })
        };
    }

    capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FlashCardGenerator;
}
