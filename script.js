// Kids Activity Planner - Main JavaScript

// Activity categories data
const activityCategories = [
    { id: 'arts-crafts', icon: '🎨', label: 'Arts & Crafts' },
    { id: 'science', icon: '🔬', label: 'Science' },
    { id: 'outdoor', icon: '⚽', label: 'Outdoor Play' },
    { id: 'music', icon: '🎵', label: 'Music & Dance' },
    { id: 'reading', icon: '📚', label: 'Reading' },
    { id: 'cooking', icon: '👨‍🍳', label: 'Cooking' },
    { id: 'building', icon: '🏗️', label: 'Building' },
    { id: 'games', icon: '🎲', label: 'Games' },
    { id: 'nature', icon: '🌿', label: 'Nature' },
    { id: 'dramatic', icon: '🎭', label: 'Pretend Play' }
];

// Activity database
const activitiesDatabase = {
    'arts-crafts': [
        {
            title: 'Rainbow Paper Plate Fish',
            ageRange: '3-6',
            duration: '30-60',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'some',
            budget: 5,
            description: 'Create colorful fish decorations using paper plates, paint, and craft supplies.',
            materials: ['Paper plates', 'Paint (multiple colors)', 'Googly eyes', 'Glue', 'Scissors', 'Markers'],
            steps: [
                'Cut a triangle from the paper plate for the fish tail',
                'Paint the plate with bright colors in stripes or patterns',
                'Let the paint dry completely',
                'Glue the triangle piece to the back as the tail',
                'Add googly eyes and draw a mouth',
                'Hang up your colorful fish!'
            ],
            learningGoals: ['creativity', 'motor-skills']
        },
        {
            title: 'Nature Collage Art',
            ageRange: '4-10',
            duration: '1-2',
            location: 'both',
            energyLevel: 'medium',
            messLevel: 'some',
            budget: 10,
            description: 'Collect natural materials outdoors and create beautiful artwork.',
            materials: ['Leaves', 'Twigs', 'Flowers', 'Cardboard or poster board', 'Glue', 'Paint (optional)'],
            steps: [
                'Go on a nature walk to collect materials',
                'Arrange items on your board to create a design',
                'Glue everything in place',
                'Add paint or markers for extra details',
                'Let dry and display your nature art'
            ],
            learningGoals: ['creativity', 'problem-solving']
        },
        {
            title: 'DIY Playdough Creations',
            ageRange: '2-8',
            duration: '30-60',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'some',
            budget: 5,
            description: 'Make homemade playdough and let imagination run wild with sculpting.',
            materials: ['2 cups flour', '2 cups water', '1 cup salt', '2 tbsp vegetable oil', 'Food coloring', 'Cookie cutters', 'Rolling pin'],
            steps: [
                'Mix all ingredients in a pot and heat until it forms a ball',
                'Let cool and knead until smooth',
                'Divide and add different food colors',
                'Create animals, shapes, or anything you imagine',
                'Store in airtight container for future use'
            ],
            learningGoals: ['creativity', 'motor-skills']
        }
    ],
    'science': [
        {
            title: 'Volcano Eruption Experiment',
            ageRange: '5-12',
            duration: '30-60',
            location: 'outdoor',
            energyLevel: 'medium',
            messLevel: 'messy',
            budget: 10,
            description: 'Create an exciting chemical reaction that mimics a volcanic eruption.',
            materials: ['Baking soda', 'Vinegar', 'Dish soap', 'Food coloring (red/orange)', 'Empty bottle', 'Tray or container'],
            steps: [
                'Place bottle in center of tray',
                'Fill bottle 1/3 with baking soda',
                'Add a squirt of dish soap and food coloring',
                'Pour vinegar into the bottle and watch it erupt!',
                'Discuss the chemical reaction that occurred'
            ],
            learningGoals: ['problem-solving', 'academic']
        },
        {
            title: 'Crystal Growing Garden',
            ageRange: '6-12',
            duration: '2+',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'clean',
            budget: 15,
            description: 'Grow your own crystals and observe the process of crystallization.',
            materials: ['Borax or sugar', 'Hot water', 'String', 'Pencil', 'Glass jar', 'Food coloring'],
            steps: [
                'Boil water and dissolve borax or sugar until saturated',
                'Add food coloring if desired',
                'Tie string to pencil and suspend in jar',
                'Pour solution into jar and wait 24-48 hours',
                'Observe crystals forming on the string',
                'Discuss how crystals form in nature'
            ],
            learningGoals: ['academic', 'problem-solving']
        },
        {
            title: 'Rainbow in a Glass',
            ageRange: '6-14',
            duration: '30-60',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'some',
            budget: 10,
            description: 'Create density layers with different liquids to make a rainbow.',
            materials: ['Clear glass', 'Honey', 'Dish soap', 'Water', 'Vegetable oil', 'Rubbing alcohol', 'Food coloring'],
            steps: [
                'Pour honey as the bottom layer',
                'Carefully add dish soap on top',
                'Add colored water slowly',
                'Pour vegetable oil next',
                'Top with colored rubbing alcohol',
                'Observe and discuss liquid density'
            ],
            learningGoals: ['academic', 'problem-solving']
        }
    ],
    'outdoor': [
        {
            title: 'Backyard Obstacle Course',
            ageRange: '4-12',
            duration: '1-2',
            location: 'outdoor',
            energyLevel: 'high',
            messLevel: 'clean',
            budget: 0,
            description: 'Design and complete a challenging outdoor obstacle course.',
            materials: ['Cones or markers', 'Jump rope', 'Hula hoop', 'Chairs', 'Balls', 'Timer'],
            steps: [
                'Set up stations with different challenges',
                'Include jumping, crawling, balancing activities',
                'Time each participant',
                'Modify difficulty based on age',
                'Celebrate everyone\'s completion!'
            ],
            learningGoals: ['motor-skills', 'social-skills']
        },
        {
            title: 'Nature Scavenger Hunt',
            ageRange: '3-10',
            duration: '1-2',
            location: 'outdoor',
            energyLevel: 'medium',
            messLevel: 'clean',
            budget: 0,
            description: 'Search for natural treasures with a fun scavenger hunt list.',
            materials: ['Printed list or notebook', 'Pencil', 'Bag for collecting', 'Camera (optional)'],
            steps: [
                'Create a list of items to find (leaf, rock, flower, etc.)',
                'Set boundaries for the hunt',
                'Search for all items on the list',
                'Take photos or collect items',
                'Share findings and discuss discoveries'
            ],
            learningGoals: ['problem-solving', 'academic']
        },
        {
            title: 'Water Balloon Games',
            ageRange: '5-12',
            duration: '1-2',
            location: 'outdoor',
            energyLevel: 'high',
            messLevel: 'messy',
            budget: 5,
            description: 'Cool off with fun water balloon activities and games.',
            materials: ['Water balloons', 'Towels', 'Buckets', 'Open outdoor space'],
            steps: [
                'Fill balloons with water',
                'Play balloon toss with partner',
                'Try water balloon relay races',
                'Have a friendly water balloon fight',
                'Clean up all balloon pieces when done'
            ],
            learningGoals: ['social-skills', 'motor-skills']
        }
    ],
    'music': [
        {
            title: 'DIY Musical Instruments Band',
            ageRange: '3-10',
            duration: '1-2',
            location: 'indoor',
            energyLevel: 'medium',
            messLevel: 'some',
            budget: 10,
            description: 'Create homemade instruments and form a family band.',
            materials: ['Empty containers', 'Rice or beans', 'Rubber bands', 'Cardboard tubes', 'Tape', 'Markers for decorating'],
            steps: [
                'Make shakers by filling containers with rice',
                'Create guitars with rubber bands on boxes',
                'Decorate all instruments',
                'Practice making different sounds',
                'Put on a concert performance!'
            ],
            learningGoals: ['creativity', 'motor-skills']
        },
        {
            title: 'Freeze Dance Party',
            ageRange: '2-8',
            duration: '15-30',
            location: 'indoor',
            energyLevel: 'high',
            messLevel: 'clean',
            budget: 0,
            description: 'Dance to music and freeze when it stops for active fun.',
            materials: ['Music player', 'Speakers', 'Open space'],
            steps: [
                'Clear a space for dancing',
                'Play upbeat music',
                'Dance freely when music plays',
                'Freeze in position when music stops',
                'Continue for multiple rounds'
            ],
            learningGoals: ['motor-skills', 'social-skills']
        }
    ],
    'reading': [
        {
            title: 'Story Creation Comic Book',
            ageRange: '6-12',
            duration: '1-2',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'clean',
            budget: 5,
            description: 'Write and illustrate an original comic book story.',
            materials: ['Paper', 'Pencils', 'Colored pencils or markers', 'Ruler', 'Stapler'],
            steps: [
                'Brainstorm a story idea with characters',
                'Divide paper into comic panels',
                'Draw scenes in each panel',
                'Add speech bubbles with dialogue',
                'Color and bind pages together'
            ],
            learningGoals: ['creativity', 'academic']
        },
        {
            title: 'Reading Fort Adventure',
            ageRange: '4-10',
            duration: '1-2',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'clean',
            budget: 0,
            description: 'Build a cozy reading nook and enjoy favorite books.',
            materials: ['Blankets', 'Pillows', 'Books', 'Flashlight or string lights', 'Chairs or furniture'],
            steps: [
                'Select a location for the fort',
                'Drape blankets over furniture',
                'Add pillows for comfort',
                'Bring in favorite books',
                'Read together in the cozy space'
            ],
            learningGoals: ['academic', 'creativity']
        }
    ],
    'cooking': [
        {
            title: 'No-Bake Energy Balls',
            ageRange: '5-12',
            duration: '30-60',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'some',
            budget: 15,
            description: 'Make healthy, delicious snacks with no cooking required.',
            materials: ['1 cup oats', '1/2 cup peanut butter', '1/3 cup honey', '1/2 cup chocolate chips', 'Mixing bowl', 'Spoon'],
            steps: [
                'Mix all ingredients in a bowl',
                'Refrigerate mixture for 30 minutes',
                'Roll into small balls',
                'Store in refrigerator',
                'Enjoy as a healthy snack!'
            ],
            learningGoals: ['motor-skills', 'academic']
        },
        {
            title: 'Pizza Face Creations',
            ageRange: '4-10',
            duration: '30-60',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'some',
            budget: 20,
            description: 'Make personal pizzas with fun face designs.',
            materials: ['English muffins or tortillas', 'Pizza sauce', 'Shredded cheese', 'Various toppings (pepperoni, olives, peppers)', 'Oven'],
            steps: [
                'Spread sauce on base',
                'Add cheese',
                'Use toppings to create a face',
                'Bake at 375°F for 10 minutes',
                'Cool and enjoy your edible art!'
            ],
            learningGoals: ['creativity', 'motor-skills']
        },
        {
            title: 'Fruit Rainbow Kabobs',
            ageRange: '3-8',
            duration: '15-30',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'clean',
            budget: 15,
            description: 'Create colorful and healthy fruit skewers.',
            materials: ['Strawberries', 'Orange slices', 'Pineapple chunks', 'Green grapes', 'Blueberries', 'Wooden skewers'],
            steps: [
                'Wash all fruit thoroughly',
                'Cut larger fruits into chunks',
                'Thread fruit onto skewers in rainbow order',
                'Arrange on a plate',
                'Enjoy a healthy, colorful snack!'
            ],
            learningGoals: ['motor-skills', 'academic']
        }
    ],
    'building': [
        {
            title: 'Cardboard Box City',
            ageRange: '5-12',
            duration: '2+',
            location: 'indoor',
            energyLevel: 'medium',
            messLevel: 'some',
            budget: 5,
            description: 'Design and construct a miniature city from recycled materials.',
            materials: ['Cardboard boxes (various sizes)', 'Scissors', 'Tape', 'Markers', 'Paper', 'Toy cars/people'],
            steps: [
                'Plan your city layout',
                'Cut boxes to create buildings',
                'Decorate with windows and doors',
                'Add roads with tape or paper',
                'Play with your new city!'
            ],
            learningGoals: ['creativity', 'problem-solving']
        },
        {
            title: 'LEGO Challenge Cards',
            ageRange: '5-12',
            duration: '1-2',
            location: 'indoor',
            energyLevel: 'low',
            messLevel: 'clean',
            budget: 0,
            description: 'Complete building challenges with LEGO or building blocks.',
            materials: ['LEGO or building blocks', 'Timer', 'Challenge cards (homemade or printed)'],
            steps: [
                'Create challenge cards with prompts',
                'Draw a card and read the challenge',
                'Build creation within time limit',
                'Share and explain your design',
                'Try another challenge!'
            ],
            learningGoals: ['problem-solving', 'creativity']
        }
    ],
    'games': [
        {
            title: 'Indoor Bowling Alley',
            ageRange: '3-10',
            duration: '30-60',
            location: 'indoor',
            energyLevel: 'medium',
            messLevel: 'clean',
            budget: 0,
            description: 'Set up a bowling game using household items.',
            materials: ['Empty plastic bottles or paper cups', 'Ball', 'Tape for lane markers', 'Paper for scorekeeping'],
            steps: [
                'Set up bottles in triangle formation',
                'Mark a starting line with tape',
                'Take turns rolling the ball',
                'Keep score of pins knocked down',
                'Reset and play multiple rounds'
            ],
            learningGoals: ['motor-skills', 'academic']
        },
        {
            title: 'Treasure Hunt Adventure',
            ageRange: '5-12',
            duration: '1-2',
            location: 'both',
            energyLevel: 'medium',
            messLevel: 'clean',
            budget: 5,
            description: 'Follow clues to find hidden treasure around the house or yard.',
            materials: ['Paper for clues', 'Pencil', 'Small prize or treasure', 'Decorative box (optional)'],
            steps: [
                'Hide treasure in secret location',
                'Write clues leading to each location',
                'Give first clue to start the hunt',
                'Follow clues to find the treasure',
                'Celebrate the successful hunt!'
            ],
            learningGoals: ['problem-solving', 'academic']
        },
        {
            title: 'Charades for Kids',
            ageRange: '5-12',
            duration: '30-60',
            location: 'indoor',
            energyLevel: 'medium',
            messLevel: 'clean',
            budget: 0,
            description: 'Act out words and phrases for others to guess.',
            materials: ['Paper', 'Pencil', 'Bowl or hat', 'Timer'],
            steps: [
                'Write kid-friendly words on paper slips',
                'Place in bowl and mix',
                'Take turns drawing and acting out words',
                'Others guess what\'s being acted',
                'Keep score or just play for fun'
            ],
            learningGoals: ['social-skills', 'creativity']
        }
    ],
    'nature': [
        {
            title: 'Backyard Bird Feeder',
            ageRange: '5-12',
            duration: '30-60',
            location: 'outdoor',
            energyLevel: 'low',
            messLevel: 'some',
            budget: 10,
            description: 'Create a bird feeder and observe visiting birds.',
            materials: ['Pine cone', 'Peanut butter', 'Birdseed', 'String', 'Plate'],
            steps: [
                'Tie string around top of pine cone',
                'Spread peanut butter over pine cone',
                'Roll in birdseed until covered',
                'Hang from tree branch',
                'Watch and identify birds that visit'
            ],
            learningGoals: ['academic', 'problem-solving']
        },
        {
            title: 'Garden Planting Project',
            ageRange: '4-12',
            duration: '1-2',
            location: 'outdoor',
            energyLevel: 'medium',
            messLevel: 'messy',
            budget: 20,
            description: 'Plant seeds and care for a small garden.',
            materials: ['Seeds', 'Soil', 'Pots or garden space', 'Watering can', 'Garden tools', 'Plant markers'],
            steps: [
                'Choose what to plant (flowers, vegetables, herbs)',
                'Fill containers with soil',
                'Plant seeds according to directions',
                'Water gently',
                'Track growth and care for plants daily'
            ],
            learningGoals: ['academic', 'problem-solving']
        },
        {
            title: 'Bug Hotel Construction',
            ageRange: '6-12',
            duration: '1-2',
            location: 'outdoor',
            energyLevel: 'medium',
            messLevel: 'some',
            budget: 5,
            description: 'Build a habitat for beneficial insects.',
            materials: ['Small wooden box or container', 'Bamboo sticks', 'Pine cones', 'Twigs', 'Bark', 'Leaves'],
            steps: [
                'Collect natural materials',
                'Layer materials in container',
                'Create different sized spaces',
                'Place in garden or yard',
                'Observe insects that move in'
            ],
            learningGoals: ['academic', 'creativity']
        }
    ],
    'dramatic': [
        {
            title: 'Puppet Show Theater',
            ageRange: '4-10',
            duration: '1-2',
            location: 'indoor',
            energyLevel: 'medium',
            messLevel: 'some',
            budget: 10,
            description: 'Make puppets and perform an original show.',
            materials: ['Socks or paper bags', 'Markers', 'Googly eyes', 'Yarn', 'Glue', 'Box for stage'],
            steps: [
                'Create puppets from socks or bags',
                'Decorate with eyes, hair, and features',
                'Write a simple story',
                'Set up stage area',
                'Perform show for family'
            ],
            learningGoals: ['creativity', 'social-skills']
        },
        {
            title: 'Dress-Up Fashion Show',
            ageRange: '3-10',
            duration: '1-2',
            location: 'indoor',
            energyLevel: 'medium',
            messLevel: 'clean',
            budget: 0,
            description: 'Create costumes and walk the runway.',
            materials: ['Old clothes', 'Accessories', 'Scarves', 'Hats', 'Music player', 'Camera'],
            steps: [
                'Gather dress-up clothes and accessories',
                'Create unique outfits',
                'Set up runway area',
                'Play music and take turns modeling',
                'Take photos of the fashion show'
            ],
            learningGoals: ['creativity', 'social-skills']
        },
        {
            title: 'Restaurant Pretend Play',
            ageRange: '4-10',
            duration: '1-2',
            location: 'indoor',
            energyLevel: 'medium',
            messLevel: 'clean',
            budget: 5,
            description: 'Set up and run a pretend restaurant.',
            materials: ['Paper for menus', 'Markers', 'Play food or real snacks', 'Notepad', 'Apron', 'Table setting items'],
            steps: [
                'Create restaurant name and menu',
                'Set up dining area',
                'Assign roles (chef, server, customer)',
                'Take orders and serve food',
                'Switch roles and play again'
            ],
            learningGoals: ['social-skills', 'creativity']
        }
    ]
};

