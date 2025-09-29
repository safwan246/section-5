
import { insertion, finded, usernameFind } from "../services/userServices.js"
import bcrypt from "bcrypt"


export function getregister(req, res) {
  res.render("register", { message: null });

}
export async function postRegister(req, res) {
  try {
    const { username, email, password, repassword, role, status } = req.body;
    console.log('req.bod',req.body);

    const reg = await usernameFind(email)
    if (reg) {
      return res.render("register", { message: "user existing" })
    }

    if (password !== repassword) {
      return res.render("register", { message: "check your both entered passwords are same" })
    }

    await insertion(email, username, password);

    res.redirect("/login")


  } catch (err) {
    console.error(err)
  }



}
export function getlogin(req, res) {
  res.render("login", { message: null });
}


export async function postlogin(req, res) {
  const { username, password } = req.body;

  const store = await usernameFind(username)
  //  console.log(req.body);


  if (!store) {
    return res.send("user not found")
  }
  console.log(store);

  
  const isCorrect = await bcrypt.compare(password, store.password)

  
  req.session.user = {

    name: store.username,
    email: store.email,
    role: store.role
  }

  // console.log(isCorrect);
  


  if (isCorrect) {
    return res.redirect("/home")
  }

  res.send("wrong password")
}




export function homepage(req, res) {
  console.log(req.session);
  
  if (!req.session.user) {
    return res.render("login")
  }
  if (req.session.user.role === 'admin') {
    return res.redirect("/admin")
  }
  if (req.session.user.role === 'user') {
    return res.render("home", {username:req.session.user.name});
  }
  console.log(req.session);
}




  export async function logout(req, res) {
    req.session.destroy(err => {
      if (err) {
        console.log(err)
      }
      console.log("logouted");

      res.redirect("/login");
    })

  }

