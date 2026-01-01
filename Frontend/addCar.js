document.getElementById("addCarForm")
.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    const carData = {
        carName: document.getElementById("carName").value,
        carBrand: document.getElementById("carBrand").value,
        carPrice: document.getElementById("carPrice").value,
        manufactureYear: document.getElementById("manufactureYear").value,
        img: document.getElementById("img").value
    };

     fetch("http://localhost:8080/car/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(carData)
    })
    .then(res => res.text())
    .then(msg => {
        alert(msg);
        document.getElementById("addCarForm").reset();
    })
    .catch(err => {
        console.error(err);
        alert("Failed to save car");
    });
});
