const questions = [
  // General Knowledge
  {
    id: 1,
    topic: "General Knowledge",
    question: "What is the capital of Bangladesh?",
    options: ["Dhaka", "Chittagong", "Sylhet", "Rajshahi"],
    answer: "Dhaka"
  },
  {
    id: 2,
    topic: "General Knowledge",
    question: "Which planet is closest to the Sun?",
    options: ["Earth", "Venus", "Mercury", "Mars"],
    answer: "Mercury"
  },
  {
    id: 3,
    topic: "General Knowledge",
    question: "What is the largest ocean?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific"
  },
  {
    id: 4,
    topic: "General Knowledge",
    question: "How many continents are there?",
    options: ["5", "6", "7", "8"],
    answer: "7"
  },
  {
    id: 5,
    topic: "General Knowledge",
    question: "Which country has the largest population?",
    options: ["USA", "India", "China", "Russia"],
    answer: "India"
  },
  {
    id: 6,
    topic: "General Knowledge",
    question: "What is the tallest mountain in the world?",
    options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"],
    answer: "Mount Everest"
  },
  {
    id: 7,
    topic: "General Knowledge",
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Japan", "Korea", "Thailand"],
    answer: "Japan"
  },
  {
    id: 8,
    topic: "General Knowledge",
    question: "What is the smallest country in the world?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    answer: "Vatican City"
  },
  {
    id: 9,
    topic: "General Knowledge",
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    answer: "Nile"
  },
  {
    id: 10,
    topic: "General Knowledge",
    question: "How many colors are in a rainbow?",
    options: ["5", "6", "7", "8"],
    answer: "7"
  },

  // Science
  {
    id: 11,
    topic: "Science",
    question: "What is the chemical symbol for water?",
    options: ["WA", "HO", "H2O", "W2O"],
    answer: "H2O"
  },
  {
    id: 12,
    topic: "Science",
    question: "How many bones are in the human body?",
    options: ["196", "206", "216", "226"],
    answer: "206"
  },
  {
    id: 13,
    topic: "Science",
    question: "What is the speed of light?",
    options: ["200,000 km/s", "250,000 km/s", "300,000 km/s", "350,000 km/s"],
    answer: "300,000 km/s"
  },
  {
    id: 14,
    topic: "Science",
    question: "Which gas do plants absorb?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide"
  },
  {
    id: 15,
    topic: "Science",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
    answer: "Mitochondria"
  },
  {
    id: 16,
    topic: "Science",
    question: "What planet is known as the Red Planet?",
    options: ["Jupiter", "Saturn", "Mars", "Venus"],
    answer: "Mars"
  },
  {
    id: 17,
    topic: "Science",
    question: "What is the hardest natural substance?",
    options: ["Gold", "Iron", "Diamond", "Platinum"],
    answer: "Diamond"
  },
  {
    id: 18,
    topic: "Science",
    question: "How many chambers does the human heart have?",
    options: ["2", "3", "4", "5"],
    answer: "4"
  },
  {
    id: 19,
    topic: "Science",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: "Au"
  },
  {
    id: 20,
    topic: "Science",
    question: "Which organ produces insulin?",
    options: ["Liver", "Kidney", "Pancreas", "Heart"],
    answer: "Pancreas"
  },

  // Math
  {
    id: 21,
    topic: "Math",
    question: "What is 12 x 12?",
    options: ["124", "134", "144", "154"],
    answer: "144"
  },
  {
    id: 22,
    topic: "Math",
    question: "What is the square root of 144?",
    options: ["11", "12", "13", "14"],
    answer: "12"
  },
  {
    id: 23,
    topic: "Math",
    question: "What is 15% of 200?",
    options: ["25", "30", "35", "40"],
    answer: "30"
  },
  {
    id: 24,
    topic: "Math",
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6"
  },
  {
    id: 25,
    topic: "Math",
    question: "What is 2 to the power of 10?",
    options: ["512", "1024", "2048", "256"],
    answer: "1024"
  },
  {
    id: 26,
    topic: "Math",
    question: "What is the value of Pi (π)?",
    options: ["3.14", "3.15", "3.16", "3.17"],
    answer: "3.14"
  },
  {
    id: 27,
    topic: "Math",
    question: "What is 50% of 500?",
    options: ["200", "225", "250", "275"],
    answer: "250"
  },
  {
    id: 28,
    topic: "Math",
    question: "How many degrees are in a triangle?",
    options: ["90", "180", "270", "360"],
    answer: "180"
  },
  {
    id: 29,
    topic: "Math",
    question: "What is 9 x 9?",
    options: ["72", "81", "90", "99"],
    answer: "81"
  },
  {
    id: 30,
    topic: "Math",
    question: "What is the next prime number after 7?",
    options: ["8", "9", "10", "11"],
    answer: "11"
  },

  // Bangladesh
  {
    id: 31,
    topic: "Bangladesh",
    question: "When did Bangladesh gain independence?",
    options: ["1969", "1970", "1971", "1972"],
    answer: "1971"
  },
  {
    id: 32,
    topic: "Bangladesh",
    question: "What is the national flower of Bangladesh?",
    options: ["Rose", "Lotus", "Water Lily", "Sunflower"],
    answer: "Water Lily"
  },
  {
    id: 33,
    topic: "Bangladesh",
    question: "What is the national bird of Bangladesh?",
    options: ["Parrot", "Magpie Robin", "Eagle", "Peacock"],
    answer: "Magpie Robin"
  },
  {
    id: 34,
    topic: "Bangladesh",
    question: "What is the currency of Bangladesh?",
    options: ["Rupee", "Dollar", "Taka", "Pound"],
    answer: "Taka"
  },
  {
    id: 35,
    topic: "Bangladesh",
    question: "Which river is the longest in Bangladesh?",
    options: ["Meghna", "Jamuna", "Padma", "Surma"],
    answer: "Jamuna"
  },
  {
    id: 36,
    topic: "Bangladesh",
    question: "What is the national language of Bangladesh?",
    options: ["Hindi", "Urdu", "Bengali", "Arabic"],
    answer: "Bengali"
  },
  {
    id: 37,
    topic: "Bangladesh",
    question: "Who is the father of the nation of Bangladesh?",
    options: ["Ziaur Rahman", "Sheikh Mujibur Rahman", "Hussain Ershad", "Khaled Zia"],
    answer: "Sheikh Mujibur Rahman"
  },
  {
    id: 38,
    topic: "Bangladesh",
    question: "What is the national fruit of Bangladesh?",
    options: ["Mango", "Jackfruit", "Banana", "Pineapple"],
    answer: "Jackfruit"
  },
  {
    id: 39,
    topic: "Bangladesh",
    question: "How many districts are in Bangladesh?",
    options: ["54", "60", "64", "68"],
    answer: "64"
  },
  {
    id: 40,
    topic: "Bangladesh",
    question: "What is the national animal of Bangladesh?",
    options: ["Lion", "Elephant", "Bengal Tiger", "Deer"],
    answer: "Bengal Tiger"
  },

  // Technology
  {
    id: 41,
    topic: "Technology",
    question: "Who founded Microsoft?",
    options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
    answer: "Bill Gates"
  },
  {
    id: 42,
    topic: "Technology",
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Personal Unit", "Computer Processing Unit"],
    answer: "Central Processing Unit"
  },
  {
    id: 43,
    topic: "Technology",
    question: "Which company made the iPhone?",
    options: ["Samsung", "Google", "Apple", "Microsoft"],
    answer: "Apple"
  },
  {
    id: 44,
    topic: "Technology",
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Transfer Markup Language", "High Transfer Markup Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    id: 45,
    topic: "Technology",
    question: "Who founded Facebook?",
    options: ["Bill Gates", "Steve Jobs", "Mark Zuckerberg", "Jack Dorsey"],
    answer: "Mark Zuckerberg"
  },

  // Sports
  {
    id: 46,
    topic: "Sports",
    question: "How many players are in a football team?",
    options: ["9", "10", "11", "12"],
    answer: "11"
  },
  {
    id: 47,
    topic: "Sports",
    question: "How many rings are on the Olympic flag?",
    options: ["3", "4", "5", "6"],
    answer: "5"
  },
  {
    id: 48,
    topic: "Sports",
    question: "Which country won the first FIFA World Cup?",
    options: ["Brazil", "Germany", "Uruguay", "Argentina"],
    answer: "Uruguay"
  },
  {
    id: 49,
    topic: "Sports",
    question: "How many points is a touchdown worth in American Football?",
    options: ["3", "4", "6", "7"],
    answer: "6"
  },
  {
    id: 50,
    topic: "Sports",
    question: "Which sport is known as the gentlemen's game?",
    options: ["Football", "Tennis", "Cricket", "Golf"],
    answer: "Cricket"
  },
]

export default questions