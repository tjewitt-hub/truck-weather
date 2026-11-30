# truck-weather

## Endpoint
https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,is_day,wind_speed_10m,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit

## What I changed using docs
- I added changes to the wind_speed_unit and the timezone=auto
- Before:
    - the wind_speed_unit was set to km/h 
    - the time zone wasn't accurate
- After:
    - the wind speed unit was updated to mp/h
    - the time zone is my accurate time zone according to the coordinates I used


## Live site
https://tjewitt-hub.github.io/truck-weather/