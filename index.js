//console.log("server connected ");


const express = require("express")
const mongoose = require("mongoose")
const Product = require("./models/product.model.js");
const app = express();
//demo data
// const products = [
//     { id: 1, name: "product1", quantity: 10, price: 100 },
//     { id: 2, name: "product2", quantity: 20, price: 200 },
//     { id: 3, name: "product3", quantity: 30, price: 300 },
// ];

//middleware
// not allow to pass json through our nodejs server bydefault  so add middleware to allow json data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send("hi, from CRUD operation API !!!");
});
app.get('/api/products', async(req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

app.get('/api/products/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const products = await Product.findById(id);
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.post('/api/products', async(req, res) => {
    // console.log(req.body);
    // res.send(req.body);
    try {
        const products = await Product.create(req.body);
        res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }

});


//update product
app.put('/api/products/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        if (!product) {
            return res.status(404).json({ message: "cannot find any product with this ID" });
        }
        const updatedproduct = await Product.findById(id);
        res.status(200).json(updatedproduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//delete product
app.delete('/api/products/:id', async(req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: "cannot find any product with this ID" });
        }
        res.status(200).json({ message: "product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/*
//mongodb+srv://sahebmannaDB:<db_password>@backenddb.3grmwng.mongodb.net/?appName=backendDB

*/


mongoose.connect("mongodb+srv://sahebmannaDB:Saheb%401234@backenddb.3grmwng.mongodb.net/CRUD_App?appName=backendDB")
    .then(() => {
        console.log("connected to database!");

        const PORT = 3000;
        app.listen(PORT, () => {
            console.log(`server running on port http://localhost:${PORT}`);
        });
    }).catch((err) => {
        console.error("connection failed", err);

    });