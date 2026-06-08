const express = require('express')
const cors = require('cors')
require('dotenv').config()
const crypto = require("crypto");

const {GoogleGenAI} = require('@google/genai')

const app = express()

app.use(cors())

app.use(express.json())





const genAI = new GoogleGenAI({
  
  apiKey: process.env.GEMINI_API_KEY,
  


})




app.get("/mobiles", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.mobileapi.dev/devices/?page=1&limit=30&key=6658d695b672e73764fa29f6e2e08fe7b880e313`
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/chat', async (req, res) => {
 
  try {


    const userMessage = req.body.message

    const result = await genAI.models.generateContent({
      model: 'gemini-2.5-flash', // recommended
      contents: `You are a shopping assistant for NxtTrendz and provide,compare mobile specification with images.

Use the below data to answer:

${userMessage}

  `,
    })

    const reply = result.text
console.log(reply)
    res.json({reply})
  } catch (err) {
    console.error(err)

    res.json({
      reply: 'Error: ' + err.message,
    })
  }
})


app.post('/mobile-chatting', async (req, res) => {
 
  try {


    const userMessage = req.body.message

    const result = await genAI.models.generateContent({
      model: 'gemini-2.5-flash', // recommended
      contents: `You are a mobile shopping assistant.

Rules:
1. If the user provides a budget, suggest 5 to 10 best mobiles within that price.
2. If the user provides a mobile model name, give its specifications.
3. Always format the response in clean, structured text for UI display.

Formatting Rules:
- Use numbered list for mobiles
- Each mobile must be separated by a blank line
- Align content properly using consistent spacing
- Do NOT use special characters like *, #, -, or emojis
- Use only plain text

Mobile Format:

1. Mobile Name

Price: 
Display: 
Processor: 
Camera: 
Battery: 
Key Feature: 

2. Mobile Name

Price: 
Display: 
Processor: 
Camera: 
Battery: 
Key Feature: 

Keep spacing consistent and readable.

Use the below data to answer:

${userMessage}

  `,
    })
console.log(result)
    const reply = result.text
    const img=result.image
console.log(img)
console.log(reply)


    res.json({reply})
  } catch (err) {
    console.error(err)

    res.json({
      reply: 'Error: ' + err.message,
    })
  }
})
app.post('/mobile-chat', async (req, res) => {
 
  try {


    const userMessage = req.body.message

    const result = await genAI.models.generateContent({
      model: 'gemini-2.5-flash', // recommended
      contents: `suggest mobile for price with good specs and compare specs.provide three part 1.mobile specs 2.mobile comparision 3.mobile suggestion for same price. please answer with aligned text without special characters, points and spacing  for better UI 

Use the below data to answer:

${userMessage}

  `,
    })
console.log(result)
    const reply = result.text
    const img=result.image
console.log(img)
console.log(reply)


    res.json({reply})
  } catch (err) {
    console.error(err)

    res.json({
      reply: 'Error: ' + err.message,
    })
  }
})
app.post("/create-order", async (req, res) => {

  console.log(req.body)
  
  const options = {
  
    amount: req.body.amount * 100, // in paise
    currency: "INR",
    receipt: "receipt_order_1",
  
  };

  try {
  
    const order = await razorpay.orders.create(options);
    res.json(order);
  
  
  } catch (err) {
    
    res.status(500).send(err);
  
  }
});



app.post("/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const generated_signature = crypto
    .createHmac("sha256", "rzp_test_SS7LhR6CQXXuvA")
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  if (generated_signature === razorpay_signature) {
    res.send({ success: true });
  } else {
    res.send({ success: false });
  }
});



app.listen(5000, () => console.log('Server running on 5000'))



