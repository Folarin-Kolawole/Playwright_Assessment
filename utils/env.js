require('dotenv').config();

const env = {
  baseUrl: process.env.BASE_URL,
  loginPassword: process.env.LOGIN_PASSWORD,
  existingEmail: process.env.EXISTING_EMAIL,
  items: [
    {
      name: process.env.ITEM_1,
      quantity: Number(process.env.ITEM_1_QTY || 1),
    },
    {
      name: process.env.ITEM_2,
      quantity: Number(process.env.ITEM_2_QTY || 1),
    },
  ],
  item3: process.env.ITEM_3,
  deleteItem: process.env.DELETE_ITEM,
  payment: {
    cardNumber: process.env.CARD_NUMBER,
    expMonth: process.env.CARD_EXP_MONTH,
    expYear: process.env.CARD_EXP_YEAR,
    cvv: process.env.CARD_CVV,
    cardName: process.env.CARD_NAME,
    country: process.env.COUNTRY,
  },
  priceFilter: {
    min: Number(process.env.PRICE_MIN || 1000),
    max: Number(process.env.PRICE_MAX || 20000),
  },
};

module.exports = env;