/* =====================================================================
   accommodation.js – the Find Accommodation page
   Reads the search box + filters, then shows only the matching rooms.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("grid");
  const $ = id => document.getElementById(id);

  /* If we arrived from the Home search bar, fill in the boxes */
  const params = new URLSearchParams(location.search);
  if (params.get("q"))    $("fLoc").value  = params.get("q");
  if (params.get("max"))  $("fMax").value  = params.get("max");
  if (params.get("type")) $("fType").value = params.get("type");

  /* Work out which rooms match, then draw them */
  function render() {
    const place   = $("fLoc").value.trim().toLowerCase();
    const maxCost = Number($("fMax").value) || Number($("fRange").value);
    const topType = $("fType").value;
    const types   = checkedValues("rtype");
    const needs   = checkedValues("fac");
    const maxDist = parseFloat($("fDist").value);

    $("rangeVal").textContent = "Up to " + money(Number($("fRange").value));

    const matches = LISTINGS.filter(room =>
      (!place || room.area.toLowerCase().includes(place)) &&
      room.price <= maxCost &&
      (!topType || room.type === topType) &&
      (!types.length || types.includes(room.type)) &&
      needs.every(item => room.facilities.includes(item)) &&
      (isNaN(maxDist) || room.distance <= maxDist)
    );

    $("count").textContent = `${matches.length} room${matches.length === 1 ? "" : "s"} found (sample listings)`;
    grid.innerHTML = matches.length
      ? matches.map(room => roomCard(room)).join("")
      : '<div class="no-results">No rooms match your search. Try clearing some filters.</div>';
  }

  /* Values of all ticked checkboxes with a given name */
  function checkedValues(name) {
    return [...document.querySelectorAll(`input[name=${name}]:checked`)].map(box => box.value);
  }

  /* Re-draw whenever anything changes */
  document.querySelectorAll("#searchTop input, #searchTop select, #filters input")
    .forEach(el => { el.addEventListener("input", render); el.addEventListener("change", render); });
  $("searchTop").addEventListener("submit", e => { e.preventDefault(); render(); });

  /* Keep the slider in step with the "Max price" box */
  $("fMax").addEventListener("input", () => {
    if (Number($("fMax").value)) $("fRange").value = Math.min(Number($("fMax").value), 5000);
  });

  /* Clear filters button */
  $("clear").addEventListener("click", () => {
    $("searchTop").reset();
    $("filters").reset();
    $("fRange").value = 5000;
    render();
  });

  render();
});
