const request=require('postman-request')
const geocode= (address,callback)=>{
    const url=`http://api.positionstack.com/v1/forward?access_key=3bc7a054fa4e8f8dceb37fccb2b642f4&query=+${encodeURIComponent(address)}+&limit=1`

    request({url, json:true },(error,{body})=>{
        if(error){
            callback('Unable to connect to location services',undefined)
        }else if(body.error){
            callback('Unable to find location11.',undefined)
        }else{
            callback(undefined,{
                latitude: body.data[0].latitude,
                longitude: body.data[0].longitude,
                location: body.data[0].name,
                country: body.data[0].country
            })
        }
    })
}

module.exports= geocode