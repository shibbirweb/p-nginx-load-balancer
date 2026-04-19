var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  console.log('coming...')
  res.json({instanceId: process.env.INSTANCE_ID})
});

module.exports = router;
