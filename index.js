const express= require("express");
const logger= require("morgan");
const connectToMongoDB= require("./database/connectToDB")
const app=express();
const userRouter= require("./routes/user-router")

const PORT= 3000;


app.use(logger("dev"));
app.use(express.json());
app.use("/api/users", userRouter);

app.listen(PORT, () => {
    console.log(`Server is listening on PORT: ${PORT}.`)
    connectToMongoDB();
});
