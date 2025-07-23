const apiKey = "49ce0c76f56303a68880d4abb0a6171f"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox = document.querySelector(".search input")
const searchBtn = document.querySelector(".search button")
const weatherImg = document.querySelector(".weather_logo img")

async function weather(city){
    const response = await fetch(apiUrl+ city +`&appid=${apiKey}`)
    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    else{
        var data = await response.json();

    console.log(data);

    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°c"
    document.querySelector(".city").innerHTML=data.name
    document.querySelector(".humid").innerHTML=data.main.humidity+"%"
    document.querySelector(".speed").innerHTML=data.wind.speed+" km/h"

    if(data.weather[0].main == 'Clouds'){
        weatherImg.src = "images/clouds.png"
    }
    if(data.weather[0].main == 'Drizzle'){
        weatherImg.src = "images/drizzle.png"
    }
    if(data.weather[0].main == 'Clear'){
        weatherImg.src = "images/clear.png"
    }
    if(data.weather[0].main == 'Mist'){
        weatherImg.src = "images/mist.png"
    }
    if(data.weather[0].main == 'Rain'){
        weatherImg.src = "images/rain.png"
    }
    if(data.weather[0].main == 'Snow'){
        weatherImg.src = "images/snow.png"
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
    }
}

searchBtn.addEventListener("click",()=>{
    weather(searchBox.value)
})
