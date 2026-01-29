# Math Game 🎮

A fun and interactive React-based math game where you answer math questions and watch your score fill up a glass of water!

## Features

- 🧮 Random math questions with addition, subtraction, multiplication, and division
- 💧 Visual water glass that fills up as you score points
- 📊 Score tracking
- ✅ Instant feedback on correct/incorrect answers
- 🎯 Two multiple-choice options for each question
- 🎨 Beautiful, gradient UI with smooth animations

## How to Play

1. A math question appears on screen
2. Select one of the two options
3. Get instant feedback:
   - Correct answer → Score increases + Glass fills up
   - Wrong answer → See the correct answer
4. Click "Next Question" to continue
5. Try to fill up the glass!

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── WaterGlass.jsx       # Glass visualization component
│   └── MathGame.jsx         # Main game component
├── App.jsx                  # Main app component
├── App.css                  # App styling
└── index.css               # Global styles
```

## Technologies Used

- React 18
- Vite
- CSS3 (Gradients, Animations, Flexbox)

## Scoring

- Maximum glass fill: 100% (at 20 correct answers)
- The glass fills proportionally with your score
- There's no limit to how many questions you can answer!

## License

MIT 
