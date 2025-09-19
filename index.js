import express, { response } from "express";
import mongoose from "mongoose";
import { userModel } from "./Model/userSchema.js";
import bcrypt from "bcryptjs";
const app = express();
const port = 5000;
app.use(express.json());

const MONGOSE_URI = `mongodb+srv://learningbase:learningbase@cluster0.5ut0xub.mongodb.net/`;

mongoose
  .connect(MONGOSE_URI)
  .then((res) => {
    console.log("Mongoose Connected");
  })
  .catch((err) => {
    console.log(err);
  });

// app.get("/api/getuser", async (req, res) => {
//   const getData = await userModel.find();

//   res.json({
//     message: "Got User",
//     getData,
//   });
// });

// app.post("/api/createuser", async (req, res) => {
//   const { name, email, password, age } = req.body;

//   if (!name || !email || !password || !age) {
//     res.json({
//       message: "Riquired Field",
//     });
//   }

//   const userObj = {
//     name,
//     email,
//     password,
//     age,
//   };

//   const createUser = await userModel.create(userObj);
// });

// app.put("/api/updateuser", async (req, res) => {
//   const upade = req.body;

//   const id = await userModel.findById();

//   res.json({
//     message: "Updated User",
//   });
// });

// app.delete("/api/deleteuser/:id", async (req, res) => {
//   const params = req.params.id;

//   const deletUSer = await userModel.findByIdAndDelete(params);
//   res.json({
//     message: "Deleted User",
//   });
// });

// app.post("/api/signup", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({
//         message: "User Credential",
//         status: false,
//       });
//     } else {
//       const encryptPass = await bcrypt.hash(password, 10);

//       const userObj = {
//         name,
//         email,
//         password: encryptPass,
//       };

//       const saveData = await userModel.create(userObj);

//       res.status(200).json({
//         message: "Signup",
//       });
//     }
//   } catch (error) {
//     res.json({
//       message: error,
//     });
//   }
// });

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "User Credintial",
        status: false,
      });
    }
    const getEmail = await userModel.findOne({ email });

    if (!getEmail) {
      res.status(404).json({
        message: "Inavaild Credintials",
      });
    }

    const comparePass = await bcrypt.compare(password, getEmail.password);

    if (!comparePass) {
      res.status(404).json({
        message: "Inavaild Credintials",
      });
    }

    res.status(200).json({
      message: "Login",
    });
  } catch (error) {
    res.status(500).json({
      message: error,
    });
  }
});

app.listen(port, () => {
  console.log("Server is live");
});
