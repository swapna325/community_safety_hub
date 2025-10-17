const SOS = require('../models/sosModel');
const socketUtil = require('../utils/socket');

exports.createSOS = async (req, res) => {
  try {
    // Expect body: { type, location: { lat, lng }, description, reporterName }
    const { type, location, description, reporterName } = req.body;
    if (!type || !location || typeof location.lat !== 'number' || typeof location.lng !== 'number') {
      return res.status(400).json({ message: 'Invalid payload. Require type and location {lat, lng}' });
    }

    const sos = new SOS({ type, location, description, reporterName });
    await sos.save();

    // Broadcast to all connected sockets (or only responders room)
    const io = socketUtil.getIo();
    if (io) {
      // Emit to all connected clients
      io.emit('broadcast_sos', {
        id: sos._id,
        type: sos.type,
        location: sos.location,
        description: sos.description,
        reporterName: sos.reporterName,
        createdAt: sos.createdAt,
      });
      // Also emit to 'responders' room (if clients joined)
      io.to('responders').emit('broadcast_sos', {
        id: sos._id,
        type: sos.type,
        location: sos.location,
        description: sos.description,
        reporterName: sos.reporterName,
        createdAt: sos.createdAt,
      });
    }

    return res.status(200).json({ message: 'SOS received', data: sos });
  } catch (error) {
    console.error('Error creating SOS:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.listSOS = async (req, res) => {
  try {
    const list = await SOS.find().sort({ createdAt: -1 }).limit(100);
    return res.status(200).json({ data: list });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};
