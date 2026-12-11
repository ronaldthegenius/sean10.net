

document.addEventListener("change", (e) => {
    if (e.target.id === "backgroundPreview_mode_toggle") {
        const previewEl = e.target.closest(".preview.active");
        if (previewEl) {
            previewEl.style.backgroundColor = e.target.value;
        }
    }
});