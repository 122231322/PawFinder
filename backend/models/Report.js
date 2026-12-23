const mongoose = require('mongoose');

function stripPrivateFields(doc, ret) {
  if (ret._id) {
    ret.id = ret._id.toString();
  }
  delete ret.owner_token;
  delete ret.__v;
  return ret;
}

const reportSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, 'Report type is required.'],
      enum: {
        values: ['lost', 'found'],
        message: 'Report type must be either "lost" or "found".',
      },
      trim: true,
    },
    pet_name: {
      type: String,
      trim: true,
      default: null,
      validate: {
        validator(value) {
          if (this.type === 'lost') {
            return typeof value === 'string' && value.trim().length > 0;
          }
          return true;
        },
        message: 'Pet name is required for lost pet reports.',
      },
    },
    pet_age: {
      type: String,
      trim: true,
      default: null,
      validate: {
        validator(value) {
          if (this.type === 'lost') {
            return typeof value === 'string' && value.trim().length > 0;
          }
          return true;
        },
        message: 'Pet age is required for lost pet reports.',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required.'],
      trim: true,
    },
    contact: {
      type: String,
      required: [true, 'Contact information is required.'],
      trim: true,
    },
    additional_info: {
      type: String,
      default: '',
      trim: true,
    },
    photo: {
      type: String,
      required: [true, 'Photo is required.'],
      trim: true,
    },
    owner_token: {
      type: String,
      required: [true, 'Owner token is required.'],
      select: false,
    },
    last_refreshed_at: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
    toJSON: {
      transform: stripPrivateFields,
    },
    toObject: {
      transform: stripPrivateFields,
    },
  }
);

reportSchema.index({ last_refreshed_at: -1, created_at: -1 });

const Report = mongoose.model('Report', reportSchema);

module.exports = Report;
