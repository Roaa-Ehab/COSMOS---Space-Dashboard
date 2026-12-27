var sidebar = document.getElementById("sidebar");
var sidebarToggle = document.getElementById("sidebar-toggle");
var links = document.getElementsByClassName("nav-link");
var sections = document.getElementsByClassName("app-section");

var apodDate = document.getElementById("apod-date");
var apodDateInput = document.getElementById("apod-date-input");
var loadDateBtn = document.getElementById("load-date-btn");
var todayBtn = document.getElementById("today-apod-btn");
var apodContainer = document.getElementById("apod-image-container");
var apodLoading = document.getElementById("apod-loading");
var apodImage = document.getElementById("apod-image");
var apodTitle = document.getElementById("apod-title");
var apodDateDetail = document.getElementById("apod-date-detail");
var apodExplanation = document.getElementById("apod-explanation");
var apodCopyright = document.getElementById("apod-copyright");
var apodDateInfo = document.getElementById("apod-date-info");
var apodMediaType = document.getElementById("apod-media-type");

var launchesCount = document.getElementById("launches-count");
var launchesCountMobile = document.getElementById("launches-count-mobile");
var featuredLaunch = document.getElementById("featured-launch");
var launchesGrid = document.getElementById("launches-grid");

var planetCards = document.getElementsByClassName("planet-card");
var planetImg = document.getElementById("planet-detail-image");
var planetName = document.getElementById("planet-detail-name");
var planetDescription = document.getElementById("planet-detail-description");
var planetDistance = document.getElementById("planet-distance");
var planetRadius = document.getElementById("planet-radius");
var planetMass = document.getElementById("planet-mass");
var planetDensity = document.getElementById("planet-density");
var planetOrbit = document.getElementById("planet-orbital-period");
var planetRotation = document.getElementById("planet-rotation");
var planetMoons = document.getElementById("planet-moons");
var planetGravity = document.getElementById("planet-gravity");
var planetDiscoverer = document.getElementById("planet-discoverer");
var planetDiscoveryDate = document.getElementById("planet-discovery-date");
var planetBodyType = document.getElementById("planet-body-type");
var planetVolume = document.getElementById("planet-volume");
var planetFacts = document.getElementById("planet-facts");
var planetPerihelion = document.getElementById("planet-perihelion");
var planetAphelion = document.getElementById("planet-aphelion");
var planetEccentricity = document.getElementById("planet-eccentricity");
var planetInclination = document.getElementById("planet-inclination");
var planetTilt = document.getElementById("planet-axial-tilt");
var planetTemp = document.getElementById("planet-temp");
var planetEscape = document.getElementById("planet-escape");
var comparisonBody = document.getElementById("planet-comparison-tbody");

var API_KEY = "66ctRTJHMPQpRccT8FJpMJHTJPjhbGQBgCMbHwpm";
var APOD_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";
var LAUNCHES_URL = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";
var PLANETS_URL = "https://solar-system-opendata-proxy.vercel.app/api/planets";

var fullImage = "";
var planets = [];
var AU = 149597870.7;

function showSection(name) {
  for (var i = 0; i < sections.length; i++) {
    if (sections[i].id == name) {
      sections[i].classList.remove("hidden");
    } else {
      sections[i].classList.add("hidden");
    }
  }
  for (var j = 0; j < links.length; j++) {
    if (links[j].getAttribute("data-section") == name) {
      links[j].classList.add("bg-blue-500/10", "text-blue-400");
      links[j].classList.remove("text-slate-300", "hover:bg-slate-800");
    } else {
      links[j].classList.remove("bg-blue-500/10", "text-blue-400");
      links[j].classList.add("text-slate-300", "hover:bg-slate-800");
    }
  }
  sidebar.classList.remove("sidebar-open");
}

for (var i = 0; i < links.length; i++) {
  links[i].onclick = function (event) {
    event.preventDefault();
    showSection(this.getAttribute("data-section"));
  };
}

sidebarToggle.onclick = function () {
  sidebar.classList.toggle("sidebar-open");
};

