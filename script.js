// this function is the start of our program and is what is activated 
// when the button is clicked
async function fetchWeather(){
    let searchInput = document.getElementById("search").value;  
    const weatherDataSection = document.getElementById("weather-data"); 
    weatherDataSection.style.display = "block"; // this allows fethced data to be seen
    const apiKey = "a05d2857429bf865ab3bbb0dc66b565e"; 
    if (searchInput == "") { // if the input is blank this is what is displayed 
        weatherDataSection.innerHTML = `
        <div>
            <h2>Empty Input!</h2>
            <p>Please try again with a valid <u>city name</u>.</p>
        </div>
        `;
        return; 
    }

    // we use the async and await because the program is allowed to run even if there
    // is no response yet, so the await prevents the associated async from continuing
    // until response data is returned from fetch(). 
    async function getLonAndLat(){
        const countryCode = 1; 
        const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${searchInput.replace(" ", "%20")},${countryCode}&limit=1&appid=${apiKey}`;

        const response = await fetch(geocodeURL); // this fethces our data from the API using the geocodeURL
        if(!response.ok){
            console.log("Bad Response! ", response.status); 
            return; 
        }
        
        // json makes our retrieved data human readable 
        const data = await response.json(); 
        if (data.length == 0) {
            console.log("Something went wrong here.");
            weatherDataSection.innerHTML = `
                <div>
                    <h2>Invalid Input: "${searchInput}"</h2>
                    <p>Please try again with a valid <u>city name</u>.</p>
                </div>
                `;
            return;
        } 
        else {
        return data[0];
        }

    }

    async function getWeatherData(lon, lat) {
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
        const response = await fetch(weatherURL); 
        if (!response.ok){
            console.log("Bad response! ", response.status);
            return;
        }
        const data = await response.json(); 
        // here we are displaying our data we made readable by json() 
        weatherDataSection.style.display = "flex";
        weatherDataSection.innerHTML = `                    
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}" width="100" />
            <div>
            <h2>${data.name}</h2>
            <p><strong>Temperature:</strong> ${Math.round(data.main.temp - 273.15)}°C</p>
            <p><strong>Description:</strong> ${data.weather[0].description}</p>
            </div>
            `
    }

    document.getElementById("search").value = ""; // reset the value of searchInput to empty string
    const geocodeData = await getLonAndLat(); // this gets the lon and lat from getLonAndLat and stores it in geocodeData
    getWeatherData(geocodeData.lon, geocodeData.lat); // invoke getWeatherData with our lon and lat values
}
