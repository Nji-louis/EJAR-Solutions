document.addEventListener("DOMContentLoaded", loadGallery);

async function loadGallery() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/gallery"
        );

        const gallery = await response.json();

        const container =
            document.getElementById("galleryContainer");

        container.innerHTML = "";

        gallery.forEach(item => {

            container.innerHTML += `

            <div class="col-lg-4 col-md-6"
                 data-category="${item.category}">

                <figure class="gallery-card">

                    <button
                        data-lightbox="http://localhost:5000${item.image}">

                        <img
                            src="http://localhost:5000${item.image}"
                            alt="${item.title}">

                    </button>

                    <figcaption>

                        ${item.title}

                    </figcaption>

                </figure>

            </div>

            `;

        });

    }

    catch (error) {

        console.error(error);

    }

}