document.addEventListener("DOMContentLoaded", function () {
  const filtersWrapper = document.querySelector(".selected-filters-container");

  document.querySelectorAll("select.select-multiselect").forEach(select => {
    const container = select.closest(".select-container");
    select.style.display = "none";

    const wrapper = document.createElement("div");
    wrapper.className = "custom-multiselect";
    wrapper.textContent = select.dataset.placeholder || "Wybierz...";

    const optionsList = document.createElement("div");
    optionsList.className = "custom-multiselect-options";

    // Tworzymy osobny kontener dla wybranych opcji
    const selectedFiltersContainer = document.createElement("div");
    selectedFiltersContainer.className = "selected-filters";
    selectedFiltersContainer.dataset.source = select.name; // identyfikator źródła
    filtersWrapper?.appendChild(selectedFiltersContainer); // dodajemy do .selected-filters-container

    Array.from(select.options).forEach(option => {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = option.value;
      checkbox.checked = option.selected;

      checkbox.addEventListener("change", () => {
        option.selected = checkbox.checked;
        updateSelectedFilters();
      });

      label.appendChild(checkbox);
      label.appendChild(document.createTextNode(option.text));
      optionsList.appendChild(label);
    });

    wrapper.addEventListener("click", () => {
      optionsList.classList.toggle("active");
    });

    document.addEventListener("click", e => {
      if (!container.contains(e.target)) {
        optionsList.classList.remove("active");
      }
    });

    function updateSelectedFilters() {
      selectedFiltersContainer.innerHTML = "";

      const selectedOptions = Array.from(select.selectedOptions);

      if (selectedOptions.length > 0) {
        // Dodajemy nagłówek filtra
        const filterTitle = document.createElement("div");
        filterTitle.className = "filter-title";
        filterTitle.textContent = select.dataset.placeholder || "Filtr";
        selectedFiltersContainer.appendChild(filterTitle);
      }

      selectedOptions.forEach(opt => {
        const filterTag = document.createElement("div");
        filterTag.className = "filter-tag";
        filterTag.textContent = opt.text;
        filterTag.dataset.value = opt.value;

        filterTag.addEventListener("click", () => {
          // Odznacz w <select>
          opt.selected = false;

          // Odznacz checkbox
          const correspondingCheckbox = optionsList.querySelector(
            `input[type="checkbox"][value="${opt.value}"]`
          );
          if (correspondingCheckbox) {
            correspondingCheckbox.checked = false;
          }

          updateSelectedFilters(); // Odśwież widok
        });

        selectedFiltersContainer.appendChild(filterTag);
      });
    }

    updateSelectedFilters();

    container.appendChild(wrapper);
    container.appendChild(optionsList);
  });
});
