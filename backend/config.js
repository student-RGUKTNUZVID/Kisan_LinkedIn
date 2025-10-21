require("dotenv").config();
const MONGO_URL=process.env.MONGO_URL;
const PORT=process.env.PORT;
const JWT_SECRET=process.env.JWT_SECRET;
const ACCOUNT_SID=process.env.ACCOUNT_SID;
const AUTH_TOKEN=process.env.AUTH_TOKEN;
const TWILIO_NUMBER=process.env.TWILIO_NUMBER;

module.exports={
    MONGO_URL,PORT,JWT_SECRET,ACCOUNT_SID,AUTH_TOKEN,TWILIO_NUMBER
}