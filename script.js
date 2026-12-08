// API endpoints are centralized here for easy maintenance.
const API={geo:"https://geocoding-api.open-meteo.com/v1/search",weather:"https://api.open-meteo.com/v1/forecast"};
const form=document.querySelector("#search-form"),input=document.querySelector("#city-input");
const button=document.querySelector("#search-button"),statusEl=document.querySelector("#status");
const content=document.querySelector("#weather-content");
let debounceTimer;
const codes={
0:["Clear sky","☀️"],1:["Mainly clear","🌤️"],2:["Partly cloudy","⛅"],3:["Overcast","☁️"],
45:["Fog","🌫️"],48:["Rime fog","🌫️"],51:["Light drizzle","🌦️"],53:["Drizzle","🌦️"],55:["Heavy drizzle","🌧️"],
56:["Freezing drizzle","🌧️"],57:["Freezing drizzle","🌧️"],61:["Light rain","🌦️"],63:["Rain","🌧️"],65:["Heavy rain","🌧️"],
66:["Freezing rain","🌧️"],67:["Heavy freezing rain","🌧️"],71:["Light snow","🌨️"],73:["Snow","❄️"],75:["Heavy snow","❄️"],
77:["Snow grains","❄️"],80:["Rain showers","🌦️"],81:["Rain showers","🌧️"],82:["Heavy showers","⛈️"],
85:["Snow showers","🌨️"],86:["Heavy snow showers","❄️"],95:["Thunderstorm","⛈️"],96:["Thunderstorm with hail","⛈️"],99:["Thunderstorm with hail","⛈️"]
};
const info=code=>codes[code]||["Weather conditions","🌡️"];
function message(text,type=""){statusEl.textContent=text;statusEl.className=type}
async function getJson(url){const response=await fetch(url);if(!response.ok)throw new Error(`Weather service error (${response.status}). Please try again.`);return response.json()}
async function searchCity(raw){
 const city=raw.trim();
 if(!city){message("Please enter a city name before searching.","error");input.focus();return}
 if(city.length<2){message("Please enter at least 2 characters.","error");input.focus();return}
 button.disabled=true;button.textContent="Searching...";message(`Finding weather for ${city}...`,"loading");
 try{
  const geo=await getJson(`${API.geo}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
  if(!geo.results?.length)throw new Error(`We couldn't find "${city}". Check the spelling or try another city.`);
  const place=geo.results[0];
  const params=new URLSearchParams({latitude:place.latitude,longitude:place.longitude,
   current:"temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
   daily:"weather_code,temperature_2m_max,temperature_2m_min",forecast_days:"5",timezone:"auto"});
  const data=await getJson(`${API.weather}?${params}`);
  renderWeather(place,data);message(`Weather updated for ${place.name}.`);
 }catch(error){message(error.message||"Something went wrong. Please try again.","error")}
 finally{button.disabled=false;button.textContent="Search →"}
}
function renderWeather(place,data){
 const c=data.current,description=info(c.weather_code);
 document.querySelector("#location-name").textContent=[place.name,place.admin1,place.country].filter(Boolean).join(", ");
 document.querySelector("#local-date").textContent=new Intl.DateTimeFormat("en",{weekday:"long",month:"short",day:"numeric",timeZone:data.timezone}).format(new Date(`${c.time}:00`));
 document.querySelector("#current-temp").textContent=Math.round(c.temperature_2m);
 document.querySelector("#current-description").textContent=description[0];
 document.querySelector("#current-icon").textContent=description[1];
 document.querySelector("#feels-like").textContent=`${Math.round(c.apparent_temperature)}°C`;
 document.querySelector("#humidity").textContent=`${c.relative_humidity_2m}%`;
 document.querySelector("#wind").textContent=`${Math.round(c.wind_speed_10m)} km/h`;
 document.querySelector("#metric-feels").textContent=`${Math.round(c.apparent_temperature)}°C`;
 const grid=document.querySelector("#forecast-grid");grid.replaceChildren();
 data.daily.time.forEach((date,i)=>{
  const [label,emoji]=info(data.daily.weather_code[i]),card=document.createElement("article");card.className="day";
  const day=document.createElement("div");day.className="dayname";day.textContent=new Intl.DateTimeFormat("en",{weekday:"short",timeZone:data.timezone}).format(new Date(`${date}T12:00:00`));
  const icon=document.createElement("div");icon.className="dayicon";icon.textContent=emoji;icon.setAttribute("aria-label",label);
  const condition=document.createElement("div");condition.className="condition";condition.textContent=label;
  const temps=document.createElement("div");temps.className="temps";temps.textContent=`${Math.round(data.daily.temperature_2m_max[i])}°`;
  const low=document.createElement("span");low.className="low";low.textContent=`${Math.round(data.daily.temperature_2m_min[i])}°`;
  temps.append(low);card.append(day,icon,condition,temps);grid.append(card);
 });
 content.hidden=false;
}
form.addEventListener("submit",event=>{event.preventDefault();clearTimeout(debounceTimer);searchCity(input.value)});
input.addEventListener("input",()=>{
 clearTimeout(debounceTimer);const value=input.value.trim();
 if(!value){message("Try Chennai, London, or Tokyo.");return}
 debounceTimer=setTimeout(()=>{if(value.length===1)message("Type at least 2 characters to search.");else message("Press Search to fetch the latest weather.")},350);
});
