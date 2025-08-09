const express = require('express');
const app = express();
const expressLayouts = require('express-ejs-layouts');
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.use(express.static('pages'));



app.use('/',require('./routes/index'));
app.use('/checkout',require('./routes/razorpay'));


app.listen(8080,()=>{
    console.log('Server is running on port 8080');
});

/*
https://yourdomain.com/terms
https://yourdomain.com/privacy
https://yourdomain.com/shipping
https://yourdomain.com/contact
https://yourdomain.com/refunds

*/