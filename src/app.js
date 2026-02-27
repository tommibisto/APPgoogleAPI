let map;
let marker;

// Inizializza la mappa
function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    zoom: 13,
    center: { lat: 0, lng: 0 },
  });

  // Mostra la posizione normale
  getCurrentLocation();

  document.getElementById("go-btn").addEventListener("click", () => {
    const lat = parseFloat(document.getElementById("lat-input").value);
    const lng = parseFloat(document.getElementById("lng-input").value);

    if (!isNaN(lat) && !isNaN(lng)) {
      updateMap(lat, lng);
    } else {
      alert("Inserisci coordinate valide!");
    }
  });
}

// Ottieni la posizione attuale
function getCurrentLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        updateMap(lat, lng, "Posizione attuale");
      },
      (error) => {
        alert("Errore nel geolocalizzare: " + error.message);
      }
    );
  } else {
    alert("Geolocalizzazione non supportata dal browser!");
  }
}

// Aggiorna la mappa
function updateMap(lat, lng, title = "Coordinate") {
  const pos = { lat: lat, lng: lng };
  map.setCenter(pos);

  if (marker) {
    marker.setMap(null);
  }

  marker = new google.maps.Marker({
    position: pos,
    map: map,
    title: title,
  });
}