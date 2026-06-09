const express = require('express')
const cors = require('cors')
const app = express()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 3000

// Middlewere
app.use(cors())
app.use(express.json())


// CRUDoperation
// 3wicTES0qbcZDShM

const uri = "mongodb+srv://CRUDoperation:3wicTES0qbcZDShM@crud-operation.zma1h9w.mongodb.net/?appName=CRUD-Operation";


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


app.get('/', (req, res) => {
    res.send('CRUD Operation Method')
})


async function run () {
    try{
        await client.connect()
        const usersDB = client.db("usersDB");
        const userCollection = usersDB.collection('user')


        // get User
        app.get('/users', async(req, res)=> {
            const cursor = userCollection.find()
            const result = await cursor.toArray()
            res.send(result)
        })


        // see details single user
        app.get('/users/:id', async(req, res) => {
            const id = req.params.id
            const query = {_id: new ObjectId(id)}
            const result = await userCollection.findOne(query)
            res.send(result)
        })

        // Add User
        app.post('/users', async(req, res) =>{
            const newUser = req.body
            const result = await userCollection.insertOne(newUser)
            res.send(result)
        })

        // delete user 
        app.delete('/users/:id', async(req, res) => {
            const id = req.params.id
            const query = {_id: new ObjectId(id)}
            const result = await userCollection.deleteOne(query)
            res.send(result)
        })

        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally{

    }
}

run().catch(console.dir)

app.listen(port, ()=> {
    console.log(`CRUD Operation running on port: ${port}`)
})