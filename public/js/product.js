const onSubmitHandler = (e) => {
    e.preventDefault();

    const productName = e.target.productName.value;

    const data = {
        productName: productName
    };

    axios.post("/api/products", data)
        .then((res) => {
            console.log("Server Response:", res.data);
        })
        .catch((err) => console.log(err));
};
