import mongoose from "mongoose";
import colors from "colors"
import dns from "dns"

dns.setServers(["8.8.8.8", "1.1.1.1"]);



const ConnectDB = async () => {
    try {

        const con = await mongoose.connect(process.env.Mongo_URL)
        console.log(`connected to mongoDB ${con.connection.host}`.bgGreen)
        
    } catch (error) {
        console.log(`error in ${error}`.bgRed)
    }
}

export default ConnectDB
