import { getList, getImageByID } from "./service/api.js";

const localGalleryImages = [
  { url: "Gallery img/gallery1.webp", caption: "" },
    { url: "Gallery img/gallery2.webp", caption: "" },
    { url: "Gallery img/gallery3.webp", caption: "" },
    { url: "Gallery img/gallery4.webp", caption: "" },
    { url: "Gallery img/gallery5.webp", caption: "" },
    { url: "Gallery img/gallery6.webp", caption: "" },
    { url: "Gallery img/gallery7.webp", caption: "" },
    { url: "Gallery img/gallery8.webp", caption: "" },
    { url: "Gallery img/gallery9.webp", caption: "" }
  // Add more fallback images
];

async function initializeGallery() {
  const g = [];
  const gImages = await getList("gallery");

  const allP = gImages.map(x => {
    return getImageByID(x.values.image, "gallery").then(r => {
      x.values.image = r
      return x
    })
  });

  const gallery = await Promise.all(allP);
  displayGalleryImages(gallery);
  // try {
  //   await getBearerToken();
  //   const apiImages = await getGalleryImagesFromAPI();
    
  //   if (apiImages && apiImages.length > 0) {
  //     displayGalleryImages(apiImages.map(img => ({
  //       url: 'https://corteza.duvitra.com/' + img.url,
  //       caption: img.caption || ""
  //     })));
  //   } else {
  //     displayGalleryImages(localGalleryImages);
  //   }
  // } catch (error) {
  //   console.error("Using local gallery due to error:", error);
  //   displayGalleryImages(localGalleryImages);
  // }
}

// Modified display function to accept images parameter
function displayGalleryImages(images) {
  const galleryDiv = document.querySelector("#galleryDiv");
  let innerHTML = "";
  
  images.forEach((img, i) => {
    innerHTML += `
      <div class="gallery-item" data-aos="fade-up">
        <label for="img-modal-${i}">
          <img src="${img.values.image}" alt="Gallery Image" />
          <div class="caption">${img.values.caption}</div>
        </label>
      </div>
      <input type="checkbox" id="img-modal-${i}" class="modal-toggle" />
      <div class="modal-box">
        <label for="img-modal-${i}" class="overlay"></label>
        <div class="modal-content-box">
          <label for="img-modal-${i}" class="close-btn">&times;</label>
          <img src="${img.values.image}" alt="Popup Image" />
          <p class="modal-caption">${img.values.caption}</p>
        </div>
      </div>
    `;
  });
  
  galleryDiv.innerHTML = innerHTML;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeGallery);