# Batch 10 - Assignment 07
# <img width="30px" src="assets/logo.png"/> Cricket Team Selector - Build Your Ultimate Team

A modern, interactive web application that allows users to create their dream cricket team by selecting players from a pool of international cricket stars. Manage your budget, choose wisely, and build the perfect XI!

![Cricket Team Selector](assets/banner-main.png)

## 🌐 Live Demo

Open `index.html` in your browser to start building your dream team!

## 📋 Description

Cricket Team Selector is a cricket team selection application where users can:
- Earn virtual coins to build their team budget
- Browse through 15 international cricket players
- Select up to 6 players for their dream team
- Manage their team by adding or removing players
- Subscribe to newsletters for updates

The application features a beautiful, responsive UI with smooth animations, real-time validation, and an engaging user experience.

## 🚀 Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with animations, gradients, and responsive design
- **JavaScript (ES6+)** - Dynamic functionality and interactive features
- **Toastify.js** - Beautiful toast notifications
- **Font Awesome** - Icon library for UI elements
- **LocalStorage** - Persistent data storage for newsletter subscriptions

## ✨ Key Features

### 1. **Dynamic Coin Management System**
   - Users start with 0 coins
   - Click "Get Virtual Coins" to earn 5,000,000 coins each time
   - Real-time coin balance display in the navbar
   - Automatic deduction when purchasing players
   - Coin refund when removing players from the team

### 2. **Intelligent Player Selection**
   - Browse 15 international cricket players with detailed information
   - View player stats including:
     - Name, country, and profile image
     - Role (Batsman, Bowler, All-Rounder, Wicket-Keeper)
     - Batting and bowling types
     - Bidding price
   - Smart validation system:
     - Prevents duplicate player selection
     - Limits team to maximum 6 players
     - Checks sufficient coin balance before purchase
     - Visual feedback for already selected players

### 3. **Advanced Team Management**
   - Toggle between "Available Players" and "Selected Players" views
   - Selected players counter in real-time
   - Easy player removal with instant coin refund
   - "Add More Player" button for quick navigation
   - Empty state messaging when no players are selected
   - Beautiful card layouts with smooth animations

## 🎯 Additional Features Implemented

### ✅ React-Toastify Alternative (Toastify.js)
- All alerts replaced with beautiful toast notifications
- Color-coded messages:
  - 🟢 Success (green) - Player added, subscription successful
  - 🔴 Error (red) - Insufficient coins, max players reached
  - 🟡 Warning (orange) - Player already selected
  - 🔵 Info (blue) - Player removed

### ✅ Player Removal Functionality
- Remove button on each selected player card
- Automatic coin refund to user balance
- Smooth UI transitions and animations
- Success notification on removal

### ✅ Add More Players Button
- Dedicated button in selected players section
- Instantly switches back to available players view
- Maintains all selection states

### ✅ Perfect Validation System
- **Duplicate Check**: Prevents selecting the same player twice
- **Maximum Limit**: Enforces 6-player team limit
- **Budget Check**: Validates sufficient coins before purchase
- **Visual Feedback**: Selected players show different button states

### ✅ Newsletter with LocalStorage
- Email subscription form
- Stores subscriber email in LocalStorage
- Personalized welcome message on page reload
- Duplicate subscription detection
- Works in both main newsletter section and footer

### ✅ Custom Page Title
- Changed from default "Vite-React" to "Cricket Team Selector - Build Your Ultimate Team"
- Custom favicon using BPL logo

## 🎨 Design Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Beautiful Color Scheme**: Yellow/gold primary color with dark accents
- **Smooth Animations**: Fade-in, slide-up, and hover effects
- **Interactive Elements**: Hover states, button animations, and transitions
- **Accessible Design**: Proper contrast ratios and readable fonts

## 🎮 Keyboard Shortcuts

For power users, we've included keyboard shortcuts:
- **A** - Show Available Players
- **S** - Show Selected Players  
- **C** - Get Virtual Coins

## 📁 Project Structure

```
Cricket-Team-Selector/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
├── players.json        # Player data (15 players)
├── README.md           # Project documentation
├── assets/             # Images and logos
│   ├── banner-main.png
│   ├── bg-shadow.png
│   ├── logo.png
│   └── logo-footer.png
└── requirement pic/    # Design references
    ├── main.jpg
    └── main-2.jpg
```

## 🛠️ Installation & Setup

1. **Clone or Download** the repository
   ```bash
   git clone <repository-url>
   cd Cricket-Team-Selector
   ```

2. **Open the Project**
   - Simply open `index.html` in your web browser
   - No build process or dependencies required!
   - Works with any modern browser (Chrome, Firefox, Safari, Edge)

3. **Optional: Use a Local Server**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```
   Then visit `http://localhost:8000`

