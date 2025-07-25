function formatPriceInput(el) {
    let raw = el.value;

    raw = raw.replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 0x06F0)
        .replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x0660);

    raw = raw.replace(/[^0-9]/g, '');

    if (!raw) {
        el.value = '';
        return;
    }

    el.value = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function addRow() {
    const tbody = document.getElementById('table-body');

    const row = document.createElement('tr');
    row.className = "border-b hover:bg-orange-100 bg-gray-100";

    row.innerHTML = `
    <td class="p-3 px-5"><input type="text" placeholder="نام کالا" class="bg-transparent"></td>
    <td class="p-3 px-5"><input placeholder="قیمت خرید به ریال" class="bg-transparent" oninput="formatPriceInput(this)"></td>
    <td class="p-3 px-5"><input type="text" placeholder="حجم یا تعداد (کل)" class="bg-transparent" oninput="formatPriceInput(this)"></td>
    <td class="p-3 px-5"><input type="text" placeholder="میزان مصرفی" class="bg-transparent" oninput="formatPriceInput(this)"></td>
    <td class="p-3 px-5">
      <button type="button" onclick="deleteRow(this)"
              class="text-sm bg-red-500 hover:bg-red-700 text-white py-1 px-2 rounded">
        حذف
      </button>
    </td>
  
  `;

    tbody.appendChild(row);
}

function deleteRow(btn) {
    const row = btn.closest('tr');
    row.remove();
}


    function calculateCosts() {
    const rows = document.querySelectorAll("#table-body tr");
    const result = [];
    let totalCost = 0;

    let summary = "";

    rows.forEach((row, index) => {
    const inputs = row.querySelectorAll("input");
    const select = row.querySelector("select");

    const name = inputs[0]?.value || `کالا ${index + 1}`;
    const price = parseFloat((inputs[1]?.value || "0").replace(/,/g, ''));
    const total = parseFloat((inputs[2]?.value || "0").replace(/,/g, ''));
    const used = parseFloat((inputs[3]?.value || "0").replace(/,/g, ''));
    const unit = select?.value || "";

    let perUnit = total > 0 ? price / total : 0;
    let cost = perUnit * used;

    // رند به بالا (فقط عدد صحیح نهایی)
    cost = Math.ceil(cost);

    result.push({
    name,
    cost
});

    totalCost += cost;

    summary += `• ${name}: ${cost.toLocaleString('fa-IR')} ریال\n`;
});

    summary += `\n💰 مجموع کل: ${totalCost.toLocaleString('fa-IR')} ریال`;

    alert(summary);
}



