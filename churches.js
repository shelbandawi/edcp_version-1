/**
 * Episcopal Diocese of Central Philippines — Churches Directory JS
 */

document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------
  // 1. CHURCH DATABASE
  // -------------------------------------------------------
  const churchesData = {
    "1": {
      name: "Cathedral of the Holy Trinity",
      city: "Quezon City",
      province: "Metro Manila (NCR)",
      tag: "Diocesan Cathedral Seat",
      photo: "hero1.png",
      address: "275 E. Rodriguez Sr. Ave, Cathedral Heights, Quezon City, Metro Manila 1112",
      contact: "(+63 2) 8723-0441 / 8723-0442",
      email: "holytrinity.cathedral@edcp.ph",
      priest: "The Very Rev. Canon Jose M. Santos",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.5284381734796!2d121.02641031484024!3d14.625909989785863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b7a151555555%3A0x6b8f36c5357871b!2sCathedral%20Heights!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Cathedral+of+the+Holy+Trinity+Quezon+City"
    },
    "2": {
      name: "Cathedral of the Resurrection",
      city: "Iloilo City",
      province: "Iloilo",
      tag: "Visayas Cathedral Center",
      photo: "hero3.png",
      address: "Cathedral Complex, Gen. Luna St., Iloilo City Proper, Iloilo City, Iloilo 5000",
      contact: "(+63 33) 337-1290 / 337-4581",
      email: "resurrection.cathedral@edcp.ph",
      priest: "The Very Rev. Archdeacon Ramon L. Dela Cruz",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.472839218204!2d122.56210331480112!3d10.697849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33aee52fc5555555%3A0x5e8f36c5357871b!2sGeneral%20Luna%20St%2C%20Iloilo%20City!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Cathedral+of+the+Resurrection+Iloilo+City"
    },
    "3": {
      name: "Church of the Holy Spirit",
      city: "Roxas City",
      province: "Capiz",
      tag: "Parish Church",
      photo: "hero2.png",
      address: "Arnaldo Boulevard, Roxas City, Capiz 5800",
      contact: "(+63 36) 621-0842",
      email: "holyspirit.roxas@edcp.ph",
      priest: "The Rev. Fr. Gabriel V. Alvarez",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3905.74839218204!2d122.75210331480112!3d11.587849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a5e52fc5555555%3A0x5e8f36c5357871b!2sArnaldo%20Blvd%2C%20Roxas%20City!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Arnaldo+Blvd+Roxas+City+Capiz"
    },
    "4": {
      name: "St. Michael and All Angels Parish",
      city: "Kalibo",
      province: "Aklan",
      tag: "Parish Church",
      photo: "gallery_worship.png",
      address: "Mabini Street, Poblacion, Kalibo, Aklan 5600",
      contact: "(+63 36) 268-3190",
      email: "stmichael.kalibo@edcp.ph",
      priest: "The Rev. Fr. Emmanuel R. Reyes",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3902.74839218204!2d122.36210331480112!3d11.707849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a5952fc5555555%3A0x5e8f36c5357871b!2sMabini%20St%2C%20Kalibo%2C%20Aklan!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Mabini+St+Kalibo+Aklan"
    },
    "5": {
      name: "St. Stephen's Parish",
      city: "Manila",
      province: "Metro Manila (NCR)",
      tag: "Parish Church",
      photo: "hero4.png",
      address: "1227 Guillermo Masangkay St, Tondo, Manila, Metro Manila 1003",
      contact: "(+63 2) 8254-6143",
      email: "ststephen.manila@edcp.ph",
      priest: "The Rev. Canon Peter C. Chen",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.74839218204!2d120.97610331480112!3d14.607849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ca2fc5555555%3A0x5e8f36c5357871b!2sMasangkay%20St%2C%20Manila!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Masangkay+St+Tondo+Manila"
    },
    "6": {
      name: "Epiphany Parish Church",
      city: "San Jose de Buenavista",
      province: "Antique",
      tag: "Parish Church",
      photo: "hero5.png",
      address: "Executive Avenue, San Jose de Buenavista, Antique 5700",
      contact: "(+63 36) 540-9120",
      email: "epiphany.antique@edcp.ph",
      priest: "The Rev. Fr. Arthur S. Villanueva",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.74839218204!2d121.93210331480112!3d10.747849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33aef52fc5555555%3A0x5e8f36c5357871b!2sSan%20Jose%20de%20Buenavista%2C%20Antique!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=San+Jose+de+Buenavista+Antique"
    },
    "7": {
      name: "Church of the Good Shepherd",
      city: "Bacolod City",
      province: "Negros Occidental",
      tag: "Parish Church",
      photo: "gallery_convention.png",
      address: "Lacson Street, Bacolod City, Negros Occidental 6100",
      contact: "(+63 34) 434-2105",
      email: "goodshepherd.bacolod@edcp.ph",
      priest: "The Rev. Fr. David K. Tan",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.74839218204!2d122.95210331480112!3d10.677849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33aed52fc5555555%3A0x5e8f36c5357871b!2sLacson%20St%2C%20Bacolod%2C%20Negros%20Occidental!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Lacson+St+Bacolod+City"
    },
    "8": {
      name: "St. Paul’s Episcopal Mission",
      city: "Malolos City",
      province: "Bulacan",
      tag: "Mission Station",
      photo: "gallery_outreach.png",
      address: "McArthur Highway, Guinhawa, Malolos City, Bulacan 3000",
      contact: "(+63 44) 791-3480",
      email: "stpaul.malolos@edcp.ph",
      priest: "The Rev. Fr. Christopher L. Ramos",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3855.74839218204!2d120.81210331480112!3d14.857849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396552fc5555555%3A0x5e8f36c5357871b!2sMcArthur%20Hwy%2C%20Malolos%2C%20Bulacan!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=McArthur+Hwy+Malolos+Bulacan"
    },
    "9": {
      name: "Grace Episcopal Parish",
      city: "San Fernando",
      province: "Pampanga",
      tag: "Parish Church",
      photo: "gallery_youth.png",
      address: "Olongapo-Gapan Road, Dolores, City of San Fernando, Pampanga 2000",
      contact: "(+63 45) 961-4210",
      email: "grace.sanfernando@edcp.ph",
      priest: "The Rev. Fr. Michael B. Castro",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3852.74839218204!2d120.68210331480112!3d15.037849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f52fc5555555%3A0x5e8f36c5357871b!2sSan%20Fernando%2C%20Pampanga!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=San+Fernando+Pampanga"
    },
    "10": {
      name: "Church of the Holy Apostles",
      city: "Makati City",
      province: "Metro Manila (NCR)",
      tag: "Parish Church",
      photo: "bishop_hero.png",
      address: "EDSA cor. Guadalupe Nuevo, Makati City, Metro Manila 1212",
      contact: "(+63 2) 8882-1940",
      email: "holyapostles.makati@edcp.ph",
      priest: "The Rev. Fr. Benjamin S. Cruz",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.24839218204!2d121.04210331480112!3d14.567849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c82fc5555555%3A0x5e8f36c5357871b!2sGuadalupe%20Nuevo%2C%20Makati!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Guadalupe+Nuevo+Makati"
    },
    "11": {
      name: "St. Jude Episcopal Mission",
      city: "Antipolo City",
      province: "Rizal",
      tag: "Mission Station",
      photo: "hero1.png",
      address: "Sumulong Highway, Antipolo City, Rizal 1870",
      contact: "(+63 2) 8696-3102",
      email: "stjude.antipolo@edcp.ph",
      priest: "The Rev. Fr. Rolando M. Santos",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.84839218204!2d121.17210331480112!3d14.587849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c62fc5555555%3A0x5e8f36c5357871b!2sSumulong%20Hwy%2C%20Antipolo!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Sumulong+Hwy+Antipolo+Rizal"
    },
    "12": {
      name: "Church of the Good Shepherd",
      city: "Taytay",
      province: "Rizal",
      tag: "Parish Church",
      photo: "hero2.png",
      address: "Manila East Road, Taytay, Rizal 1920",
      contact: "(+63 2) 8658-4190",
      email: "goodshepherd.taytay@edcp.ph",
      priest: "The Rev. Fr. Anthony L. Mendoza",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.14839218204!2d121.13210331480112!3d14.567849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c52fc5555555%3A0x5e8f36c5357871b!2sTaytay%2C%20Rizal!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Taytay+Rizal"
    },
    "13": {
      name: "St. Peter's Episcopal Mission",
      city: "Puerto Princesa City",
      province: "Palawan",
      tag: "Mission Station",
      photo: "hero3.png",
      address: "Rizal Avenue, Puerto Princesa City, Palawan 5300",
      contact: "(+63 48) 433-2190",
      email: "stpeter.puertoprincesa@edcp.ph",
      priest: "The Rev. Fr. Daniel T. Gomez",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.74839218204!2d118.73210331480112!3d9.747849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33b5652fc5555555%3A0x5e8f36c5357871b!2sPuerto%20Princesa%2C%20Palawan!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Puerto+Princesa+Palawan"
    },
    "14": {
      name: "Church of the Resurrection",
      city: "Coron",
      province: "Palawan",
      tag: "Parish Church",
      photo: "hero4.png",
      address: "Real Street, Coron Town Proper, Coron, Palawan 5316",
      contact: "(+63 48) 716-1040",
      email: "resurrection.coron@edcp.ph",
      priest: "The Rev. Fr. Lucas R. Navarro",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.74839218204!2d120.20210331480112!3d11.997849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33ba252fc5555555%3A0x5e8f36c5357871b!2sCoron%2C%20Palawan!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Coron+Palawan"
    },
    "15": {
      name: "Epiphany Episcopal Mission",
      city: "Passi City",
      province: "Iloilo",
      tag: "Mission Station",
      photo: "hero5.png",
      address: "Commonwealth Drive, Passi City, Iloilo 5037",
      contact: "(+63 33) 311-2090",
      email: "epiphany.passi@edcp.ph",
      priest: "The Rev. Fr. Simeon P. Morales",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.74839218204!2d122.64210331480112!3d11.107849992374635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33aeb52fc5555555%3A0x5e8f36c5357871b!2sPassi%20City%2C%20Iloilo!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph",
      mapExternal: "https://maps.google.com/?q=Passi+City+Iloilo"
    }
  };

  // -------------------------------------------------------
  // 2. DOM ELEMENTS
  // -------------------------------------------------------
  const searchInput = document.getElementById('churchSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const provinceFilter = document.getElementById('provinceFilter');
  const cityFilter = document.getElementById('cityFilter');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const resetSearchFallbackBtn = document.getElementById('resetSearchFallbackBtn');
  const churchCountStatus = document.getElementById('churchCountStatus');
  const provinceGroups = document.querySelectorAll('.chu-province-group');
  const churchCards = document.querySelectorAll('.chu-card');
  const noResultsMsg = document.getElementById('noResultsMsg');

  // Modal Elements
  const churchModal = document.getElementById('churchModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalPhoto = document.getElementById('modalPhoto');
  const modalTitle = document.getElementById('modalTitle');
  const modalLocationBadge = document.getElementById('modalLocationBadge');
  const modalAddress = document.getElementById('modalAddress');
  const modalPriest = document.getElementById('modalPriest');
  const modalContact = document.getElementById('modalContact');
  const modalEmail = document.getElementById('modalEmail');
  const modalMapIframe = document.getElementById('modalMapIframe');
  const modalExternalMapBtn = document.getElementById('modalExternalMapBtn');

  // -------------------------------------------------------
  // 3. SEARCH & GROUP FILTERING LOGIC
  // -------------------------------------------------------
  function filterChurches() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const selectedProvince = provinceFilter ? provinceFilter.value : 'all';
    const selectedCity = cityFilter ? cityFilter.value : 'all';

    if (clearSearchBtn) {
      clearSearchBtn.hidden = (query.length === 0);
    }

    let totalVisibleChurches = 0;

    provinceGroups.forEach(group => {
      const cardsInGroup = group.querySelectorAll('.chu-card');
      let visibleInGroup = 0;

      cardsInGroup.forEach(card => {
        const id = card.getAttribute('data-id');
        const data = churchesData[id];

        if (!data) return;

        const matchesSearch = query === '' ||
          data.name.toLowerCase().includes(query) ||
          data.city.toLowerCase().includes(query) ||
          data.province.toLowerCase().includes(query) ||
          data.address.toLowerCase().includes(query) ||
          data.priest.toLowerCase().includes(query);

        const matchesProvince = (selectedProvince === 'all' || data.province === selectedProvince);
        const matchesCity = (selectedCity === 'all' || data.city === selectedCity);

        if (matchesSearch && matchesProvince && matchesCity) {
          card.style.display = '';
          visibleInGroup++;
          totalVisibleChurches++;
        } else {
          card.style.display = 'none';
        }
      });

      // Show/Hide Province Group based on visible churches inside
      if (visibleInGroup > 0) {
        group.style.display = '';
      } else {
        group.style.display = 'none';
      }
    });

    // Update Status Count Text
    if (churchCountStatus) {
      let statusText = `Showing ${totalVisibleChurches} church(es) across provinces`;
      if (selectedProvince !== 'all') statusText = `Showing ${totalVisibleChurches} church(es) in ${selectedProvince}`;
      if (selectedCity !== 'all') statusText += ` (${selectedCity})`;
      if (query) statusText += ` matching "${searchInput.value.trim()}"`;
      churchCountStatus.textContent = statusText;
    }

    // Toggle No Results Message
    if (noResultsMsg) {
      noResultsMsg.hidden = (totalVisibleChurches > 0);
    }
  }

  // Filter Listeners
  if (searchInput) searchInput.addEventListener('input', filterChurches);
  if (provinceFilter) provinceFilter.addEventListener('change', filterChurches);
  if (cityFilter) cityFilter.addEventListener('change', filterChurches);

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterChurches();
    });
  }

  function resetAllFilters() {
    if (searchInput) searchInput.value = '';
    if (provinceFilter) provinceFilter.value = 'all';
    if (cityFilter) cityFilter.value = 'all';
    filterChurches();
  }

  if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAllFilters);
  if (resetSearchFallbackBtn) resetSearchFallbackBtn.addEventListener('click', resetAllFilters);

  // -------------------------------------------------------
  // 4. MODAL LOGIC
  // -------------------------------------------------------
  function openChurchModal(id) {
    const data = churchesData[id];
    if (!data) return;

    modalPhoto.src = data.photo;
    modalPhoto.alt = `${data.name} in ${data.city}`;
    modalTitle.textContent = data.name;
    modalLocationBadge.textContent = `${data.city}, ${data.province}`;
    modalAddress.textContent = data.address;
    modalPriest.textContent = data.priest;
    modalContact.textContent = data.contact;
    modalEmail.textContent = data.email;

    var queryAddress = data.address || (data.name + ', ' + data.city + ', Philippines');
    var encodedLocation = encodeURIComponent(queryAddress);

    modalMapIframe.src = data.mapEmbed || ('https://maps.google.com/maps?q=' + encodedLocation + '&t=&z=15&ie=UTF8&iwloc=&output=embed');
    modalExternalMapBtn.href = data.mapExternal || ('https://maps.google.com/?q=' + encodedLocation);

    churchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }

  function closeChurchModal() {
    churchModal.setAttribute('aria-hidden', 'true');
    modalMapIframe.src = ''; // Clear iframe src to stop video/map loading in background
    document.body.style.overflow = '';
  }

  // Attach card click listeners
  churchCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      openChurchModal(id);
    });
  });

  // Modal Close Listeners
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeChurchModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeChurchModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && churchModal.getAttribute('aria-hidden') === 'false') {
      closeChurchModal();
    }
  });

});
