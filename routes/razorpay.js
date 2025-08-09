const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');

const instance =new Razorpay({
    // key_id: 'rzp_test_Pjnuw24ReOpAbX',
    // key_secret:'LS5YIC6D6Z2yMYcM0xAu'
    key_id : 'rzp_test_UvBP06FNELPfjX',
    key_secret: '416w6TShNvH7ZeUjjtYrGLHI'
});

router.get('/', (req, res) => {
    var options = {
        amount: 2*100,
        currency: 'INR',
    };
    instance.orders.create(options, function (err, order) {
        if (err) {
            console.log(err);
        } else {
            console.log(order);
            res.render('checkout', {amount: order.amount, order_id: order.id});
        }
    });
});


router.post('/pay-verify',(req,res) => {
    console.log(req.body);
    body=req.body.razorpay_order_id + "|" + req.body.razorpay_payment_id;
    var crypto = require("crypto");
    var expectedSignature = crypto.createHmac('sha256', 'YOUR_SECRET_KEY')
                                    .update(body.toString())
                                    .digest('hex');
                                    console.log("sig"+req.body.razorpay_signature);
                                    console.log("sig"+expectedSignature);
    
    if(expectedSignature === req.body.razorpay_signature){
      console.log("Payment Success");
    }else{
      console.log("Payment Fail");
    }
  })

module.exports = router;