// Selected categories
let selectedCategories = new Set();

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeCategories();
    setupEventListeners();
});

// Initialize category cards
function initializeCategories() {
    const grid = document.getElementById('activityCategoriesGrid');
    grid.innerHTML = '';
    
    activityCategories.forEach(category => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.dataset.categoryId = category.id;
        card.innerHTML = `
            <div class="category-icon">${category.icon}</div>
            <div class="category-label">${category.label}</div>
        `;
        
        card.addEventListener('click', function() {
            toggleCategory(category.id, card);
        });
        
        grid.appendChild(card);
    });
}

// Toggle category selection
function toggleCategory(categoryId, card) {
    if (selectedCategories.has(categoryId)) {
        selectedCategories.delete(categoryId);
        card.classList.remove('selected');
    } else {
        selectedCategories.add(categoryId);
        card.classList.add('selected');
    }
}

// Setup event listeners
function setupEventListeners() {
    const findBtn = document.getElementById('kidsActivityBtn');
    const resetBtn = document.getElementById('kidsActivityResetBtn');
    
    findBtn.addEventListener('click', findActivities);
    resetBtn.addEventListener('click', resetForm);
}

// Find matching activities
function findActivities() {
    const childAge = parseInt(document.getElementById('childAge').value);
    const activityDuration = document.getElementById('activityDuration').value;
    const activityLocation = document.getElementById('activityLocation').value;
    const numberOfKids = parseInt(document.getElementById('numberOfKids').value);
    const energyLevel = document.getElementById('energyLevel').value;
    const messLevel = document.getElementById('messLevel').value;
    const budget = parseFloat(document.getElementById('budget').value) || 1000;
    const learningGoal = document.getElementById('learningGoal').value;
    
    // Validation
    if (!childAge || childAge < 1) {
        alert('Please enter a valid child age.');
        return;
    }
    
    if (selectedCategories.size === 0) {
        alert('Please select at least one activity category.');
        return;
    }
    
    // Find matching activities
    let matchingActivities = [];
    
    selectedCategories.forEach(categoryId => {
        if (activitiesDatabase[categoryId]) {
            const categoryActivities = activitiesDatabase[categoryId].filter(activity => {
                // Check age appropriateness
                const [minAge, maxAge] = activity.ageRange.split('-').map(a => parseInt(a));
                const ageMatch = childAge >= minAge && childAge <= maxAge;
                
                // Check duration
                const durationMatch = activity.duration === activityDuration;
                
                // Check location
                const locationMatch = activityLocation === 'both' || 
                                    activity.location === 'both' || 
                                    activity.location === activityLocation;
                
                // Check energy level
                const energyMatch = activity.energyLevel === energyLevel;
                
                // Check mess level
                const messMatch = (messLevel === 'messy') || 
                                (messLevel === 'some' && activity.messLevel !== 'messy') ||
                                (messLevel === 'clean' && activity.messLevel === 'clean');
                
                // Check budget
                const budgetMatch = activity.budget <= budget;
                
                // Check learning goal
                const learningMatch = !learningGoal || activity.learningGoals.includes(learningGoal);
                
                // Return true if activity matches most criteria (at least age, location, and budget)
                return ageMatch && locationMatch && budgetMatch && 
                       (durationMatch || energyMatch || messMatch || learningMatch);
            });
            
            matchingActivities = matchingActivities.concat(categoryActivities);
        }
    });
    
    // If no exact matches, be more flexible
    if (matchingActivities.length === 0) {
        selectedCategories.forEach(categoryId => {
            if (activitiesDatabase[categoryId]) {
                const categoryActivities = activitiesDatabase[categoryId].filter(activity => {
                    const [minAge, maxAge] = activity.ageRange.split('-').map(a => parseInt(a));
                    const ageMatch = childAge >= minAge - 1 && childAge <= maxAge + 1;
                    const budgetMatch = activity.budget <= budget;
                    return ageMatch && budgetMatch;
                });
                matchingActivities = matchingActivities.concat(categoryActivities);
            }
        });
    }
    
    // Limit to top 5 activities
    matchingActivities = matchingActivities.slice(0, 5);
    
    if (matchingActivities.length === 0) {
        alert('No activities found matching your criteria. Try adjusting your preferences.');
        return;
    }
    
    displayResults(matchingActivities, childAge, numberOfKids);
}

