const mongoose = require('mongoose');

const petSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Pet name is required'],
      trim: true,
    },
    species: {
      type: String,
      required: [true, 'Species is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Dogs', 'Cats', 'Other'],
        message: 'Category must be Dogs, Cats, or Other',
      },
    },
    breed: {
      type: String,
      trim: true,
    },
    age: {
      type: String,
      required: [true, 'Age is required'],
      trim: true,
    },
    ageGroup: {
      type: String,
      required: [true, 'Age group is required'],
      enum: {
        values: ['Young', 'Adult', 'Senior'],
        message: 'Age group must be Young, Adult, or Senior',
      },
    },
    gender: {
      type: String,
      enum: {
        values: ['Male', 'Female', 'Unknown'],
        message: 'Gender must be Male, Female, or Unknown',
      },
      default: 'Unknown',
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    personality: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
      trim: true,
    },
    images: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: {
        values: ['Available', 'Pending', 'Adopted'],
        message: 'Status must be Available, Pending, or Adopted',
      },
      default: 'Available',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Pet = mongoose.model('Pet', petSchema);

module.exports = Pet;
