const Menu = require("../models/menuModel");

exports.getMenu = async (req, res) => {
  try {
    const menu = await Menu.getMenuItems();
    res.json(menu);
  } catch (error) {
    res.status(500).json({ error: "Unable to load menu items." });
  }
};
