const express = require('express')
const app = express()

const products = []


//middleware
app.use(express.json())

//apis

app.get('/api/products', (req,res)=>{
    if (products. length === 0){
        res.status(404).json({"message":"No product found"})

    }
    res.status(200).json(products)
})

app.post('/api/product', (req,res)=>{
    const {name, description, price, size, color, quantity} = req.body

    if (!name || !price){
        console.log(`name and price is required`)
        res.status(400).json({'message':`name and price is required`})
    }
    
    else {
        let id = products.length + 1
        const newProduct = {id, name, description, price, size, color, quantity}
        products.push(newProduct)
        res.status(201).json(newProduct)}
        
})

app.get('/api/product/:id', (req,res)=>{
    const {id} = req.params
    const product = products.find((p)=>    p.id === parseInt(id))

    
    if (product){
        res.status(200).json(product)
    }
    else{
       
        res.status(404).json({'message':`Product with ID number ${id} does not exist`})
        
    }
    
})

app.patch('/api/product/:id', (req,res)=>{
    const {id} = req.params

    const product = products.find((p)=>{ return p.id === parseInt(id)})
    
    if (!product){
      
        res.status(404).json({'message':`Product with ID number ${id} does not exist`})
    }
    else{
        Object.assign(product, req.body)
        res.status(200).json(product)
    }
    
})

app.put('/api/product/:id', (req,res)=>{
    const {id} = req.params

    const product = products.find((p)=>{ return p.id === parseInt(id)})
    
    if (!product){
      
        res.status(404).json({'message':`Product with ID number ${id} does not exist`})
    }
    else{
        Object.assign(product, req.body)
        res.status(200).json(product)
    }
    
})

app.delete('/api/product/:id', (req, res)=>{
    const {id} = req.params
    const productIndex = products.findIndex((p)=> p.id === parseInt(id))
    if ( productIndex  !== -1){
        products.splice(productIndex,1)
        res.status(200).json({"message": `Product with ID number ${id} deleted succesfully`})
    }
    else{
        res.status(404).json({"message": `Product with ID number${id} does not exist`})
    }
   
    
    
})



// running server

const port = 8080

app.listen(port, ()=>{
    console.log(`Server is running on port ${8080}`)
})
