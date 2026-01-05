const {updatemodaluser,getusermodal,getmessagemodal,removeusermodal} = require("../model/user.modal");
const { getIdbyToken } = require("../utils/jwt");

exports.updateuser = async (req, res) => {
  try {
    const { name, image } = req.body;
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({ message: "Authorization header missing", error: true });
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing", error: true });
    }

    const user_id = await getIdbyToken(token);
    if (!user_id) {
      return res.status(401).json({ message: "Invalid token", error: true });
    }

    const updateuser = await updatemodaluser(name, image, user_id);

    if (!updateuser) {
      return res.status(400).json({ message: "User not updated", error: true });
    }

    return res.status(200).json({ success: true, message: "User updated successfully" });

  } catch (error) {
    console.error("UPDATE USER ERROR:", error);
    return res.status(500).json({ message: "Internal Server Error", error: true });
  }
};

exports.getuser = async (req, res) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({ message: "Authorization header missing", error: true });
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing", error: true });
    }

    const user_id = await getIdbyToken(token);
    if (!user_id) {
      return res.status(401).json({ message: "Invalid token", error: true });
    }

    const user = await getusermodal(user_id);

    if (!user) {
      return res.status(404).json({ message: "User data not found", error: true });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      data: user
    });

  } catch (error) {
    console.error("GET USER ERROR:", error);
    return res.status(500).json({ message: "Internal Server Error", error: true });
  }
};

exports.getmessage = async (req, res) => {
  try {
    const { senderid } = req.body;
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({ message: "Authorization header missing", error: true });
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing", error: true });
    }

    const user_id = await getIdbyToken(token);
    if (!user_id) {
      return res.status(401).json({ message: "Invalid token", error: true });
    }

    const messages = await getmessagemodal(user_id, senderid);

    return res.status(200).json({
      data: messages || []
    });

  } catch (error) {
    console.error("GET MESSAGE ERROR:", error);
    return res.status(500).json({ message: "Internal Server Error", error: true });
  }
};

exports.removeuser = async (req, res) => {
  try {
    const { user2 } = req.body;
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({ message: "Authorization header missing", error: true });
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing", error: true });
    }

    const user_id = await getIdbyToken(token);
    if (!user_id) {
      return res.status(401).json({ message: "Invalid token", error: true });
    }

    const user = await removeusermodal(user_id, user2);

    if (!user) {
      return res.status(404).json({ message: "User not found", error: true });
    }

    return res.status(200).json({
      success: true,
      message: "User removed successfully"
    });

  } catch (error) {
    console.error("REMOVE USER ERROR:", error);
    return res.status(500).json({ message: "Internal Server Error", error: true });
  }
};
