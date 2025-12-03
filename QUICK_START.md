# 🚀 QUICK START GUIDE - EPISTÉMIA

## What You Have

A **complete, production-ready Angular 17+ board game web application** based on the epistemology curriculum. All game mechanics, animations, audio, and UI are implemented.

---

## 🎯 GETTING STARTED IN 3 STEPS

### Step 1: Install Dependencies
```bash
cd epistemia
npm install
```

### Step 2: Start the Development Server
```bash
npm start
```

### Step 3: Open in Browser
Navigate to: **http://localhost:4200**

---

## 🎮 GAMEPLAY

### Menu
1. Choose **Solo** or **Team** mode
2. Enter player names
3. Click **Start Game**

### Game Board
1. **Roll the Dice** - Click the dice component
2. **Answer Questions** - Click the question card to flip it
3. **Select Answer** - Choose from 3 options
4. **See Results** - Correct/incorrect feedback
5. **Next Turn** - Automatically rotates to next player

### Podium
- See final rankings
- View medals (Gold, Silver, Bronze)
- Read congratulation message
- **Play Again** or **Go Home**

---

## 📂 PROJECT FILES OVERVIEW

| File/Folder | Purpose |
|------------|---------|
| `src/app/core/services/` | Game logic, questions, audio |
| `src/app/shared/components/` | Reusable UI components |
| `src/app/features/` | Game pages (home, menu, board, etc.) |
| `src/assets/questions.json` | Question database |
| `src/styles.scss` | Theme & colors |

---

## 🎨 CUSTOMIZATION QUICK TIPS

### Add More Questions
Edit `src/assets/questions.json` and add objects to the array:
```json
{
  "id": "q31",
  "category": "easy",
  "text": "Your question here?",
  "choices": ["Answer 1", "Answer 2", "Answer 3"],
  "correctAnswer": 0
}
```

### Change Colors
Edit `src/styles.scss` at the top:
```scss
$color-red-primary: #A50606;      // Main color
$color-yellow-accent: #FFDC24;    // Highlights
```

### Modify Points
Edit `src/app/features/board/board.component.ts`:
```typescript
private getQuestionPoints(): number {
  switch (this.gameState?.currentQuestion?.category) {
    case 'easy': return 1;    // Change this
    case 'medium': return 3;  // Or this
    case 'hard': return 5;    // Or this
  }
}
```

---

## 📱 RESPONSIVE DESIGN

- ✅ **Mobile** (phones)
- ✅ **Tablet** (iPad, etc.)
- ✅ **Desktop** (full screens)

Test by resizing your browser or viewing on different devices.

---

## 🎵 AUDIO FEATURES

- Click the 🔊 icon in the header to toggle sound
- All game events have sound effects:
  - Dice roll
  - Card flip
  - Correct/wrong answers
  - Game over

---

## 🏗️ BUILD & DEPLOY

### Development Build
```bash
npm start
```

### Production Build
```bash
npm run build
```
Output goes to `dist/epistemia/`

### Deploy Options
- **Firebase**: `firebase deploy`
- **Netlify**: Drag `dist/epistemia` folder
- **GitHub Pages**: Push to gh-pages branch
- **Vercel**: Connect your repo

---

## 📊 GAME MODES

### Solo Mode
- Single player game
- Challenge yourself
- Try to beat your high score
- Perfect for learning

### Team Mode (2-4 Players)
- Multiple players take turns
- Real-time score tracking
- Competitive gameplay
- Turn-based mechanics

---

## 🎯 SCORING

| Difficulty | Points |
|------------|--------|
| Easy (Green) | +1 |
| Medium (Yellow) | +3 |
| Hard (Red) | +5 |
| Random (White) | +5 |
| Risk (Orange) | +10 |
| Faux Pas (Blue) | -5 |

---

## 🔧 TROUBLESHOOTING

### Issue: Port 4200 already in use
```bash
ng serve --port 4300
```

### Issue: Styles not loading
```bash
ng cache clean
npm start
```

### Issue: Questions not showing
Check `src/assets/questions.json` exists and is valid JSON.

---

## 📚 LEARNING RESOURCES

- **Angular**: https://angular.io/docs
- **TypeScript**: https://www.typescriptlang.org/docs/
- **RxJS**: https://rxjs.dev/
- **SCSS**: https://sass-lang.com/documentation

---

## 🌟 KEY FEATURES

✅ 100-cell game board
✅ Animated dice roller
✅ 3D card flip animation
✅ Question answering system
✅ Real-time scoring
✅ Multi-player support
✅ Final podium with medals
✅ Audio effects
✅ Responsive design
✅ Epistemology questions

---

## 📝 COMPONENT STRUCTURE

```
App Component
├── Header (navigation, mute button)
└── Router Outlet
    ├── Home (landing page)
    ├── Menu (game setup)
    ├── Board (game play)
    │   ├── Dice
    │   ├── Game Board (100 cells)
    │   ├── Card Flip
    │   ├── Timer
    │   └── Score Display
    └── Podium (results)
```

---

## 🚀 NEXT STEPS

1. **Start Development**: `npm start`
2. **Test Gameplay**: Play a full game
3. **Customize**: Add your own questions
4. **Build**: `npm run build`
5. **Deploy**: Upload to your hosting

---

## 💡 PRO TIPS

- Use Chrome DevTools for debugging
- Check `src/app/core/services/game.service.ts` to understand game state
- Edit `src/styles.scss` for theme changes
- Add console logs in services to debug logic
- Use Angular DevTools extension for state debugging

---

## 📞 SUPPORT

All code is well-documented with:
- Comments explaining logic
- TypeScript type hints
- Clear variable names
- Organized file structure

---

## ✨ ENJOY!

You now have a complete, professional Angular board game!

**Play, learn, and have fun with Epistémia!** 🎉

---

**Version**: 1.0.0
**Last Updated**: December 3, 2025
**Status**: ✅ Production Ready
