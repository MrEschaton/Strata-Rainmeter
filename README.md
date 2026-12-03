# STRATA

**A live terrain desktop for [Rainmeter](https://www.rainmeter.net/).** A carved relief wallpaper that behaves like a real landscape: the sun lights it, the weather moves across it, your computer fills its reservoirs, and your calendar becomes a hike across it.

![STRATA in daylight](docs/img/screen_day.jpg)

| Night | Survey mode |
|---|---|
| ![STRATA at night](docs/img/screen_night.jpg) | ![Survey mode](docs/img/screen_survey.jpg) |
| **Sun preview** | **Settings** |
| ![Low morning sun](docs/img/screen_sunpreview.jpg) | ![Settings and storm preview](docs/img/screen_settings.jpg) |

## Features
- **Real light**: terrain shadows ray-cast from a height map for 264 sun positions; the land darkens into night after sunset.
- **Reservoirs**: three basins fill with CPU, GPU and RAM load, climbing the basin walls above 50 %.
- **Network rivers**: download and upload as gold rivers that swell with traffic; each surge travels slowly downstream into its basin.
- **Daily expedition**: your calendar as a hike along one of 14 routes, spaced by travel time, with ladders on steep pitches and open Google Tasks at the trailhead.
- **Weather on the land**: clouds with the real wind, rain/snow only when it's falling, lowland fog, dust, summit lightning. Forecast by Open-Meteo, no API key.
- **Solar chronometer**: sun and moon at their true bearings, sun path with rise/noon/set, moon phase, daylight length; map can be turned to the way your desk faces.
- **Field kit**: system stats, drives, calendar, volume, power, stay-awake timer, weather previews.
- **Survey mode** (Ctrl+Alt+S) and a **sun preview dome** (Field Kit → SIM).

## Install
1. Install Rainmeter 4.5+ (Windows 10/11).
2. Download `STRATA_1.0.rmskin` from [Releases](../../releases/latest) and double-click it.
3. Set your location in `Documents\Rainmeter\Skins\Strata\@Resources\Location.inc`:
   ```ini
   Latitude=47.61
   Longitude=-122.33
   Units=e   ; e = °F + mph, m = °C + km/h, h = °C + mph
   ```
4. Right-click any STRATA skin → **Refresh all**.

Designed for 16:9 screens.

### Optional
- **Calendar trail**: paste your calendar's private iCal link into `Calendar.inc`.
- **Google Tasks**: deploy [`extras/strata_tasks.gs`](extras/strata_tasks.gs) as a Google Apps Script web app (add the Tasks API service; execute as you; anyone with the link) and paste the URL into `Tasks.inc`. Keep that link private.
- **Map heading and layer switches**: Field Kit → CTRL → STRATA.

## Credits
Weather and air quality: [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0). Wallpaper photo: Christian Boragine on Unsplash. Font: MoonGloss Display. Plugins: HotKey, Mouse, DriveList by their authors.

## License
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): share and remix with credit, not for sale.
