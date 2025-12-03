# Epistémia - Digital Board Game Web App

A fully-featured Angular 17+ web application for **Epistémia**, a digitalized pedagogical board game based on epistemology.

## 🎮 Features

- **Game Modes**: Solo and Team (up to 4 players)
- **Interactive Board**: 100-cell spiral board with color-coded difficulty levels
- **Dice Rolling**: Animated dice with 1-6 results
- **Question System**: 30+ questions across multiple epistemological categories
- **3D Card Flip Animations**: Smooth reveal and feedback animations
- **Scoring System**: Dynamic points based on difficulty level
- **Audio Integration**: Sound effects for gameplay events
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Podium System**: Final standings with medals and rankings

## 🛠️ Tech Stack

- **Angular 17+**
- **TypeScript**
- **SCSS**
- **RxJS**
- **Angular Animations**
- **Responsive Design**

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── services/
│   │   │   ├── game.service.ts          # Main game logic & state
│   │   │   ├── question.service.ts      # Question management
│   │   │   └── audio.service.ts         # Audio handling
│   │   └── models/
│   │       └── game.model.ts            # TypeScript interfaces
│   ├── shared/
│   │   └── components/
│   │       ├── header/                  # Navigation header
│   │       ├── card-flip/               # 3D card animation
│   │       ├── dice/                    # Dice component
│   │       └── timer/                   # Game timer
│   ├── features/
│   │   ├── home/                        # Landing page
│   │   ├── menu/                        # Game setup
│   │   ├── board/                       # Main game board
│   │   ├── score/                       # Score display
│   │   └── podium/                      # Final results
│   ├── app.component.ts
│   └── app.routes.ts
├── assets/
│   ├── images/
│   ├── audio/
│   └── questions.json                   # Question data
└── styles.scss                          # Global theme

```

## 🎨 Design System

### Colors (from Charte Graphique)
- **Red Primary**: #A50606
- **Yellow Accent**: #FFDC24
- **Green Gradient**: #00625D → #56BF7C → #A8FFD6
- **Beige/Light**: #EEE7C3 / #F6F6E9
- **Black/Grey**: #000000, #272727, #393939
- **Purple**: #B4304A

### Fonts
- **Titles**: Kooperativ (serif)
- **Subtitles**: Roca One (serif)
- **Body**: Caudex (serif)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will be available at `http://localhost:4200`

## 🎲 Game Rules

### Board Cases
| Color  | Difficulty | Points | Action |
|--------|-----------|--------|--------|
| Green  | Easy      | +1     | Answer & Advance |
| Yellow | Medium    | +3     | Answer & Advance |
| Red    | Hard      | +5     | Answer & Advance |
| White  | Random    | +5     | Special Bonus |
| Blue   | Faux Pas  | -5     | Move Backward |
| Orange | Risk      | +10    | High Risk/Reward |

### Gameplay Flow
1. Player rolls the dice (1-6)
2. Pawn moves forward
3. Question appears based on cell color
4. Player has 30 seconds to answer
5. Points awarded for correct answers
6. Turn passes to next player
7. First to reach position 100 wins!

## 🎵 Audio Features
- Loading sound
- Menu navigation
- Button clicks
- Dice roll
- Card flip
- Correct answer
- Wrong answer
- Game over

## 📱 Responsive Breakpoints
- **Mobile**: < 480px
- **Tablet**: 480px - 1024px
- **Desktop**: > 1024px

## 🎯 Game Modes

### Solo Mode
- Single player challenges themselves
- Compete for high scores
- Perfect for learning

### Team Mode
- 2-4 players
- Turn-based gameplay
- Real-time score tracking
- Team competition

## 🏆 Scoring & Podium
- Top 3 players displayed with medals
- Custom congratulation messages
- Final standings table
- Score persistence during session

## 🔧 Customization

### Add New Questions
Edit `src/assets/questions.json`:
```json
{
  "id": "q31",
  "category": "medium",
  "text": "Your question here?",
  "choices": ["Option A", "Option B", "Option C"],
  "correctAnswer": 0
}
```

### Modify Difficulty Points
Edit `src/app/features/board/board.component.ts` in `getQuestionPoints()` method.

### Change Theme Colors
Edit `src/styles.scss` variables section:
```scss
$color-red-primary: #A50606;
$color-yellow-accent: #FFDC24;
// ... etc
```

## 📝 License

Educational Project - Epistémia Board Game
All rights reserved.

## 👥 Contributors

- Game Design & Pedagogy
- Frontend Development
- UI/UX Implementation

---

**Play Epistémia - Challenge Your Knowledge!** 🧠
