const fs = require('fs');
const path = require('path');

exports.deleteFile = (filename) => {
  if (!filename) return;

  const filePath = path.join(__dirname, '..', 'uploads', filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};
