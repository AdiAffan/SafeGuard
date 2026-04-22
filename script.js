// Mobile Navigation
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// Counter Animation
const counters = document.querySelectorAll('.stat-box h2');
const animateCounter = (el) => {
  const target = +el.dataset.target;
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const update = () => {
    current += step;
    if (current < target) {
      el.textContent = Math.ceil(current) + '+';
      requestAnimationFrame(update);
    } else {
      el.textContent = target + '+';
    }
  };
  update();
};
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
});
counters.forEach(c => statsObserver.observe(c));

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Disaster Data
const disasterData = {
  earthquake: {
    title: 'Earthquake Safety',
    desc: 'Earthquakes are sudden, rapid shaking of the ground caused by the breaking and shifting of rock beneath the Earth\'s surface.',
    before: ['Secure heavy furniture to walls', 'Identify safe spots in each room', 'Prepare emergency kit', 'Practice Drop, Cover, Hold On'],
    during: ['DROP to hands and knees', 'Take COVER under sturdy desk', 'HOLD ON until shaking stops', 'Stay away from windows'],
    after: ['Check for injuries', 'Be prepared for aftershocks', 'Inspect home for damage', 'Listen to emergency broadcasts']
  },
  flood: {
    title: 'Flood Safety',
    desc: 'Floods are the most common natural disaster. They can occur due to heavy rainfall, storm surges, or dam failures.',
    before: ['Know your flood risk', 'Elevate electrical systems', 'Prepare sandbags if needed', 'Create evacuation plan'],
    during: ['Move to higher ground immediately', 'Never walk through moving water', 'Avoid driving through flooded roads', 'Turn off utilities if instructed'],
    after: ['Avoid floodwaters (contamination risk)', 'Document damage with photos', 'Clean and disinfect everything', 'Watch for structural damage']
  },
  fire: {
    title: 'Fire Safety',
    desc: 'Fires can spread rapidly and cause devastating damage. Quick response and prevention are key.',
    before: ['Install smoke detectors', 'Keep fire extinguishers handy', 'Plan escape routes', 'Clear flammable materials'],
    during: ['Get out fast, stay low', 'Feel doors before opening', 'Stop, Drop, Roll if on fire', 'Call fire services'],
    after: ['Do not re-enter burning building', 'Seek medical attention', 'Contact insurance', 'Document losses']
  },
  hurricane: {
    title: 'Hurricane Safety',
    desc: 'Hurricanes are massive tropical storms with devastating winds, rain, and storm surges.',
    before: ['Board up windows', 'Stock supplies for 7 days', 'Know evacuation routes', 'Charge all devices'],
    during: ['Stay indoors away from windows', 'Shelter in interior room', 'Beware the eye (calm is temporary)', 'Listen to weather alerts'],
    after: ['Avoid downed power lines', 'Check for gas leaks', 'Use generators outdoors only', 'Boil water if needed']
  },
  tornado: {
    title: 'Tornado Safety',
    desc: 'Tornadoes are violently rotating columns of air that can destroy anything in their path.',
    before: ['Know the signs of a tornado', 'Identify safe room (basement)', 'Have weather radio', 'Practice drills'],
    during: ['Go to basement or interior room', 'Cover head and neck', 'Stay away from windows', 'If outside, lie flat in ditch'],
    after: ['Check for injuries', 'Stay out of damaged buildings', 'Watch for hazards', 'Help injured if trained']
  },
  tsunami: {
    title: 'Tsunami Safety',
    desc: 'Tsunamis are massive ocean waves triggered by earthquakes, volcanic eruptions, or landslides.',
    before: ['Know if you\'re in danger zone', 'Plan evacuation route inland/uphill', 'Prepare go-bag', 'Learn warning signs'],
    during: ['Move to high ground immediately', 'Go at least 100 feet above sea level', 'Stay away from coast', 'Do not return until all clear'],
    after: ['Wait for official all-clear', 'Avoid flood water', 'Help injured', 'Check for damage carefully']
  },
  landslide: {
    title: 'Landslide Safety',
    desc: 'Landslides are the rapid movement of rock, soil, and debris down a slope.',
    before: ['Know warning signs', 'Plant ground cover on slopes', 'Build retaining walls', 'Have evacuation plan'],
    during: ['Move away from path immediately', 'If indoors, take cover', 'Listen for unusual sounds', 'Evacuate if ordered'],
    after: ['Stay away from slide area', 'Check for injured', 'Report broken utilities', 'Replant damaged ground']
  },
  volcano: {
    title: 'Volcano Safety',
    desc: 'Volcanic eruptions release lava, ash, toxic gases, and can trigger other disasters.',
    before: ['Know evacuation routes', 'Have protective gear (masks, goggles)', 'Prepare emergency supplies', 'Stay informed'],
    during: ['Follow evacuation orders', 'Protect eyes and lungs', 'Close windows and doors', 'Avoid low-lying areas'],
    after: ['Avoid ash fall if possible', 'Clear ash from roofs', 'Wear masks outdoors', 'Check on neighbors']
  }
};

