const mongoose = require('mongoose');
const Favorite = require('../models/Favorite');
const Pet = require('../models/Pet');

async function getFavorites(req, res) {
  try {
    const favorites = await Favorite.find({ user: req.user.userId })
      .sort({ createdAt: -1 })
      .populate('pet');

    // Filter out any favorites whose pet listing was deleted or is unavailable
    const validFavorites = favorites.filter((fav) => fav.pet !== null);
    const pets = validFavorites.map((fav) => fav.pet);
    const favoriteIds = pets.map((pet) => pet._id.toString());

    res.json({
      favorites: pets,
      favoriteIds,
    });
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ error: 'Failed to load favorites.' });
  }
}

async function addFavorite(req, res) {
  try {
    const { petId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(petId)) {
      return res.status(400).json({ error: 'Invalid pet ID.' });
    }

    const petExists = await Pet.exists({ _id: petId });
    if (!petExists) {
      return res.status(404).json({ error: 'Pet listing not found.' });
    }

    await Favorite.findOneAndUpdate(
      { user: req.user.userId, pet: petId },
      { user: req.user.userId, pet: petId },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json({
      message: 'Pet added to favorites.',
      petId,
    });
  } catch (error) {
    console.error('Error adding favorite:', error);
    res.status(500).json({ error: 'Failed to add favorite.' });
  }
}

async function removeFavorite(req, res) {
  try {
    const { petId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(petId)) {
      return res.status(400).json({ error: 'Invalid pet ID.' });
    }

    await Favorite.findOneAndDelete({
      user: req.user.userId,
      pet: petId,
    });

    res.json({
      message: 'Pet removed from favorites.',
      petId,
    });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ error: 'Failed to remove favorite.' });
  }
}

async function removeMultipleFavorites(req, res) {
  try {
    const { petIds } = req.body;

    if (!Array.isArray(petIds) || petIds.length === 0) {
      return res.status(400).json({ error: 'petIds array is required.' });
    }

    const validIds = petIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
    if (validIds.length === 0) {
      return res.status(400).json({ error: 'No valid pet IDs provided.' });
    }

    const result = await Favorite.deleteMany({
      user: req.user.userId,
      pet: { $in: validIds },
    });

    res.json({
      message: 'Selected favorites removed.',
      removedCount: result.deletedCount,
      removedIds: validIds,
    });
  } catch (error) {
    console.error('Error removing multiple favorites:', error);
    res.status(500).json({ error: 'Failed to remove selected favorites.' });
  }
}

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite,
  removeMultipleFavorites,
};
