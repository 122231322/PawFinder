const mongoose = require('mongoose');
const Pet = require('../models/Pet');

const ALLOWED_FIELDS = [
  'name',
  'species',
  'category',
  'breed',
  'age',
  'ageGroup',
  'gender',
  'location',
  'personality',
  'description',
  'image',
  'images',
  'status',
];

function extractAllowedFields(body) {
  const data = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return data;
  }

  for (const field of ALLOWED_FIELDS) {
    if (
      Object.prototype.hasOwnProperty.call(body, field) &&
      body[field] !== undefined
    ) {
      data[field] = body[field];
    }
  }

  return data;
}

function handlePetError(res, error, fallbackMessage) {
  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors).map((err) => err.message);

    return res.status(400).json({
      error: 'Validation failed.',
      details,
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      error: `Invalid value provided for ${error.path}.`,
    });
  }

  console.error(fallbackMessage, error);

  return res.status(500).json({
    error: 'An unexpected server error occurred.',
  });
}

exports.getAllPets = async (req, res) => {
  try {
    const pets = await Pet.find().sort({ createdAt: -1 });
    return res.status(200).json(pets);
  } catch (error) {
    return handlePetError(res, error, 'Error fetching pets:');
  }
};

exports.getPetById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid pet ID.' });
    }

    const pet = await Pet.findById(id);

    if (!pet) {
      return res.status(404).json({ error: 'Pet not found.' });
    }

    return res.status(200).json(pet);
  } catch (error) {
    return handlePetError(res, error, 'Error fetching pet by ID:');
  }
};

exports.createPet = async (req, res) => {
  try {
    const petData = extractAllowedFields(req.body);

    if (Object.keys(petData).length === 0) {
      return res.status(400).json({
        error: 'Request body must include pet details.',
      });
    }

    const pet = await Pet.create(petData);

    return res.status(201).json(pet);
  } catch (error) {
    return handlePetError(res, error, 'Error creating pet:');
  }
};

exports.updatePet = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid pet ID.' });
    }

    const updates = extractAllowedFields(req.body);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: 'Request body must include at least one valid field to update.',
      });
    }

    const updatedPet = await Pet.findByIdAndUpdate(id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updatedPet) {
      return res.status(404).json({ error: 'Pet not found.' });
    }

    return res.status(200).json(updatedPet);
  } catch (error) {
    return handlePetError(res, error, 'Error updating pet:');
  }
};

exports.deletePet = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid pet ID.' });
    }

    const deletedPet = await Pet.findByIdAndDelete(id);

    if (!deletedPet) {
      return res.status(404).json({ error: 'Pet not found.' });
    }

    return res.status(200).json({
      message: 'Pet deleted successfully.',
      pet: deletedPet,
    });
  } catch (error) {
    return handlePetError(res, error, 'Error deleting pet:');
  }
};