async function loadPicture(date) {
  apodLoading.classList.remove("hidden");
  apodImage.classList.add("hidden");
  fullImage = "";

  try {
    var url = APOD_URL + "?per_page=1&api_key=" + API_KEY;
    if (date) {
      var shortDate = date.slice(2, 4) + date.slice(5, 7) + date.slice(8, 10);
      url = APOD_URL + "/" + shortDate + "?api_key=" + API_KEY;
    }

    var response = await fetch(url);
    if (!response.ok) throw new Error("Error " + response.status);
    var data = await response.json();
    if (Array.isArray(data)) data = data[0];

    if (data.media_type == "image") {
      fullImage = data.hdurl;
      apodImage.src = data.hdurl;
      apodImage.classList.remove("hidden");
    } else {
      fullImage = data.url;
    }

    apodTitle.innerHTML = data.title;
    apodExplanation.innerHTML = data.explanation;
    apodDate.innerHTML = "Astronomy Picture of the Day - " + data.date;
    apodDateDetail.innerHTML = '<i class="far fa-calendar mr-2"></i>' + data.date;
    apodDateInfo.innerHTML = data.date;
    apodMediaType.innerHTML = data.media_type == "image" ? "Image" : "Video";
    apodCopyright.innerHTML = data.copyright ? "&copy; " + data.copyright : "";
    apodDateInput.value = data.date;
    apodDateInput.nextElementSibling.innerHTML = data.date;
  } catch (error) {
    apodTitle.innerHTML = "Could not load the picture";
    apodExplanation.innerHTML = error.message;
  }

  apodLoading.classList.add("hidden");
}

loadDateBtn.onclick = function () {
  loadPicture(apodDateInput.value);
};

todayBtn.onclick = function () {
  loadPicture();
};

apodDateInput.onchange = function () {
  apodDateInput.nextElementSibling.innerHTML = apodDateInput.value;
};

apodContainer.getElementsByTagName("button")[0].onclick = function () {
  if (fullImage) window.open(fullImage);
};

function getDays(net) {
  var days = Math.ceil((new Date(net) - new Date()) / (1000 * 60 * 60 * 24));
  return Math.max(0, days);
}

function getImage(launch) {
  return '<img src="' + (launch.image.thumbnail_url || launch.image.image_url) + '" class="w-full h-full object-cover">';
}

function getCountry(launch) {
  if (launch.pad.country) return launch.pad.country.name;
  return "N/A";
}

function showFeatured(launch) {
  var title = featuredLaunch.getElementsByTagName("h3")[0];
  var spans = featuredLaunch.getElementsByTagName("span");
  var texts = featuredLaunch.getElementsByTagName("p");

  title.innerHTML = launch.name;
  spans[1].innerHTML = launch.status.abbrev;
  spans[2].innerHTML = launch.launch_service_provider.name;
  spans[3].innerHTML = launch.rocket.configuration.name;
  texts[0].innerHTML = getDays(launch.net);
  texts[3].innerHTML = new Date(launch.net).toDateString();
  texts[5].innerHTML = launch.net.slice(11, 16) + " UTC";
  texts[7].innerHTML = launch.pad.location.name;
  texts[9].innerHTML = getCountry(launch);
  texts[10].innerHTML = launch.mission ? launch.mission.description : "";

  if (launch.image) {
    featuredLaunch.getElementsByClassName("bg-slate-800")[0].innerHTML = getImage(launch);
  }
}

function showCards(launches) {
  var design = launchesGrid.children[0].cloneNode(true);
  launchesGrid.innerHTML = "";

  for (var i = 1; i < launches.length; i++) {
    var launch = launches[i];
    var card = design.cloneNode(true);
    var spans = card.getElementsByTagName("span");

    card.getElementsByTagName("h4")[0].innerHTML = launch.name;
    card.getElementsByTagName("p")[0].lastChild.textContent = " " + launch.launch_service_provider.name;
    spans[0].innerHTML = launch.status.abbrev;
    spans[1].innerHTML = new Date(launch.net).toDateString();
    spans[2].innerHTML = launch.net.slice(11, 16) + " UTC";
    spans[3].innerHTML = launch.rocket.configuration.name;
    spans[4].innerHTML = launch.pad.location.name;


    if (launch.image) {
      card.children[0].children[0].outerHTML = getImage(launch);
    }
    launchesGrid.appendChild(card);
  }
}

async function loadLaunches() {
  try {
    var response = await fetch(LAUNCHES_URL);
    if (!response.ok) throw new Error("Error " + response.status);
    var data = await response.json();

    showFeatured(data.results[0]);
    showCards(data.results);
    launchesCount.innerHTML = data.results.length + " Launches";
    launchesCountMobile.innerHTML = data.results.length;
  } catch (error) {
    console.log("Could not load launches", error);
  }
}

