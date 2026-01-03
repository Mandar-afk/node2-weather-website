const path=require('path')
const express=require('express')
const hbs=require('hbs')
const geocode=require('./utils/geocode')
const forecast=require('./utils/forecast')

const app=express()

// defined paths for express configs
const publicDir=path.join(__dirname,'../public')
const viewsPath=path.join(__dirname,'../templates/views')
const partialsPath=path.join(__dirname,'../templates/partials')

//setup handlebars amd views engine
app.set('view engine','hbs')
app.set('views',viewsPath)
hbs.registerPartials(partialsPath)

//setup static dir to serve
app.use(express.static(publicDir))


app.get('',(req,res)=>{
    res.render('index',{
        title: 'Weather App',
        name: 'Mandar'
    })
})

app.get('/about',(req,res)=>{
    res.render('about',{
        title: 'About Me',
        name: 'mandar'
    })
})

app.get('/help',(req,res)=>{
    res.render('help',{
        title: 'Help page',
        cr: 'Hi! if you need help pls contact ...',
        name: 'mandar'
    })
})

app.get('/weather',(req,res)=>{
    if(!req.query.address){
        return res.send({
            error: 'no address provided'
        })
    }
    const location=req.query.address
    geocode(location,(error,{latitude, longitude, location, country } = {} )=>{

        if(error){
            return res.send({error})
        }

        forecast(longitude,latitude, (error, {weather, temperature, feelslike}= {}) => {
            if(error){
                return res.send({error})
            }

            res.send({
                Location: location,country,
                weather: weather,
                temp: temperature,
                feelslike: feelslike
            })
        })
    })
})

app.get('/products',(req,res)=>{
    if(!req.query.search){
       return res.send({Error: 'you must provide a search term'})
    }
    console.log(req.query.search)
    res.send({
        products: []
    })


})

app.get('/help/*sp',(req,res)=>{
    res.render('404-page',{
        title: 'bad help',
        name: 'mandar',
        error: 'help not found'
    })
})

app.get('/*hi', (req,res) => {
    res.render('404-page',{
        title: '404 page',
        name: 'mandar',
        error: '404: Page not found gng'
    })
})

app.listen(3000,()=>{
    console.log('Server is up on port 3000')
})