# 🌤️ Weather App

A modern, responsive weather application built with React.js that provides real-time weather information for cities worldwide.

## ✨ Features

- **Real-time Weather Data**: Get current weather conditions including temperature, humidity, wind speed, and more
- **City Search**: Search for weather information of any city globally
- **Responsive Design**: Fully responsive layout that works on mobile, tablet, and desktop
- **Weather Icons**: Visual representation of weather conditions with appropriate icons
- **Temperature Units**: Display temperature in Celsius or Fahrenheit
- **Detailed Forecast**: View comprehensive weather details including:
  - Current temperature
  - "Feels like" temperature
  - Humidity percentage
  - Wind speed and direction
  - Atmospheric pressure
  - Sunrise and sunset times

## 🚀 Technologies Used

- **React.js** - Frontend library for building user interfaces
- **Axios** - HTTP client for making API requests
- **CSS3** - Styling and animations
- **Vite** - Fast build tool and development server
- **Weather API** - OpenWeatherMap API for weather data

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Hashir-python/Wheather-APP.git
cd Wheather-APP
```

2. Install dependencies:
```bash
npm install
```

3. Get your API key from [OpenWeatherMap](https://openweathermap.org/api) (it's free!)(for some time)

4. Create a `.env` file in the root directory and add your API key:
```env
VITE_WEATHER_API_KEY=your_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:5173`

## 🎯 How to Use

1. **Search for a City**: Type the name of any city in the search bar
2. **View Weather Details**: The app will display current weather information including temperature, humidity, wind speed, and conditions
3. **Toggle Temperature Units**: Switch between Celsius and Fahrenheit
4. **Explore Additional Details**: Check sunrise/sunset times, atmospheric pressure, and more

## 📁 Project Structure

```
my-app/
├── src/
│   ├── components/
│   │   ├── Home.jsx        # Main weather display component
│   │   └── (other components)
│   ├── App.jsx             # Main application component
│   ├── App.css             # Global styles
│   └── main.jsx            # Application entry point
├── public/
│   └── (static assets)
├── .env                    # Environment variables
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

## 🔧 API Integration

This app uses the OpenWeatherMap API to fetch weather data. The main API endpoints used

## 🎨 Features in Detail

### Search Functionality
- Instant city search with auto-suggestions
- Error handling for invalid city names

### Weather Display
- Dynamic weather icons based on conditions
- Animated transitions between weather states
- Color themes that change based on temperature

### User Experience
- Loading indicators during API calls
- Error messages for failed requests
- Persisted user preferences (theme, units)
- Offline functionality with cached data

## 📱 Screenshots

<img width="1328" height="642" alt="image" src="https://github.com/user-attachments/assets/768d860f-66d9-47d7-8c78-29cc4f68e29b" />



## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing the weather API
- React.js community for awesome documentation
- All contributors and users of this application

## 📞 Contact

Hashir - [GitHub](https://github.com/Hashir-python)

Project Link: [https://github.com/Hashir-python/Wheather-APP](https://github.com/Hashir-python/Wheather-APP)

---

*Made with ❤️ using React.js and OpenWeatherMap API*

---

**Note**: Remember to keep your API key secure and never commit it to version control. Use environment variables as shown in the installation instructions.
