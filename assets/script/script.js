/* Homepage — project hover previews */

const previewImage = document.getElementById("preview-image");
const previewVideo = document.getElementById("preview-video");
const projects = document.querySelectorAll("[data-preview]");

const desktop = window.matchMedia(
    "(min-width: 660px) and (hover: hover)"
);

if (previewImage && previewVideo) {
    projects.forEach(project => {

        project.addEventListener("mouseenter", () => {
            if (!desktop.matches) return;

            const src = project.dataset.preview;
            const isVideo = /\.mp4$/i.test(src);

            if (isVideo) {
                previewImage.classList.remove("visible");

                previewVideo.src = src;
                previewVideo.classList.toggle("video-border", project.dataset.border === "true");
                previewVideo.classList.add("visible");
                previewVideo.play().catch(() => {});
            } else {
                previewVideo.pause();
                previewVideo.classList.remove("visible");

                previewImage.src = src;
                previewImage.classList.add("visible");
            }
        });

        project.addEventListener("mouseleave", () => {
            previewImage.classList.remove("visible");
            previewVideo.classList.remove("visible");
            previewVideo.pause();
        });

    });
}