// Modal
const modal = document.getElementById('disasterModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

document.querySelectorAll('.disaster-card').forEach(card => {
  card.addEventListener('click', () => {
    const type = card.dataset.type;
    const data = disasterData[type];
    modalBody.innerHTML = `
      <h2>${data.title}</h2>
      <p>${data.desc}</p>
      <h4>🛡️ Before</h4>
      <ul>${data.before.map(i => `<li>${i}</li>`).join('')}</ul>
      <h4>⚠️ During</h4>
      <ul>${data.during.map(i => `<li>${i}</li>`).join('')}</ul>
      <h4>✅ After</h4>
      <ul>${data.after.map(i => `<li>${i}</li>`).join('')}</ul>
    `;
    modal.classList.add('active');
  });
});

closeModal.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});

// Toast
const toast = document.getElementById('toast');
function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = 'toast show';
  if (type === 'error') toast.classList.add('error');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// Location
let userLocation = null;
const locationBtn = document.getElementById('getLocationBtn');
const locationInfo = document.getElementById('locationInfo');
const mapContainer = document.getElementById('map');

locationBtn.addEventListener('click', () => {
  if (!navigator.geolocation) {
    showToast('Geolocation is not supported by your browser', 'error');
    return;
  }

  locationInfo.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Fetching location...</p>';
  locationBtn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      userLocation = { lat: latitude, lng: longitude };

      locationInfo.innerHTML = `
        <p><strong>📍 Latitude:</strong> ${latitude.toFixed(6)}</p>
        <p><strong>📍 Longitude:</strong> ${longitude.toFixed(6)}</p>
        <p><strong>🎯 Accuracy:</strong> ±${Math.round(accuracy)} meters</p>
        <p id="addressText"><strong>🏠 Address:</strong> Fetching...</p>
      `;

      // Embed map
      mapContainer.innerHTML = `<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=${longitude-0.01},${latitude-0.01},${longitude+0.01},${latitude+0.01}&layer=mapnik&marker=${latitude},${longitude}" allowfullscreen></iframe>`;

      // Reverse geocode
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await res.json();
        const addressEl = document.getElementById('addressText');
        if (addressEl) addressEl.innerHTML = `<strong>🏠 Address:</strong> ${data.display_name || 'Unknown'}`;
      } catch (err) {
        const addressEl = document.getElementById('addressText');
        if (addressEl) addressEl.innerHTML = `<strong>🏠 Address:</strong> Unable to fetch`;
      }

      showToast('Location fetched successfully!');
      locationBtn.disabled = false;
    },
    (error) => {
      let msg = 'Unable to fetch location';
      if (error.code === 1) msg = 'Location permission denied';
      else if (error.code === 2) msg = 'Location unavailable';
      else if (error.code === 3) msg = 'Location request timed out';
      locationInfo.innerHTML = `<p style="color:red;">❌ ${msg}</p>`;
      showToast(msg, 'error');
      locationBtn.disabled = false;
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
});

// SOS Form
document.getElementById('sosForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const type = document.getElementById('emergencyType').value;
  const desc = document.getElementById('description').value;

  if (!userLocation) {
    showToast('Please fetch your location first!', 'error');
    return;
  }

  // Simulate SOS (in production, send to backend)
  const sosData = {
    name, phone, type, desc,
    location: userLocation,
    timestamp: new Date().toISOString()
  };
  console.log('SOS Data:', sosData);

  showToast(`✅ SOS sent! Help is on the way, ${name}!`);
  e.target.reset();

  // Open tel link for police emergency
  setTimeout(() => {
    if (confirm('Do you want to call emergency services now?')) {
      window.location.href = 'tel:911';
    }
  }, 1500);
});

// Scroll Animation
const sections = document.querySelectorAll('section');
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.style.opacity = '1';
  });
}, { threshold: 0.1 });
sections.forEach(s => {
  s.style.opacity = '0';
  s.style.transition = 'opacity 0.8s';
  scrollObserver.observe(s);
});