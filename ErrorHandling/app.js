import express from 'express'
import { errorHandler } from './middlewares/errorHandler.js';
import AppError from '../BuiltInErrorClass/AppError.js';
import HttpStatus from './configs/httpStatusCode.js';

const app = express();
app.use(express.json());
app.use(errorHandler);
app.get("/", (req, res) => {
  res.json({ message: "Error lab server running" });
});

app.get("/programmer-error", (req, res) => {

  try{
     const user = undefined;

  if(!user){
    throw new AppError("motherfucker not found" ,HttpStatus.NOT_FOUND);
  }

  // This is a bug in YOUR code.
  res.json({
    name: user.name
  });
  }
 catch(err){
  console.log(err.message);
  console.log(err.stack);
  // console.log(err.statusCode)
 }
});

app.get("/user/:id", (req, res) => {
  const users = [
    { id: "1", name: "Ali" },
    { id: "2", name: "Ahmed" }
  ];

  const user = users.find((u) => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  res.json({
    success: true,
    data: user
  });
});

app.listen(4344, () => {
  console.log("Server running on http://localhost:4344");
});