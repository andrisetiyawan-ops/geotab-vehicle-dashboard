const vehicles = [
    {
        name: "BYD M6 001",
        vin: "BYD123456",
        serial: "GO9-001"
    },

    {
        name: "JAC T9 001",
        vin: "JAC987654",
        serial: "GO9-002"
    },

    {
        name: "Chery J6 001",
        vin: "CHERY55555",
        serial: "GO9-003"
    }
];

document
    .getElementById("loadBtn")
    .addEventListener("click", loadVehicles);

function loadVehicles() {

    const table =
        document.getElementById("vehicleTable");

    let html = `
        <tr>
            <th>Vehicle Name</th>
            <th>VIN</th>
            <th>Serial Number</th>
        </tr>
    `;

    vehicles.forEach(vehicle => {

        html += `
            <tr>
                <td>${vehicle.name}</td>
                <td>${vehicle.vin}</td>
                <td>${vehicle.serial}</td>
            </tr>
        `;

    });

    table.innerHTML = html;

    document.getElementById("totalVehicle")
        .innerText =
        "Total Vehicle: " + vehicles.length;

}