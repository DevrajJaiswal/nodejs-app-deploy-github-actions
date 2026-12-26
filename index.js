import express from 'express';

const app = express();

const PORT = process.env.PORT || 5000

app.get('/', (req, res)=> {
    return res.json({message: 'Hello from the server'});
});

app.get('/check-ci-cd', (req, res)=> {
    return res.json({message: 'Hello! I deployed from the CI/CD server -updated'});
});

app.listen(PORT, () => {
    console.log(`Server is running on Port: ${PORT}`)
})
