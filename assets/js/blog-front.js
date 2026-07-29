// ========================================
// EJAR SOLUTIONS - BLOG FRONTEND
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    loadBlogs();

});

async function loadBlogs() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/blogs"
        );

        const blogs = await response.json();

        const container =
            document.getElementById("blogContainer");

        container.innerHTML = "";

        blogs
            .filter(blog => blog.status === "published")
            .forEach(blog => {

                const image =
                    `http://localhost:5000${blog.image}`;

                container.innerHTML += `

                <div class="col-lg-4">

                    <article class="blog-card">

                        <img
                            src="${image}"
                            class="img-fluid mb-3"
                            alt="${blog.title}">

                        <span class="division-pill">

                            ${blog.category}

                        </span>

                        <h2>

                            ${blog.title}

                        </h2>

                        <p>

                            ${blog.excerpt}

                        </p>

                        <div class="green-button">

                            <a href="blog/${blog.slug}.html">

                                Read More

                            </a>

                        </div>

                    </article>

                </div>

                `;

            });

    }

    catch (err) {

        console.error(err);

    }

}