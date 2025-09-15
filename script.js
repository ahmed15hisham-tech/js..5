
async function getWeather(city) {
  try {
    let response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=67b85a5bb0de4f598e5211047251309&q=${city}&days=3`
    );
    let data = await response.json();
    display(data);
  } catch (err) {
    console.log("فيه خطأ:", err);
  }
}
  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];


function display(data) {
  let forecast = data.forecast.forecastday;

   let date1 = new Date(forecast[0].date);
  document.getElementById("day1").textContent = days[date1.getDay()];
  document.getElementById("city").textContent = data.location.name;
  document.getElementById("temp").textContent = `${forecast[0].day.avgtemp_c}°C`;
  document.getElementById("icon").src = "https:" + forecast[0].day.condition.icon;
  document.getElementById("condition").textContent = forecast[0].day.condition.text;

    let date2 = new Date(forecast[1].date);
  document.getElementById("day2").textContent = days[date2.getDay()];
  document.getElementById("maxtemp1").textContent = `${forecast[1].day.maxtemp_c}°C`;
  document.getElementById("mintemp1").textContent = `${forecast[1].day.mintemp_c}°C`;
  document.getElementById("icon1").src = "https:" + forecast[1].day.condition.icon;
  document.getElementById("condition1").textContent = forecast[1].day.condition.text;

  let date3 = new Date(forecast[2].date);
  document.getElementById("day3").textContent = days[date3.getDay()];
  document.getElementById("maxtemp2").textContent = `${forecast[2].day.maxtemp_c}°C`;
  document.getElementById("mintemp2").textContent = `${forecast[2].day.mintemp_c}°C`;
  document.getElementById("icon2").src = "https:" + forecast[2].day.condition.icon;
  document.getElementById("condition2").textContent = forecast[2].day.condition.text;
}

document.getElementById("searchInput").addEventListener("input", function (e) {
  let city = this.value.trim();

  if (city !== "") {
    getWeather(city);
  }else {
    alert(" Please enter your city");
  }
});

document.getElementById("searchBtn").addEventListener("click", function (e) {
  let city = document.getElementById("searchInput").value;

  if (city.trim() !== "") {

    getWeather(city);
  }  else {
    alert(" Please enter your city");
  }
});
getWeather("Cairo");