// Display activity results
function displayResults(activities, childAge, numberOfKids) {
    const resultsSection = document.getElementById('kidsActivityResults');
    const activitiesContent = document.getElementById('activitiesContent');
    
    activitiesContent.innerHTML = '';
    
    activities.forEach(activity => {
        const activityDiv = document.createElement('div');
        activityDiv.className = 'activity-item';
        
        const materialsHTML = `
            <div class="activity-materials">
                <h4>📦 Materials Needed:</h4>
                <ul>
                    ${activity.materials.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `;
        
        const stepsHTML = `
            <div class="activity-steps">
                <h4>📋 Instructions:</h4>
                <ol>
                    ${activity.steps.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
        `;
        
        const tagsHTML = `
            <div class="activity-tags">
                <span class="activity-tag">⏱️ ${activity.duration} minutes</span>
                <span class="activity-tag">📍 ${activity.location}</span>
                <span class="activity-tag">💰 $${activity.budget}</span>
                <span class="activity-tag">⚡ ${activity.energyLevel} energy</span>
            </div>
        `;
        
        activityDiv.innerHTML = `
            <span class="age-badge">Ages ${activity.ageRange}</span>
            <h3 class="activity-title">${activity.title}</h3>
            <p class="activity-description">${activity.description}</p>
            ${materialsHTML}
            ${stepsHTML}
            ${tagsHTML}
        `;
        
        activitiesContent.appendChild(activityDiv);
    });
    
    // Show results section with smooth scroll
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Reset form
function resetForm() {
    // Clear input fields
    document.getElementById('childAge').value = '';
    document.getElementById('activityDuration').value = '15-30';
    document.getElementById('activityLocation').value = 'indoor';
    document.getElementById('numberOfKids').value = '';
    document.getElementById('energyLevel').value = 'low';
    document.getElementById('messLevel').value = 'clean';
    document.getElementById('budget').value = '';
    document.getElementById('learningGoal').value = '';
    
    // Clear selected categories
    selectedCategories.clear();
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Hide results
    document.getElementById('kidsActivityResults').classList.add('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
