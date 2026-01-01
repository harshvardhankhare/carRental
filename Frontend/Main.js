document.addEventListener("DOMContentLoaded", () => {
  fetchCars();
});

function fetchCars() {
  fetch("http://localhost:8080/car/get")
    .then((response) => response.json())
    .then((data) => {
      renderCars(data);
      setupFilters(data);
    })
    .catch((error) => {
      console.error("Error fetching cars:", error);
    });
}

function setupFilters(allCars) {
  // Set up search functionality
  document.getElementById("searchBtn").addEventListener("click", () => {
    filterCars(allCars);
  });

  document.getElementById("searchInput").addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      filterCars(allCars);
    }
  });

  // Set up filter change events
  document.getElementById("brandFilter").addEventListener("change", () => {
    filterCars(allCars);
  });

  document.getElementById("priceFilter").addEventListener("change", () => {
    filterCars(allCars);
  });

  document.getElementById("yearFilter").addEventListener("change", () => {
    filterCars(allCars);
  });

  // Set up sort functionality
  document.getElementById("sortSelect").addEventListener("change", () => {
    filterCars(allCars);
  });
}

function filterCars(allCars) {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const selectedBrand = document.getElementById("brandFilter").value;
  const selectedPrice = document.getElementById("priceFilter").value;
  const selectedYear = document.getElementById("yearFilter").value;
  const sortOption = document.getElementById("sortSelect").value;

  let filteredCars = allCars.filter((car) => {
    // Search filter
    const matchesSearch =
      searchTerm === "" ||
      car.carName.toLowerCase().includes(searchTerm) ||
      car.carBrand.toLowerCase().includes(searchTerm);

    // Brand filter
    const matchesBrand =
      selectedBrand === "all" || car.carBrand === selectedBrand;

    // Price filter
    let matchesPrice = true;
    if (selectedPrice !== "all") {
      const price = parseInt(car.carPrice);
      if (selectedPrice === "0-50000") matchesPrice = price < 50000;
      else if (selectedPrice === "50000-100000")
        matchesPrice = price >= 50000 && price <= 100000;
      else if (selectedPrice === "100000-200000")
        matchesPrice = price >= 100000 && price <= 200000;
      else if (selectedPrice === "200000+") matchesPrice = price > 200000;
    }

    // Year filter
    let matchesYear = true;
    if (selectedYear !== "all") {
      const year = parseInt(car.manufactureYear);
      const filterYear = parseInt(selectedYear);
      matchesYear = year >= filterYear;
    }

    return matchesSearch && matchesBrand && matchesPrice && matchesYear;
  });

  // Sort the filtered cars
  filteredCars.sort((a, b) => {
    switch (sortOption) {
      case "price_asc":
        return parseInt(a.carPrice) - parseInt(b.carPrice);
      case "price_desc":
        return parseInt(b.carPrice) - parseInt(a.carPrice);
      case "year_desc":
        return parseInt(b.manufactureYear) - parseInt(a.manufactureYear);
      case "year_asc":
        return parseInt(a.manufactureYear) - parseInt(b.manufactureYear);
      case "name_asc":
        return a.carName.localeCompare(b.carName);
      case "name_desc":
        return b.carName.localeCompare(a.carName);
      default:
        return 0;
    }
  });

  renderCars(filteredCars);
}

function renderCars(data) {
  const carListDiv = document.getElementById("carList");

  // Update results count
  document.getElementById("resultsCount").textContent = `Showing ${
    data.length
  } car${data.length !== 1 ? "s" : ""}`;

  if (data.length === 0) {
    carListDiv.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-car"></i>
                        <h3>No cars found</h3>
                        <p>Try adjusting your search or filters to find what you're looking for.</p>
                    </div>
                `;
    return;
  }

  carListDiv.innerHTML = "";

  data.forEach((element) => {
    const cardiv = document.createElement("div");
    cardiv.className = "car-card";

    // Determine badge based on car age
    const currentYear = new Date().getFullYear();
    const carYear = parseInt(element.manufactureYear);
    const carAge = currentYear - carYear;

    let badgeText = "Available";
    if (carAge <= 1) badgeText = "New";
    else if (carAge <= 3) badgeText = "Recent";

    cardiv.innerHTML = `
                    <div class="car-img-container">
                        <img src="${element.img}" alt="${
      element.carName
    }" class="car-img">
                        <div class="car-badge">${badgeText}</div>
                    </div>
                    
                    <div class="car-content">
                        <div class="car-brand">${element.carBrand}</div>
                        <h2 class="car-name">${element.carName}</h2>
                        
                        <div class="car-details">
                            <div class="car-detail">
                                <i class="fas fa-calendar-alt"></i>
                                <span>${element.manufactureYear}</span>
                            </div>
                            <div class="car-detail">
                                <i class="fas fa-gas-pump"></i>
                                <span>${element.fuelType || "Petrol"}</span>
                            </div>
                            <div class="car-detail">
                                <i class="fas fa-users"></i>
                                <span>${element.seats || 5} Seats</span>
                            </div>
                            <div class="car-detail">
                                <i class="fas fa-cog"></i>
                                <span>${
                                  element.transmission || "Automatic"
                                }</span>
                            </div>
                        </div>
                        
                        <div class="car-price">
                            <div>
                                <div class="price-amount">₹ ${parseInt(
                                  element.carPrice
                                ).toLocaleString()}</div>
                                <div class="price-period">per day</div>
                            </div>
                        </div>
                        
                        <a href="carbook.html?id=${
                          element.id
                        }" class="book-btn">
                            <i class="fas fa-calendar-check"></i> Book Now
                        </a>
                    </div>
                `;

    carListDiv.appendChild(cardiv);
  });
}