## 📱 How to Use

### Getting Started
1. **Earn Coins**: Click the "Get Virtual Coins" button in the banner to add coins to your balance
2. **Browse Players**: Scroll through the available players in the grid layout
3. **Select Players**: Click "Choose Player" on any player card you want to add to your team
4. **Manage Team**: Switch to "Selected" view to see your team and remove players if needed
5. **Subscribe**: Enter your email in the newsletter section to subscribe for updates

### Building Your Team
- You can select up to **6 players** for your team
- Each player has a different bidding price
- Make sure you have enough coins before selecting a player
- You can remove players to get a coin refund and try different combinations

### Tips
- Start by getting virtual coins multiple times to build a good budget
- Check each player's role and stats before selecting
- Balance your team with different player types (batsmen, bowlers, all-rounders)
- Use the "Add More Player" button to easily switch between views

## 🎯 Features Breakdown

| Feature | Status | Description |
|---------|--------|-------------|
| Responsive Navbar | ✅ | Sticky navbar with logo, links, and coin display |
| Interactive Banner | ✅ | Eye-catching banner with virtual coins button |
| Player Data | ✅ | 15 players with detailed information |
| Player Cards | ✅ | Beautiful cards with images and stats |
| Coin Management | ✅ | Earn, spend, and refund system |
| Player Selection | ✅ | Click to add players with validation |
| Duplicate Prevention | ✅ | Can't select the same player twice |
| Maximum Limit | ✅ | 6-player team limit enforced |
| Budget Validation | ✅ | Check sufficient coins before purchase |
| Selected View | ✅ | Dedicated section for selected players |
| Player Removal | ✅ | Remove players with coin refund |
| Toggle Views | ✅ | Switch between available and selected |
| Toast Notifications | ✅ | Beautiful alerts using Toastify.js |
| Newsletter | ✅ | Email subscription with LocalStorage |
| Keyboard Shortcuts | ✅ | Quick navigation with keyboard |
| Smooth Animations | ✅ | Fade, slide, and hover effects |
| Mobile Responsive | ✅ | Works on all device sizes |

## 🌟 Highlights

### What Makes This Special?

1. **No Framework Needed**: Pure vanilla JavaScript - no React, Vue, or Angular required
2. **Zero Build Process**: Just open and run - no npm, webpack, or compilation
3. **Lightweight**: Fast loading and excellent performance
4. **Modern ES6+**: Uses latest JavaScript features (async/await, arrow functions, destructuring)
5. **Clean Code**: Well-organized, commented, and maintainable
6. **Great UX**: Smooth animations, instant feedback, and intuitive interface
7. **Fully Featured**: All requirements and bonus challenges completed
8. **Production Ready**: Proper error handling and edge case management

## 🐛 Error Handling

The application includes comprehensive error handling:
- Player data loading failures
- Image loading fallbacks (placeholder images)
- Form validation
- LocalStorage availability checks
- Keyboard shortcut conflicts prevention

## 🔄 Future Enhancements

Possible improvements for future versions:
- Player search and filter functionality
- Team comparison and analytics
- Save multiple teams
- Player performance stats
- Dark mode toggle
- Share team on social media
- Player trading system
- Multiplayer mode

## 📄 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 👨‍💻 Developer Notes

### Code Organization
- **Separation of Concerns**: HTML (structure), CSS (presentation), JS (behavior)
- **Modular Functions**: Each function has a single responsibility
- **Event-Driven**: Uses event listeners for all interactions
- **State Management**: Centralized state with clear update functions
- **Async Operations**: Proper handling of data fetching

### Best Practices Used
- Semantic HTML5 elements
- CSS custom properties (variables)
- Mobile-first responsive design
- Accessibility considerations
- Performance optimization
- LocalStorage for persistence
- Error boundaries and fallbacks

## 📸 Screenshots

### Available Players View
Browse through all available players with detailed stats and pricing.

### Selected Players View
Manage your selected team with easy removal options.

## 🤝 Contributing

This is an assignment project, but suggestions and improvements are welcome!

## 📝 License

This project is created for educational purposes as part of Programming Hero Assignment 07. This is an educational web development project for learning purposes and is not affiliated with any commercial fantasy sports platform.

## 🙏 Acknowledgments

- Player images from Cricket World
- Font Awesome for icons
- Toastify.js for notifications
- Programming Hero for the assignment guidelines

---

## 📞 Support

If you encounter any issues or have questions:
1. Check the browser console for error messages
2. Ensure all files are in the correct directory structure
3. Verify that JavaScript is enabled in your browser
4. Try clearing your browser cache and LocalStorage

---

**Made with ❤️ for cricket fans and programming enthusiasts**

**Happy Team Building! 🏏**
