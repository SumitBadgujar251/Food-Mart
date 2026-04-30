// ============================================
// PRODUCT DATA
// ============================================

const products = [
  { id: 1, name: "Farm Fresh Pizza", category: "Pizza", price: 299, rating: 4.6, image: "Pizza.png", description: "Cheesy pizza loaded with toppings and herbs." },
  { id: 2, name: "Classic Burger", category: "Burger", price: 249, rating: 4.5, image: "Classic_Burger_Meal.png", description: "Juicy burger with crispy fries and dip." },
  { id: 3, name: "Healthy Food Bowl", category: "Healthy", price: 329, rating: 4.7, image: "Food_Plate.png", description: "Balanced bowl packed with veggies and protein." },
  { id: 4, name: "Double Cheese Burger", category: "Burger", price: 279, rating: 4.4, image: "Double_Cheese_Burger.png", description: "A tasty burger with extra cheese and sauce." },
  { id: 5, name: "Delivery Special Combo", category: "Healthy", price: 359, rating: 4.8, image: "Delivery_Boy.png", description: "Chef special combo for quick delivery lovers." },
  { id: 6, name: "Premium Meat Box", category: "Healthy", price: 499, rating: 4.5, image: "Licious.png", description: "High-quality premium cuts for meat lovers." },
  { id: 7, name: "Citrus Cooler", category: "Drinks", price: 129, rating: 4.3, image: "Background_2.jpg", description: "Refreshing fruit-inspired drink to go with meals." },
  { id: 8, name: "Chocolate Dessert Donut", category: "Dessert", price: 149, rating: 4.6, image: "Chocholate_Donut.png", description: "Soft and delicious dessert for your sweet cravings." },
  { id: 9, name: "Margherita Pizza", category: "Pizza", price: 349, rating: 4.7, image: "Margherita_Pizza.png", description: "Classic pizza with tomato sauce, mozzarella, and basil." },
  { id: 10, name: "Spicy Chicken Burger", category: "Burger", price: 299, rating: 4.5, image: "Spicy_Chicken_Burger.png", description: "Spicy chicken patty with jalapenos and special sauce." },
  { id: 11, name: "Veggie Salad Bowl", category: "Healthy", price: 279, rating: 4.6, image: "Food_Plate.png", description: "Fresh mixed greens with seasonal vegetables and dressing." },
  { id: 12, name: "BBQ Chicken Pizza", category: "Pizza", price: 399, rating: 4.8, image: "Chicken_Topped__Pizza.png", description: "Smoky BBQ chicken with red onions and cilantro." },
  { id: 13, name: "Grilled Chicken Wrap", category: "Healthy", price: 249, rating: 4.4, image: "Food_Plate.png", description: "Grilled chicken wrapped in whole wheat tortilla with veggies." },
  { id: 14, name: "Strawberry Milkshake", category: "Drinks", price: 159, rating: 4.5, image: "Background_2.jpg", description: "Creamy strawberry milkshake made with fresh strawberries." },
  { id: 15, name: "Green Glazed Donut", category: "Dessert", price: 199, rating: 4.7, image: "Green_Glazed_Donut.png", description: "Rich chocolate brownie with walnuts and fudge topping." },
  { id: 16, name: "Veggie Supreme Pizza", category: "Pizza", price: 379, rating: 4.6, image: "Vegetable_Pizza.png", description: "Loaded with bell peppers, mushrooms, onions, and olives." },
  { id: 17, name: "Fish Burger", category: "Burger", price: 329, rating: 4.3, image: "Fish_Burger.png", description: "Crispy fish fillet burger with tartar sauce." },
  { id: 18, name: "Green Smoothie", category: "Drinks", price: 139, rating: 4.4, image: "Background_2.jpg", description: "Healthy green smoothie with spinach, banana, and almond milk." },
  { id: 19, name: "Ice Cream Sundae", category: "Dessert", price: 229, rating: 4.8, image: "Chocholate_Donut.png", description: "Vanilla ice cream with chocolate syrup and nuts." },
  { id: 20, name: "Paneer Tikka Pizza", category: "Pizza", price: 419, rating: 4.7, image: "Paneer_Tikka_Pizza.png", description: "Indian spiced paneer tikka with onions and capsicum." },
  { id: 21, name: "Pepperoni Pizza", category: "Pizza", price: 429, rating: 4.8, image: "Pepperoni_Pizza.png", description: "Classic pepperoni pizza with extra cheese and herbs." },
  { id: 22, name: "Mushroom Pizza", category: "Pizza", price: 369, rating: 4.5, image: "Mushroom_Pizza.png", description: "Fresh mushrooms with garlic and herbs on pizza base." },
  { id: 23, name: "Hawaiian Pizza", category: "Pizza", price: 389, rating: 4.6, image: "Hawaiian_Pizza.png", description: "Ham and pineapple pizza with sweet and savory flavors." },
  { id: 24, name: "Meat Lovers Pizza", category: "Pizza", price: 459, rating: 4.9, image: "Pizza.png", description: "Loaded with pepperoni, sausage, bacon, and ground beef." },
  { id: 25, name: "Buffalo Chicken Pizza", category: "Pizza", price: 409, rating: 4.7, image: "Pizza.png", description: "Spicy buffalo chicken with ranch dressing and celery." },
  { id: 26, name: "Veggie Burger", category: "Burger", price: 269, rating: 4.4, image: "Veggie_Burger.png", description: "Plant-based patty burger with fresh vegetables." },
  { id: 27, name: "Bacon Cheese Burger", category: "Burger", price: 349, rating: 4.6, image: "Bacon_cheese_Burger.png", description: "Crispy bacon strips with melted cheese on juicy patty." },
  { id: 28, name: "Mushroom Swiss Burger", category: "Burger", price: 319, rating: 4.5, image: "Mushroom_Swiss_Burger.png", description: "Sautéed mushrooms and Swiss cheese on beef patty." },
  { id: 29, name: "Combo Burger Meal", category: "Burger", price: 489, rating: 4.3, image: "Combo.png", description: "The perfect trio for a perfect craving." },
  { id: 30, name: "Juicy Burger", category: "Burger", price: 259, rating: 4.4, image: "Juicy_Cheese_Burger.png", description: "Juicy, cheesy, and irresistibly satisfying." },
  { id: 31, name: "Quinoa Salad Bowl", category: "Healthy", price: 299, rating: 4.5, image: "Food_Plate.png", description: "Protein-rich quinoa with mixed greens and vinaigrette." },
  { id: 32, name: "Chicken Caesar Salad", category: "Healthy", price: 329, rating: 4.6, image: "Food_Plate.png", description: "Grilled chicken breast with romaine lettuce and Caesar dressing." },
  { id: 33, name: "Greek Salad Bowl", category: "Healthy", price: 289, rating: 4.4, image: "Food_Plate.png", description: "Mediterranean salad with feta cheese, olives, and oregano." },
  { id: 34, name: "Tuna Salad Wrap", category: "Healthy", price: 269, rating: 4.3, image: "Food_Plate.png", description: "Fresh tuna salad wrapped in whole grain tortilla." },
  { id: 35, name: "Avocado Toast Bowl", category: "Healthy", price: 249, rating: 4.5, image: "Food_Plate.png", description: "Smashed avocado on whole grain toast with poached egg." },
  { id: 36, name: "Mango Lassi", category: "Drinks", price: 149, rating: 4.6, image: "Background_2.jpg", description: "Sweet and creamy mango yogurt drink from India." },
  { id: 37, name: "Iced Coffee", category: "Drinks", price: 169, rating: 4.4, image: "Background_2.jpg", description: "Cold brewed coffee with milk and vanilla syrup." },
  { id: 38, name: "Fresh Orange Juice", category: "Drinks", price: 139, rating: 4.5, image: "Background_2.jpg", description: "Freshly squeezed orange juice, no added sugar." },
  { id: 39, name: "Coconut Water", category: "Drinks", price: 119, rating: 4.3, image: "Background_2.jpg", description: "Natural coconut water, hydrating and refreshing." },
  { id: 40, name: "Hot Chocolate", category: "Drinks", price: 179, rating: 4.7, image: "Background_2.jpg", description: "Rich hot chocolate with whipped cream and marshmallows." },
  { id: 41, name: "Tiramisu", category: "Dessert", price: 259, rating: 4.8, image: "Chocholate_Donut.png", description: "Classic Italian dessert with coffee-soaked ladyfingers." },
  { id: 42, name: "Cheesecake", category: "Dessert", price: 239, rating: 4.7, image: "Chocholate_Donut.png", description: "Creamy New York style cheesecake with berry topping." },
  { id: 43, name: "Apple Pie", category: "Dessert", price: 219, rating: 4.6, image: "Chocholate_Donut.png", description: "Warm apple pie with cinnamon and flaky crust." },
  { id: 44, name: "Chocolate Cake", category: "Dessert", price: 279, rating: 4.9, image: "Chocholate_Donut.png", description: "Rich chocolate cake with fudge frosting." },
  { id: 45, name: "Fruit Tart", category: "Dessert", price: 249, rating: 4.5, image: "Chocholate_Donut.png", description: "Fresh seasonal fruits on custard tart with pastry crust." },
  { id: 46, name: "Four Cheese Pizza", category: "Pizza", price: 439, rating: 4.8, image: "Pizza.png", description: "Mozzarella, parmesan, gorgonzola, and ricotta blend." },
  { id: 47, name: "Pesto Chicken Pizza", category: "Pizza", price: 419, rating: 4.7, image: "Pizza.png", description: "Basil pesto sauce with grilled chicken and pine nuts." },
  { id: 48, name: "Breakfast Pizza", category: "Pizza", price: 379, rating: 4.4, image: "Pizza.png", description: "Eggs, bacon, sausage, and hash browns on pizza crust." },
  { id: 49, name: "Mediterranean Pizza", category: "Pizza", price: 399, rating: 4.6, image: "Pizza.png", description: "Olive oil base with feta, olives, and roasted vegetables." },
  { id: 50, name: "Truffle Pizza", category: "Pizza", price: 499, rating: 4.9, image: "Pizza.png", description: "Premium truffle oil with mushrooms and parmesan." },
  { id: 51, name: "Crispy Chicken Burger", category: "Burger", price: 339, rating: 4.5, image: "Crispy_Chicken_Burger.png", description: "Golden-fried chicken with fresh veggies and creamy mayo in a soft bun." },
  { id: 52, name: "Pink Hum Burger", category: "Burger", price: 359, rating: 4.6, image: "Pink_Burger.png", description: "A soft pink bun filled with a juicy patty, fresh veggies, and creamy sauce." },
  { id: 53, name: "Jalapeno Burger", category: "Burger", price: 309, rating: 4.4, image: "Burger_King.png", description: "Spicy jalapeno peppers with pepper jack cheese." },
  { id: 54, name: "Lamb Burger", category: "Burger", price: 389, rating: 4.7, image: "Burger_King.png", description: "Seasoned lamb patty with tzatziki sauce and feta." },
  { id: 55, name: "Ultimate Burger", category: "Burger", price: 429, rating: 4.8, image: "Burger_King.png", description: "Double patty with bacon, cheese, and all the fixings." },
  { id: 56, name: "Spicy Paneer Burger", category: "Burger", price: 349, rating: 4.7, image: "Burger_King.png", description: "Crispy paneer tikka patty with mint sauce and pickled onions." }
];

// Coupon rules configuration
const couponRules = {
  WELCOME20: { type: "percent", value: 20, maxDiscount: 200, minSubtotal: 0, message: "20% discount applied." },
  SAVE10: { type: "percent", value: 10, maxDiscount: 150, minSubtotal: 499, message: "10% discount applied." },
  FREESHIP: { type: "shipping", value: 0, minSubtotal: 299, message: "Free delivery applied." }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { products, couponRules };
}