document.addEventListener("DOMContentLoaded", function () {

    const documentType = document.getElementById("documentType");
    const documentDate = document.getElementById("documentDate");
    const relevance = document.getElementById("relevance");
    const documentCards = document.querySelectorAll(".document-card");

    function filterDocuments() {

        documentCards.forEach(function (card) {

            const type = card.dataset.type;
            const date = card.dataset.date;
            const level = card.dataset.relevance;

            const typeMatch = documentType.value === "All Documents" || type === documentType.value;
            const dateMatch = documentDate.value === "All Dates" || date === documentDate.value;
            const relevanceMatch = relevance.value === "All" || level === relevance.value;

            card.parentElement.classList.toggle("d-none", !(typeMatch && dateMatch && relevanceMatch));

        });

    }

    if (documentType) {

        documentType.addEventListener("change", filterDocuments);
        documentDate.addEventListener("change", filterDocuments);
        relevance.addEventListener("change", filterDocuments);

    }

    const galleryCategory = document.getElementById("galleryCategory");
    const gallerySearch = document.getElementById("gallerySearch");
    const galleryCards = document.querySelectorAll(".gallery-card");

    function filterGallery() {

        galleryCards.forEach(function (card) {

            const category = card.dataset.category;
            const title = card.dataset.title.toLowerCase();

            const categoryMatch = galleryCategory.value === "All Categories" || category === galleryCategory.value;
            const searchMatch = title.includes(gallerySearch.value.toLowerCase());

            card.parentElement.classList.toggle("d-none", !(categoryMatch && searchMatch));

        });

    }

    if (galleryCategory) {

        galleryCategory.addEventListener("change", filterGallery);
        gallerySearch.addEventListener("input", filterGallery);

    }

});