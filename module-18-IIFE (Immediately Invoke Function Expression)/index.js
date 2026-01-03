/* IIFE */

// Private Fungtion
(function() {
    console.log("Haloo");
})()

const appConfig = (function(){
    const apiKey = '12345';
    const apiURL = 'https://api.com'

    return{
        getApiKey: function(){
            return apiKey
        },
        getApiURL : function(){
            return apiURL
        }
    }
})()

console.log(appConfig.getApiKey());
console.log(appConfig.getApiURL());
