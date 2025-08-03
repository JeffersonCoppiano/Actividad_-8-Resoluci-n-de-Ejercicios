const inventory = {};

function openModal(modalId) {
    document.getElementById(modalId).style.display = "block";
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

function exportToExcel() {
    const data = Object.keys(inventory).map(id => ({
        Código: id,
        Descripción: inventory[id].description,
        'Stock Real': inventory[id].stockReal,
        'Stock Disponible': inventory[id].stockDisponible,
        'Stock Reservado': inventory[id].stockReservado
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventario");
    XLSX.writeFile(workbook, "inventario.xlsx");
}

function importFromExcel() {
    const fileInput = document.getElementById("importFile");
    const file = fileInput.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: "array" });
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const importedData = XLSX.utils.sheet_to_json(sheet);

            importedData.forEach(item => {
                inventory[item.Código] = {
                    description: item.Descripción,
                    stockReal: item['Stock Real'],
                    stockDisponible: item['Stock Disponible'],
                    stockReservado: item['Stock Reservado']
                };
            });

            alert("Datos importados correctamente");
        };
        reader.readAsArrayBuffer(file);
    } else {
        alert("Por favor, seleccione un archivo");
    }
}

function createQuotation() {
    alert("Falta codificar");
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("newItemForm").addEventListener("submit", function(event) {
        event.preventDefault();
        const itemID = document.getElementById("itemID").value;
        const description = document.getElementById("description").value;
        const stockReal = parseInt(document.getElementById("stockReal").value);
        
        if (inventory[itemID]) {
            inventory[itemID].description = description; // Actualiza la descripción si el artículo ya existe
            inventory[itemID].stockReal += stockReal; // Suma al stock real existente
            inventory[itemID].stockDisponible += stockReal; // Ajusta el stock disponible
            alert("Artículo existente actualizado correctamente");
        } else {
            inventory[itemID] = {
                description,
                stockReal,
                stockDisponible: stockReal,
                stockReservado: 0
            };
            alert("Artículo agregado correctamente");
        }
        this.reset();
        // closeModal('newItemModal'); // No cerrar modal aquí
    });

    document.getElementById("manageItemID").addEventListener("input", function() {
        const query = this.value.toLowerCase();
        const dataList = document.getElementById("manageItemList");
        dataList.innerHTML = "";
        for (const id in inventory) {
            if (id.toLowerCase().includes(query)) {
                const option = document.createElement("option");
                option.value = id;
                dataList.appendChild(option);
            }
        }
    });

    document.getElementById("queryItemID").addEventListener("input", function() {
        const query = this.value.toLowerCase();
        const dataList = document.getElementById("queryItemList");
        dataList.innerHTML = "";
        for (const id in inventory) {
            if (id.toLowerCase().includes(query)) {
                const option = document.createElement("option");
                option.value = id;
                dataList.appendChild(option);
            }
        }
    });

    document.getElementById("manageItemForm").addEventListener("submit", function(event) {
        event.preventDefault();
        const itemID = document.getElementById("manageItemID").value;
        const stockChange = parseInt(document.getElementById("stockChange").value) || 0;
        const reserveStock = parseInt(document.getElementById("reserveStock").value) || 0;
        
        if (inventory[itemID]) {
            inventory[itemID].stockReal += stockChange;
            inventory[itemID].stockDisponible = inventory[itemID].stockReal - inventory[itemID].stockReservado;

            if (reserveStock !== 0) {
                if (reserveStock > 0) {
                    if (inventory[itemID].stockDisponible >= reserveStock) {
                        inventory[itemID].stockReservado += reserveStock;
                        inventory[itemID].stockDisponible -= reserveStock;
                    } else {
                        alert("No hay suficiente stock disponible para reservar");
                    }
                } else if (reserveStock < 0) {
                    const absReserveStock = Math.abs(reserveStock);
                    if (inventory[itemID].stockReservado >= absReserveStock) {
                        inventory[itemID].stockReservado -= absReserveStock;
                        inventory[itemID].stockDisponible += absReserveStock;
                    } else {
                        alert("No hay suficiente stock reservado para liberar");
                    }
                }
            }

            alert("Artículo actualizado correctamente");
        } else {
            alert("El artículo no existe");
        }
        this.reset();
        // closeModal('manageItemModal'); // No cerrar modal aquí
    });

    document.getElementById("queryItemForm").addEventListener("submit", function(event) {
        event.preventDefault();
        const itemID = document.getElementById("queryItemID").value;
        const itemInfo = inventory[itemID];

        if (itemInfo) {
            const infoDiv = document.getElementById("itemInfo");
            infoDiv.innerHTML = `
                <p>Código ID: ${itemID}</p>
                <p>Descripción: ${itemInfo.description}</p>
                <p>Stock Real: ${itemInfo.stockReal}</p>
                <p>Stock Disponible: ${itemInfo.stockDisponible}</p>
                <p>Stock Reservado: ${itemInfo.stockReservado}</p>
            `;
        } else {
            alert("El artículo no existe");
        }
        this.reset();
        // closeModal('queryItemModal'); // No cerrar modal aquí
    });
});
// Agregar efecto de hover a los botones
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('mouseover', () => {
    button.style.transform = 'scale(1.1)';
  });

  button.addEventListener('mouseout', () => {
    button.style.transform = 'scale(1)';
  });
});



