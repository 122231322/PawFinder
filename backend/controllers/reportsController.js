const crypto = require('node:crypto');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const Report = require('../models/Report');

function extractOptionalUserId(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded?.userId || null;
  } catch {
    return null;
  }
}

const COOLDOWN_MS = 30 * 60 * 1000;

function tokensMatch(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string') {
    return false;
  }
  const providedBuf = Buffer.from(provided, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

function normalizeOptionalText(value) {
  if (value === undefined || value === null) {
    return null;
  }
  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
}

function handleReportError(res, error, fallbackMessage) {
  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({
      error: details[0] || 'Validation failed.',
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

exports.getAllReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({
      last_refreshed_at: -1,
      created_at: -1,
    });

    return res.status(200).json(reports);
  } catch (error) {
    return handleReportError(res, error, 'Error fetching reports:');
  }
};

exports.getReportById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid report ID.' });
    }

    const report = await Report.findById(id);

    if (!report) {
      return res.status(404).json({ error: 'Listing not found.' });
    }

    return res.status(200).json(report);
  } catch (error) {
    return handleReportError(res, error, 'Error fetching report by ID:');
  }
};

exports.createReport = async (req, res) => {
  try {
    const { type, pet_name, pet_age, location, contact, additional_info, photo } =
      req.body || {};

    if (type !== 'lost' && type !== 'found') {
      return res.status(400).json({ error: 'Invalid report type.' });
    }

    const nextLocation = location !== undefined && location !== null ? String(location).trim() : '';
    const nextContact = contact !== undefined && contact !== null ? String(contact).trim() : '';
    const nextPhoto = photo !== undefined && photo !== null ? String(photo).trim() : '';
    const nextPetName = normalizeOptionalText(pet_name);
    const nextPetAge = normalizeOptionalText(pet_age);
    const nextInfo =
      additional_info !== undefined && additional_info !== null
        ? String(additional_info).trim()
        : '';

    if (!nextLocation || !nextContact || !nextPhoto) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }
    if (type === 'lost' && (!nextPetName || !nextPetAge)) {
      return res
        .status(400)
        .json({ error: 'Pet name and age are required for lost pet reports.' });
    }

    const ownerToken = crypto.randomBytes(24).toString('hex');
    const creatorUserId = extractOptionalUserId(req);
    const now = new Date();

    const created = await Report.create({
      type,
      pet_name: nextPetName,
      pet_age: nextPetAge,
      location: nextLocation,
      contact: nextContact,
      additional_info: nextInfo,
      photo: nextPhoto,
      owner_token: ownerToken,
      creator_user_id: creatorUserId,
      last_refreshed_at: now,
    });

    return res.status(201).json({
      report: created.toJSON(),
      ownerToken,
    });
  } catch (error) {
    return handleReportError(res, error, 'Error creating report:');
  }
};

exports.updateReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid report ID.' });
    }

    const token = req.headers['x-owner-token'];
    const existing = await Report.findById(id).select('+owner_token');

    if (!existing) {
      return res.status(404).json({ error: 'Listing not found.' });
    }
    if (!tokensMatch(token, existing.owner_token)) {
      return res
        .status(403)
        .json({ error: 'You are not authorized to edit this listing.' });
    }

    const { pet_name, pet_age, location, contact, additional_info, photo } =
      req.body || {};

    const nextPetName =
      existing.type === 'lost'
        ? pet_name !== undefined
          ? normalizeOptionalText(pet_name)
          : existing.pet_name
        : existing.pet_name;
    const nextPetAge =
      existing.type === 'lost'
        ? pet_age !== undefined
          ? normalizeOptionalText(pet_age)
          : existing.pet_age
        : existing.pet_age;
    const nextLocation =
      location !== undefined && location !== null
        ? String(location).trim()
        : existing.location;
    const nextContact =
      contact !== undefined && contact !== null
        ? String(contact).trim()
        : existing.contact;
    const nextInfo =
      additional_info !== undefined && additional_info !== null
        ? String(additional_info).trim()
        : existing.additional_info;
    const nextPhoto = photo ? String(photo).trim() : existing.photo;

    if (!nextLocation || !nextContact || !nextPhoto) {
      return res.status(400).json({ error: 'Required fields cannot be empty.' });
    }
    if (existing.type === 'lost' && (!nextPetName || !nextPetAge)) {
      return res
        .status(400)
        .json({ error: 'Pet name and age cannot be empty.' });
    }

    // Explicitly assign only editable fields; owner_token, type, created_at, and last_refreshed_at remain unchanged.
    existing.pet_name = nextPetName;
    existing.pet_age = nextPetAge;
    existing.location = nextLocation;
    existing.contact = nextContact;
    existing.additional_info = nextInfo;
    existing.photo = nextPhoto;

    const updated = await existing.save();

    return res.status(200).json(updated.toJSON());
  } catch (error) {
    return handleReportError(res, error, 'Error updating report:');
  }
};

exports.refreshReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid report ID.' });
    }

    const token = req.headers['x-owner-token'];
    const existing = await Report.findById(id).select('+owner_token');

    if (!existing) {
      return res.status(404).json({ error: 'Listing not found.' });
    }
    if (!tokensMatch(token, existing.owner_token)) {
      return res
        .status(403)
        .json({ error: 'You are not authorized to refresh this listing.' });
    }

    const nowMs = Date.now();
    const now = new Date(nowMs);
    const cutoff = new Date(nowMs - COOLDOWN_MS);

    // Atomic conditional update: only succeeds if last_refreshed_at <= cutoff.
    // timestamps: false preserves created_at and updated_at, matching the SQLite behavior.
    const updated = await Report.findOneAndUpdate(
      {
        _id: id,
        owner_token: existing.owner_token,
        last_refreshed_at: { $lte: cutoff },
      },
      {
        $set: { last_refreshed_at: now },
      },
      {
        returnDocument: 'after',
        timestamps: false,
      }
    );

    if (!updated) {
      const latest = await Report.findById(id);
      if (!latest) {
        return res.status(404).json({ error: 'Listing not found.' });
      }
      const elapsed = nowMs - new Date(latest.last_refreshed_at).getTime();
      const remainingSeconds = Math.max(
        1,
        Math.ceil((COOLDOWN_MS - elapsed) / 1000)
      );
      return res.status(429).json({
        error: 'Listing is on refresh cooldown.',
        remainingSeconds,
      });
    }

    return res.status(200).json(updated.toJSON());
  } catch (error) {
    return handleReportError(res, error, 'Error refreshing report:');
  }
};

exports.deleteReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid report ID.' });
    }

    const existing = await Report.findById(id).select('+owner_token');

    if (!existing) {
      return res.status(404).json({ error: 'Listing not found.' });
    }

    const authUserId = req.user?.userId ? String(req.user.userId) : null;
    const ownerTokenHeader = req.headers['x-owner-token'];

    const isCreator =
      existing.creator_user_id &&
      authUserId &&
      existing.creator_user_id.toString() === authUserId;
    const isLegacyTokenOwner =
      !existing.creator_user_id &&
      tokensMatch(ownerTokenHeader, existing.owner_token);

    if (!isCreator && !isLegacyTokenOwner) {
      return res
        .status(403)
        .json({ error: 'You are not authorized to delete this listing.' });
    }

    await Report.findByIdAndDelete(id);

    return res.status(200).json({
      message: 'Listing deleted successfully.',
      id,
    });
  } catch (error) {
    return handleReportError(res, error, 'Error deleting report:');
  }
};
