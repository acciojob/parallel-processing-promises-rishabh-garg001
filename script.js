const output = document.getElementById("output");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" }
];

function downloadImage(url) {
  return new Promise((resolve, reject) => {

    const img = new Image();

    img.onload = function () {
      resolve(img);
    };

    img.onerror = function () {
      reject(new Error("Failed to load image: " + url));
    };

    img.src = url;
  });
}

function downloadImages() {

  loading.style.display = "block";
  error.innerHTML = "";
  output.innerHTML = "";

  const promises = images.map((image) => {
    return downloadImage(image.url);
  });

  Promise.all(promises)
    .then((downloadedImages) => {

      loading.style.display = "none";

      downloadedImages.forEach((img) => {
        output.appendChild(img);
      });

    })
    .catch((err) => {

      loading.style.display = "none";

      error.innerHTML = err.message;

    });
}

downloadImages();