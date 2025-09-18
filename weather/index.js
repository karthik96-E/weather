async function getWeather() {
      let city = document.getElementById("city").value;
      let result = document.getElementById("result");

      if (city === "") {
        result.innerHTML = "⚠️ Please enter a city!";
        return;
      }

      try {
        let response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=78887c76d179e15f6feb670c19120235&units=metric`
        );
        let data = await response.json();

        if (data.cod === "404") {
          result.innerHTML = " City not found!";
        } else {
          result.innerHTML = `
             <b>${data.name}, ${data.sys.country}</b><br>
             Temp: ${data.main.temp} °C<br>
             Weather: ${data.weather[0].description}<br>
            Wind: ${data.wind.speed} m/s
          `;
        }
      } catch (error) {
        result.innerHTML = " Error fetching data!";
        console.error(error);
      }
    }