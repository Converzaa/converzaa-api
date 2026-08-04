const sendPdfResponse = (res, buffer, filename = 'document.pdf') => {
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(buffer);
};

module.exports = { sendPdfResponse };
