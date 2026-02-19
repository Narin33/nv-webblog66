module.exports = {
    upload (req, res) {
      if (!req.file) {
        return res.status(400).send({
          error: 'No file uploaded'
        })
      }
  
      res.json({
        filename: req.file.filename
      })
    }
  }
  