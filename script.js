async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "d2b99933c25e528d8b8ab417c0ced0f2";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod != 200) {
            document.getElementById("result").innerHTML = "City not found";
            return;
        }

        const temp = data.main.temp;

        document.getElementById("result").innerHTML = 
            `Temperature: ${temp}°C`;

    } catch (error) {
        document.getElementById("result").innerHTML = "Error fetching data";
    }
}