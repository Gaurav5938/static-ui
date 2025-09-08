fetch("https://dummyjson.com/products")
    .then(response => {
        return response.json();
    }).then(data => {
        console.log(data, 'data');


        let box1 = document.querySelector("#box1");

        let product = data.products.map((product) => {

            console.log("Title:", product.title)
            console.log("Description:", product.description)
            console.log("Category:", product.category)

            return `<div class="box5"><p><strong>Title:</strong>${product.title}</p>
            <p><strong>Description:</strong>${product.description}</p>
            <p><strong>Category:</strong>${product.category}</p>
            </div>`;
        });

        box1.innerHTML = product.join("");
    })

    .catch(error => {
        console.log(error);
    });




