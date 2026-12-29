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
    description: "Understand our products and measurement options.",

    questions: [
      {
        id: "product-pricing",
        question: "How are products priced?",
        answer:
          "Freshmart products are sold by kilogram, piece, pack or bunch. Each product clearly displays its price and measurement unit so you know exactly what you are purchasing.",
      },
      {
        id: "half-kilogram",
        question: "Can I order half a kilogram?",
        answer:
          "Yes. Products sold by weight can be purchased in increments of 0.25 kg, starting from 0.25 kg. You can select quantities such as 0.5 kg, 0.75 kg, 1 kg or more.",
      },
      {
        id: "half-piece",
        question: "Can I buy half a piece, pack or bunch?",
        answer:
          "No. Products sold by piece, pack or bunch must be purchased in whole quantities, such as one pineapple, two strawberry packs or three bunches of mint.",
      },
      {
        id: "item-total",
        question: "How is my item total calculated?",
        answer:
          "Your item total is calculated by multiplying the price per measurement unit by the selected weight or quantity. For example, 1.5 kg of apples at $3.00 per kilogram costs $4.50.",
      },
    ],
  },

  {
    id: "shopping",
    title: "Shopping & Cart",
    description: "Get help with browsing, shopping and your wishlist.",

    questions: [
      {
        id: "add-to-cart",
        question: "How do I add a product to my shopping cart?",
        answer:
          "Browse our shop and open a product to view its details. Select your preferred weight or quantity and click Add to Cart. You can also use the quick-add option on product cards.",
      },
      {
        id: "change-quantity",
        question: "Can I change quantities after adding items?",
        answer:
          "Yes. Open your shopping cart to increase or decrease quantities, change selected weights or remove products. Your subtotal and order total are recalculated automatically.",
      },
      {
        id: "save-products",
        question: "Can I save products for later?",
        answer:
          "Yes. Click the heart icon on a product to add it to your wishlist. You can return to your wishlist whenever you want to continue shopping on the same browser.",
      },
      {
        id: "account-required",
        question: "Do I need an account to place an order?",
        answer:
          "No. Freshmart supports guest checkout. You can browse products, add items to your shopping cart and complete a simulated purchase without creating an account.",
      },
    ],
  },

  {
    id: "delivery",
    title: "Delivery & Pickup",
    description: "Learn about available order collection methods.",

    questions: [
      {
        id: "delivery-options",
        question: "What delivery options are available?",
        answer:
          "The demonstration checkout offers two options: standard delivery and store pickup. Choose your preferred option during checkout.",
      },
      {
        id: "delivery-cost",
        question: "How much does delivery cost?",
        answer:
          "Standard delivery costs $2.00 for orders below $25.00. Orders with a subtotal of $25.00 or more qualify for free delivery. Store pickup is always free in this demonstration.",
      },
      {
        id: "delivery-area",
        question: "Where does Freshmart deliver?",
        answer:
          "Mogadishu, Somalia is the example service area for this project. Freshmart is currently a frontend demonstration and does not provide actual delivery services.",
      },
      {
        id: "store-pickup",
        question: "Can I collect my order instead of choosing delivery?",
        answer:
          "Yes. Select Store Pickup during checkout and your delivery fee will be removed from the final total. This option is simulated and does not create a real collection request.",
      },
    ],
  },

  {
    id: "payments",
    title: "Checkout & Payments",
    description: "Understand the checkout and order confirmation process.",

    questions: [
      {
        id: "payment-methods",
        question: "What payment methods are supported?",
        answer:
          "Our demonstration checkout supports cash on delivery, payment at pickup and simulated mobile money. The available choices depend on your selected delivery method.",
      },
      {
        id: "real-payment",
        question: "Will I be charged when I place an order?",
        answer:
          "No. Freshmart is a frontend e-commerce demonstration. No real payment is processed and no money is collected.",
      },
      {
        id: "order-confirmation",
        question: "How do I know my order was placed successfully?",
        answer:
          "After completing the simulated checkout, you will see an order confirmation page containing your unique demonstration order reference, selected products, quantities and final total.",
      },
      {
        id: "review-order",
        question: "Can I review my order before placing it?",
        answer:
          "Yes. The checkout page displays your selected products, weights or quantities, subtotal, delivery fee and final total before you confirm the order.",
      },
    ],
  },
];