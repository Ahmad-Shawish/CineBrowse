import User from "../models/user.js";

export const addToList = async (req, res) => {
  try {
    const { tmdbId, title, poster_path, media_type } = req.body;
    const { id } = req.user;

    const user = await User.findById(id);

    //check if item is already in list
    console.log(
      "BACKEND CHECKING: ",
      user.savedLists.some((item) => item.tmdbId == tmdbId)
    );
    if (user.savedLists.some((item) => item.tmdbId == tmdbId)) {
      console.log("ITEM ALREADY IN LIST");
      return res.status(400).json({ error: "Item already in list" });
    } else {
      console.log("ITEM NOT IN LIST");
      user.savedLists.push({ tmdbId, title, poster_path, media_type });
      await user.save();
      res.status(200).json({ message: "Item added to list" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

export const removeFromList = async (req, res) => {
  try {
    const { tmdbId } = req.body;
    const { id } = req.user;

    const user = await User.findById(id);

    user.savedLists = user.savedLists.filter((item) => item.tmdbId != tmdbId);
    await user.save();

    res.status(200).json({ message: "Item removed from list" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

export const getSavedLists = async (req, res) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id);

    res.status(200).json({ savedLists: user.savedLists });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

export const isInList = async (req, res) => {
  try {
    const { tmdbId } = req.body;
    const { id } = req.user;
    const user = await User.findById(id);

    const check = user.savedLists.some((item) => item.tmdbId == tmdbId);
    console.log("CHECK", check);
    res.status(200).json({ isInList: check });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
