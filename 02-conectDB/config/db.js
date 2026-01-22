const { default: mongoose } = require("mongoose");

const connectDB = async() => {
    try {
        let res = await mongoose.connect("mongodb://localhost:27017/Connect-data")
        if (res) {
            console.log("Connect db");
            
        }
    } catch (error) {
        console.log("errpe tp db",error);
        
    }
} 

module.exports = connectDB