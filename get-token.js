// get-token.js
require('dotenv').config();
const axios = require('axios');

async function getToken() {
  const response = await axios.post(
    `https://${process.env.SHOPIFY_SHOP}/admin/oauth/access_token`,
    {
      client_id: process.env.SHOPIFY_CLIENT_ID,
      client_secret: process.env.SHOPIFY_CLIENT_SECRET,
      grant_type: 'client_credentials'
    }
  );

  console.log('\nYour Admin Access Token:');
  console.log(response.data.access_token);
  console.log('\nValid for 24 hours\n');
}

getToken();
