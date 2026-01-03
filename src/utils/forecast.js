const request=require('postman-request')
const forecast= (lat,long,callback)=>{

    const url=`https://api.weatherstack.com/current?access_key=7639aaed07ffa623b8a2ea1c23592c73&query=${long},${lat}&units=f`

    request({ url, json: true }, (error,{ body })=> {
        if(error){
            callback('Connect to network',undefined)
        }else if(body.error){
            callback('Unable to find location',undefined)
        }else{
            const data=(body.current)
            callback(undefined,{
                weather: data.weather_descriptions[0],
                temperature: data.temperature,
                feelslike: data.feelslike
            })
            // console.log(`${data.weather_descriptions[0]}- It is ${data.temperature} degrees out. It feels like ${data.feelslike} degrees out.`)
        }
    })
}
module.exports= forecast