function getMoons(planet) {
  if (planet.moons) return planet.moons.length;
  return 0;
}

function millionKm(km) {
  return (km / 1000000).toFixed(1) + "M km";
}

function showPlanet(index) {
  var planet = planets[index];
  showPlanetInfo(planet);
  showDiscovery(planet);
  showOrbit(planet);
  showFacts(planet);
}

function showPlanetInfo(planet) {
  planetImg.src = "./assets/images/" + planet.englishName.toLowerCase() + ".png";
  planetName.innerHTML = planet.englishName;
  planetDescription.innerHTML = planet.description || "";
  planetDistance.innerHTML = millionKm(planet.semimajorAxis);
  planetRadius.innerHTML = planet.meanRadius + " km";
  planetMass.innerHTML = planet.mass.massValue + " × 10^" + planet.mass.massExponent + " kg";
  planetDensity.innerHTML = planet.density + " g/cm³";
  planetOrbit.innerHTML = planet.sideralOrbit + " days";
  planetRotation.innerHTML = planet.sideralRotation + " hours";
  planetMoons.innerHTML = getMoons(planet);
  planetGravity.innerHTML = planet.gravity + " m/s²";
}

function showDiscovery(planet) {
  planetDiscoverer.innerHTML = planet.discoveredBy || "Known since antiquity";
  planetDiscoveryDate.innerHTML = planet.discoveryDate || "Ancient";
  planetBodyType.innerHTML = planet.bodyType;
  planetVolume.innerHTML = planet.vol.volValue + " × 10^" + planet.vol.volExponent + " km³";
}

function showOrbit(planet) {
  planetPerihelion.innerHTML = millionKm(planet.perihelion);
  planetAphelion.innerHTML = millionKm(planet.aphelion);
  planetEccentricity.innerHTML = planet.eccentricity;
  planetInclination.innerHTML = planet.inclination + "°";
  planetTilt.innerHTML = planet.axialTilt + "°";
  planetTemp.innerHTML = getTemp(planet);
  planetEscape.innerHTML = planet.escape / 1000 + " km/s";
}

function showFacts(planet) {
  var facts = planetFacts.getElementsByTagName("span");
  facts[0].innerHTML = "Moons: " + getMoons(planet);
  facts[1].innerHTML = "Gravity: " + planet.gravity + " m/s²";
  facts[2].innerHTML = "Temperature: " + getTemp(planet);
  facts[3].innerHTML = "Year length: " + planet.sideralOrbit + " days";
}

function getTemp(planet) {
  return Math.round(planet.avgTemp - 273.15) + "°C";
}

function showAllPlanets() {
  var earthMass = planets[2].mass.massValue * Math.pow(10, planets[2].mass.massExponent);

  for (var i = 0; i < planets.length; i++) {
    var planet = planets[i];
    var distance = (planet.semimajorAxis / AU).toFixed(2);
    var mass = planet.mass.massValue * Math.pow(10, planet.mass.massExponent);
    var cells = comparisonBody.rows[i].cells;

    planetCards[i].getElementsByTagName("p")[0].innerHTML = distance + " AU";
    planetCards[i].setAttribute("onclick", "showPlanet(" + i + ")");

    cells[1].innerHTML = distance;
    cells[2].innerHTML = Math.round(planet.meanRadius * 2);
    cells[3].innerHTML = (mass / earthMass).toFixed(3);
    cells[4].innerHTML = planet.sideralOrbit + " days";
    cells[5].innerHTML = getMoons(planet);
  }
}

function compareDistance(a, b) {
  return a.semimajorAxis - b.semimajorAxis;
}

async function loadPlanets() {
  try {
    var response = await fetch(PLANETS_URL);
    if (!response.ok) throw new Error("Error " + response.status);
    var data = await response.json();
    var bodies = data.bodies || data;

    for (var i = 0; i < bodies.length; i++) {
      if (bodies[i].isPlanet) planets.push(bodies[i]);
    }
    planets.sort(compareDistance);

    showAllPlanets();
    showPlanet(2);
  } catch (error) {
    console.log("Could not load planets", error);
  }
}

showSection("today-in-space");
loadPicture();
loadLaunches();
loadPlanets();