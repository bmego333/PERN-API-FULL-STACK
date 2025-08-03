// Connect to Postgres using the node-postgres package'

const POOL = require('pg').Pool

const pool = new POOL({
    user: 'me',
    host: 'localhost',
    database: 'favLinks',
    password: 'password',
    port: 5432
})

const createLink = (request, response) => {
    // take the data the user passes and insert it into our table
    const name = request.body.name
    const URL = request.body.URL

    pool.query('INSERT INTO links (name, URL) VALUES ($1, $2)', [name, URL], (error, results) =>{
        if(error){
            throw error
        }
        response.status(201).send(`Link added with ID: ${results.insertId}`)
    })

}

const getLinks = (req, res) => {
    //get back all the data currently in the database
    pool.query('SELECT * FROM links ORDER BY id ASC', (error, result) => {
        if (error){
            throw error;
        }
        res.status(200).json(result.rows)
    })
}




module.exports = {
    getLinks,
    createLink
}