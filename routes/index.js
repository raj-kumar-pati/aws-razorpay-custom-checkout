const express = require('express');
const router = express.Router();
router.get('/terms', (req, res) => {
  //res.sendFile(__dirname + '/pages/terms.html');
  res.render('terms', { title: 'Terms and Conditions' });
});

router.get('/privacy', (req, res) => {
  //res.sendFile(__dirname + '/pages/privacy.html');
    res.render('privacy', { title: 'Privacy Policy' });
});

router.get('/shipping', (req, res) => {
  //res.sendFile(__dirname + '/pages/shipping.html');
res.render('shipping', { title: 'Shipping Information' });
});

router.get('/contact', (req, res) => {
  //res.sendFile(__dirname + '/pages/contact.html');
  res.render('contact', { title: 'Contact Us' });
});

router.get('/refunds', (req, res) => {
  //res.sendFile(__dirname + '/pages/refunds.html');
    res.render('refunds', { title: 'Refund Policy' });
});

router.get('/', (req, res) => {
    res.send('Hello World');
});

module.exports = router;