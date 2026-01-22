const express = require("express");
const {
  createControllers,
  getControllers,
  deleteControllers
} = require("../controllers/user.controllers");

const router = express.Router();

router.post("/create", createControllers);
router.get("/", getControllers);
router.delete("/delete/:id", deleteControllers);

module.exports = router;
