const express = require("express");
const app = express();
app.use(express.json());

const items = [
    {
        id: 1,
        title: "Samsung Galaxy S25",
        description: "Samsung Galaxy S25 is a flagship smartphone with cutting-edge features.",
        price: 90000
    },
    {
        id: 2,
        title: "Apple iPhone 16 pro",
        description: "Apple iPhone 16 pro is a premium smartphone with advanced technology.",
        price: 120000
    }
];

const categories = [
    { id: 1, name: "Smartphones" },
    { id: 2, name: "Accessories" }
];

const discounts = [
    { id: 1, itemId: 1, discount: 10 },
    { id: 2, itemId: 2, discount: 15 }
];

app.get('/items', (request, response) => {
    response.json({
        status: 200,
        message: "Items fetched successfully",
        data: items
    });
});

app.get('/items/details', (request, response) => {
    const itemId = parseInt(request.query.itemId);
    const item = items.find(item => item.id === itemId);
    if (item) {
        response.json({
            status: 200,
            message: "Item details fetched successfully",
            data: item
        });
    } else {
        response.json({
            status: 404,
            message: "Item not found"
        });
    }
});

app.get('/discounts', (request, response) => {
    response.json({
        status: 200,
        message: "Discounts fetched successfully",
        data: discounts
    });
});

app.get('/categories', (request, response) => {
    response.json({
        status: 200,
        message: "Categories fetched successfully",
        data: categories
    });
});

app.post('/address', (request, response) => {
    const { name, address, pincode, city, state, country } = request.body;
    const userAddress = {
        name,
        address,
        pincode,
        city,
        state,
        country
    };
    response.send('Updated address successfully');
});
app.delete('/address', (request, response) => {
    address ={}
    // Here you would typically remove the address from a database
    response.send(`Deleted successfully`)
})
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});