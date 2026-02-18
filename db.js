import {connect} from "mongoose";
import dotenv from "dotenv"
import "colors"

dotenv.config();

export default async function connectDatabase() 
{
   try {
    await connect(process.env.MONGODB_URL)
    console.log(`Connection to database successful`.green.bold)
   } catch (error) {
    
    console.log(`Error connecting to database: ${error.message}`.red.bold.underline)
   }
}