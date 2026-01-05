const db = require("../config/db");
const { hashPassword } = require("../utils/hash.utils");

exports.createuser = async (username, email, password) => {
  try {
    const hashPass =await hashPassword(password);
    const sql =
      "INSERT INTO `users` (`user_id`, `username`, `useremail`, `password`, `image`, `usertime`) VALUES (NULL,?,?,?, NULL, current_timestamp());";
    const [result] = await db.execute(sql, [username, email, hashPass]);
    if (result) {
      return result;
    }
    return false;
  } catch (error) {
    console.error("Error in createuser:", error);
    return false;
  }
};

exports.userexists = async (email) => {
  const sql = "SELECT * FROM `users` WHERE `useremail`=?;";
  const [rows] = await db.execute(sql, [email]);
  if (rows.length > 0) {
    return true;
  } else {
    return false;
  }
};

