export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  description: string;
  questions: FAQItem[];
}

export const faqCategories: FAQCategory[] = [
  {
    id: "products",
    title: "Products & Quantities",
    description:
      "Understand our products and measurement options.",

    questions: [
      {
        id: "product-pricing",
        question: "How are products priced?",
        answer:
          "Freshmart products are sold by kilogram, piece, pack or bunch. Each product clearly displays its price and measurement unit.",
      },
      {
        id: "half-kilogram",
        question: "Can I order half a kilogram?",
        answer:
          "Yes. Products sold by weight can be purchased in increments of 0.25 kg, starting from 0.25 kg.",
      },
      {
        id: "half-piece",
        question: "Can I buy half a piece, pack or bunch?",
        answer:
          "No. Products sold by piece, pack or bunch must be purchased in whole quantities.",
      },
      {
        id: "item-total",
        question: "How is my item total calculated?",
        answer:
          "Your item total is calculated by multiplying the price per measurement unit by your selected weight or quantity. For example, 1.5 kg of apples at $3.00 per kilogram costs $4.50.",
      },
    ],
  },

  {
    id: "shopping",
    title: "Shopping & Cart",
    description:
      "Get help with browsing, shopping and your wishlist.",

    questions: [
      {
        id: "add-to-cart",
        question:
          "How do I add a product to my shopping cart?",
        answer:
          "Browse our shop, select a product and choose your preferred weight or quantity. Click Add to Cart to add it to your basket.",
      },
      {
        id: "change-quantity",
        question:
          "Can I change quantities after adding items?",
        answer:
          "Yes. You can increase or decrease quantities and remove products from your shopping cart. Your total is recalculated automatically.",
      },
      {
        id: "save-products",
        question: "Can I save products for later?",
        answer:
          "Yes. Click the heart icon on a product to add it to your wishlist.",
      },
      {
        id: "account-required",
        question:
          "Do I need an account to place an order?",
        answer:
          "No. Freshmart supports guest checkout. You can complete a simulated purchase without creating an account.",
      },
    ],
  },

  {
    id: "delivery",
    title: "Delivery & Pickup",
    description:
      "Learn about available order collection methods.",

    questions: [
      {
        id: "delivery-options",
        question:
          "What delivery options are available?",
        answer:
          "Our demonstration checkout offers standard delivery and store pickup.",
      },
      {
        id: "delivery-cost",
        question: "How much does delivery cost?",
        answer:
          "Standard delivery costs $2.00 for orders below $25.00. Orders of $25.00 or more qualify for free delivery. Store pickup is always free.",
      },
      {
        id: "delivery-area",
        question: "Where does Freshmart deliver?",
        answer:
          "Mogadishu, Somalia is the example delivery service area. This frontend demonstration does not provide actual delivery services.",
      },
      {
        id: "store-pickup",
        question:
          "Can I collect my order instead of choosing delivery?",
        answer:
          "Yes. Select Store Pickup during checkout and the delivery fee will be removed from your total.",
      },
    ],
  },

  {
    id: "payments",
    title: "Checkout & Payments",
    description:
      "Understand our payment methods and confirmation process.",

    questions: [
      {
        id: "payment-methods",
        question:
          "What payment methods are supported?",
        answer:
          "Freshmart supports three simulated payment methods: Cash, Mobile Money and Mastercard.",
      },
      {
        id: "mobile-money-providers",
        question:
          "Which mobile money providers are available?",
        answer:
          "You can choose EVC Plus, ZAAD or SAHAL during checkout. Select your preferred wallet and enter a fictional phone number to complete the demonstration payment.",
      },
      {
        id: "mastercard-payment",
        question:
          "Can I pay using Mastercard?",
        answer:
          "Yes. Select Mastercard and complete the demonstration card form using the provided fictional card details. No real card information is required.",
      },
      {
        id: "cash-payment",
        question:
          "How does cash payment work?",
        answer:
          "Select Cash during checkout. No additional payment details are required. Your order confirmation will show that cash payment is due on delivery or pickup in the simulated order.",
      },
      {
        id: "real-payment",
        question:
          "Will I be charged when I place an order?",
        answer:
          "No. Freshmart is a frontend e-commerce demonstration. No real payments are processed, no mobile money requests are sent and no money is collected.",
      },
      {
        id: "payment-security",
        question:
          "Is my payment information stored?",
        answer:
          "No. Wallet phone numbers, card numbers, cardholder details and security codes are not saved. Only non-sensitive demonstration order information is stored locally.",
      },
      {
        id: "order-confirmation",
        question:
          "How do I know my order was placed successfully?",
        answer:
          "After checkout, you will see an order confirmation page containing your demo order reference, purchased products, delivery option, payment method, payment status and final total.",
      },
      {
        id: "review-order",
        question:
          "Can I review my order before placing it?",
        answer:
          "Yes. The checkout page shows your selected products, quantities, subtotal, delivery fee and total before you confirm your purchase.",
      },
    ],
  },
];