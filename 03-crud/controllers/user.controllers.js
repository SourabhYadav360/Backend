const UserModel = require("../model/user.model");

const createControllers = async (req, res) => {
  try {
    const { userName, email, mobile, password } = req.body;

    if (!userName || !email || !mobile || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newUser = await UserModel.create({
      userName,
      email,
      mobile,
      password
    });

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getControllers = async (req, res) => {
  const users = await UserModel.find();
  res.json(users);
};

const deleteControllers = async (req, res) => {
  const { id } = req.params;
  const deletedUser = await UserModel.findByIdAndDelete(id);
  res.json(deletedUser);
};

module.exports = {
  createControllers,
  getControllers,
  deleteControllers
};
