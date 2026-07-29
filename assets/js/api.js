const Api = {

    getToken() {
        return localStorage.getItem("token");
    },

    async post(endpoint, data) {

        const response = await fetch(`${API.BASE_URL}${endpoint}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${this.getToken()}`
            },

            body: JSON.stringify(data)

        });

        return await response.json();

    },

    async get(endpoint) {

        const response = await fetch(`${API.BASE_URL}${endpoint}`, {

            headers: {
                "Authorization": `Bearer ${this.getToken()}`
            }

        });

        return await response.json();

    },


    async delete(endpoint) {

    const response = await fetch(`${API.BASE_URL}${endpoint}`, {

        method: "DELETE",

        headers: {
            "Authorization": `Bearer ${this.getToken()}`
        }

    });

    return await response.json();

},

async put(endpoint, data) {

    const response = await fetch(`${API.BASE_URL}${endpoint}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${this.getToken()}`
        },

        body: JSON.stringify(data)

    });

    return await response.json();

},


async upload(file) {

    const formData = new FormData();

    formData.append("image", file);

    const response = await fetch(
        `${API.BASE_URL}/uploads`,
        {
            method: "POST",

            headers: {
                "Authorization": `Bearer ${this.getToken()}`
            },

            body: formData
        }
    );

    return await response.json();

}


};


