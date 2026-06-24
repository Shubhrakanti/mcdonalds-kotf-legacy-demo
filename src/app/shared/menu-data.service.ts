import { Injectable } from '@angular/core';

// LEGACY: Hardcoded menu data with no API abstraction layer.
// All menu items are defined inline as a plain JS array.
// No pagination, no caching, no error handling.
// Image URLs are from McDonald's official CDN (s7d1.scene7.com) — placeholder/demo usage only.

@Injectable({
  providedIn: 'root'
})
export class MenuDataService {

  // placeholder demo image URLs — McDonald's official CDN, for demo purposes only
  private menuItems: any[] = [
    // === BURGERS ===
    {
      id: 1,
      name: 'Big Mac',
      price: 5.99,
      calories: 550,
      category: 'Burgers',
      description: 'Two all-beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_0005-999_BigMac_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular'],
      ingredients: ['Beef Patty', 'Special Sauce', 'Lettuce', 'American Cheese', 'Pickles', 'Onions', 'Sesame Seed Bun']
    },
    {
      id: 2,
      name: 'Quarter Pounder with Cheese',
      price: 6.49,
      calories: 520,
      category: 'Burgers',
      description: 'A quarter pound of 100% fresh beef with two slices of melty American cheese.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202201_0007-005_QuarterPounderwithCheese_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular', 'Double'],
      ingredients: ['Beef Patty', 'American Cheese', 'Onions', 'Pickles', 'Ketchup', 'Mustard', 'Sesame Seed Bun']
    },
    {
      id: 3,
      name: 'McDouble',
      price: 3.49,
      calories: 400,
      category: 'Burgers',
      description: 'Two 100% beef patties seasoned with a pinch of salt and pepper.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_0592-999_McDouble_Alt_Protein_1564x1564?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular'],
      ingredients: ['Beef Patty', 'American Cheese', 'Onions', 'Pickles', 'Ketchup', 'Mustard', 'Regular Bun']
    },
    {
      id: 4,
      name: 'Cheeseburger',
      price: 2.49,
      calories: 300,
      category: 'Burgers',
      description: 'A classic McDonald\'s cheeseburger with pickles, onions, ketchup and mustard.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_0003-999_CheeseburgerAlt_Protein_1564x1564?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular'],
      ingredients: ['Beef Patty', 'American Cheese', 'Onions', 'Pickles', 'Ketchup', 'Mustard', 'Regular Bun']
    },

    // === CHICKEN & FISH ===
    {
      id: 5,
      name: 'McNuggets (10 pc)',
      price: 5.49,
      calories: 420,
      category: 'Chicken & Fish',
      description: 'Tender, juicy Chicken McNuggets made with white meat.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202006_0483_4McNuggets_Stacked_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['6 pc', '10 pc', '20 pc'],
      ingredients: ['Chicken Nuggets', 'BBQ Sauce', 'Sweet & Sour Sauce', 'Honey Mustard', 'Ranch']
    },
    {
      id: 6,
      name: 'Filet-O-Fish',
      price: 4.79,
      calories: 390,
      category: 'Chicken & Fish',
      description: 'Dive into our wild-caught fish filet with tartar sauce and American cheese.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202503_5926-999_Filet-O-Fish_HalfSlice_Protein_1564x1564?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular'],
      ingredients: ['Fish Filet', 'Tartar Sauce', 'American Cheese', 'Steamed Bun']
    },
    {
      id: 7,
      name: 'McChicken',
      price: 3.29,
      calories: 400,
      category: 'Chicken & Fish',
      description: 'A crispy chicken patty with shredded lettuce and just the right amount of mayonnaise.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_4314-999_McChicken_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular'],
      ingredients: ['Chicken Patty', 'Lettuce', 'Mayonnaise', 'Regular Bun']
    },
    {
      id: 8,
      name: 'Spicy Crispy Chicken Sandwich',
      price: 5.99,
      calories: 530,
      category: 'Chicken & Fish',
      description: 'Southern style fried chicken on a toasted potato roll with crinkle cut pickles.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202012_0116_SpicyCrispyChicken_PotatoBun_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular'],
      ingredients: ['Spicy Chicken Patty', 'Pickles', 'Butter', 'Potato Roll']
    },

    // === FRIES & SIDES ===
    {
      id: 9,
      name: 'World Famous Fries',
      price: 3.29,
      calories: 320,
      category: 'Fries & Sides',
      description: 'Our iconic, world-famous fries are golden, crispy, and irresistible.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202408_6050_SmallFrenchFries_Standing_1564x1564?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Small', 'Medium', 'Large'],
      ingredients: ['Fries', 'Salt', 'Ketchup']
    },
    {
      id: 10,
      name: 'Mozzarella Sticks',
      price: 3.99,
      calories: 420,
      category: 'Fries & Sides',
      description: 'Stretchy, melty mozzarella cheese coated in a crispy breading.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202503_0026-999_MozzStix-3pc_1564x1564?wid=500&hei=500&dpr=off',
      customizable: false,
      sizes: ['3 pc', '6 pc'],
      ingredients: ['Mozzarella', 'Marinara Sauce']
    },
    {
      id: 11,
      name: 'Apple Slices',
      price: 1.49,
      calories: 15,
      category: 'Fries & Sides',
      description: 'Wholesome, juicy apple slices. A great snack for any age.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_2794_AppleSlices_NoBag_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: false,
      sizes: [],
      ingredients: ['Apple Slices']
    },

    // === DESSERTS ===
    {
      id: 12,
      name: 'McFlurry with OREO Cookies',
      price: 4.39,
      calories: 510,
      category: 'Desserts',
      description: 'Creamy vanilla soft serve with OREO cookie pieces blended in.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_3832_OREOMcFlurry_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular', 'Snack Size'],
      ingredients: ['Vanilla Soft Serve', 'OREO Cookie Pieces']
    },
    {
      id: 13,
      name: 'McFlurry with M&M Candies',
      price: 4.39,
      calories: 640,
      category: 'Desserts',
      description: 'Creamy vanilla soft serve with M&M chocolate candy pieces.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202505_3830_MandMMcFlurry_1564x1564?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Regular', 'Snack Size'],
      ingredients: ['Vanilla Soft Serve', 'M&M Candy Pieces']
    },
    {
      id: 14,
      name: 'Hot Fudge Sundae',
      price: 2.99,
      calories: 330,
      category: 'Desserts',
      description: 'Creamy vanilla soft serve topped with rich hot fudge.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_201907_0337_HotFudgeSundae_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: false,
      sizes: [],
      ingredients: ['Vanilla Soft Serve', 'Hot Fudge']
    },
    {
      id: 15,
      name: 'Baked Apple Pie',
      price: 1.89,
      calories: 230,
      category: 'Desserts',
      description: 'A classic McDonald\'s dessert — crispy crust filled with warm apples.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202004_0706_BakedApplePie_Broken_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: false,
      sizes: [],
      ingredients: ['Apple Filling', 'Pastry Crust']
    },

    // === DRINKS ===
    {
      id: 16,
      name: 'Coca-Cola',
      price: 1.99,
      calories: 210,
      category: 'Drinks',
      description: 'Ice-cold Coca-Cola — the refreshing taste you know and love.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202201_4603-005_MediumCoke_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Small', 'Medium', 'Large'],
      ingredients: ['Coca-Cola', 'Ice']
    },
    {
      id: 17,
      name: 'Sprite',
      price: 1.99,
      calories: 200,
      category: 'Drinks',
      description: 'Crisp, refreshing Sprite with a lemon-lime taste.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202201_4661-005_MediumSprite_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Small', 'Medium', 'Large'],
      ingredients: ['Sprite', 'Ice']
    },
    {
      id: 18,
      name: 'Sweet Tea',
      price: 1.49,
      calories: 160,
      category: 'Drinks',
      description: 'Refreshing sweet iced tea, perfectly balanced.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202201_4688-005_MediumSweetTea_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Small', 'Medium', 'Large'],
      ingredients: ['Tea', 'Sugar', 'Ice']
    },
    {
      id: 19,
      name: 'McCafe Coffee',
      price: 1.69,
      calories: 0,
      category: 'Drinks',
      description: 'A premium roast brewed fresh every 30 minutes.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202601_1212_MediumIcedCoffee_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: ['Small', 'Medium', 'Large'],
      ingredients: ['Coffee', 'Cream', 'Sugar']
    },

    // === HAPPY MEAL ===
    {
      id: 20,
      name: 'Happy Meal - Hamburger',
      price: 4.99,
      calories: 475,
      category: 'Happy Meal',
      description: 'A kid-sized hamburger, small fries, apple slices, and a drink.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202307_6975_HamburgerHappyMeal_AppleSlices_WhiteMilkJug_Left_1564x1564-1?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: [],
      ingredients: ['Hamburger', 'Small Fries', 'Apple Slices', 'Kids Drink', 'Toy']
    },
    {
      id: 21,
      name: 'Happy Meal - McNuggets (4 pc)',
      price: 5.29,
      calories: 395,
      category: 'Happy Meal',
      description: '4 piece Chicken McNuggets, small fries, apple slices, and a drink.',
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202103_7002_4McNuggetsHappyMeal_AppleSlices_WhiteMilkJug_Left_Proteinv2_1564x1564?wid=500&hei=500&dpr=off',
      customizable: true,
      sizes: [],
      ingredients: ['Chicken McNuggets (4 pc)', 'Small Fries', 'Apple Slices', 'Kids Drink', 'Toy']
    }
  ];

  constructor() {
    console.log('MenuDataService: loaded ' + this.menuItems.length + ' items from hardcoded array');
  }

  // LEGACY: Returns the raw mutable array — no copy, no immutability
  getAllItems(): any[] {
    return this.menuItems;
  }

  getItemById(id: any): any {
    // LEGACY: using loose equality and any types
    return this.menuItems.find(item => item.id == id);
  }

  getCategories(): string[] {
    // LEGACY: no caching of categories, computed every call
    var cats = [];
    for (var i = 0; i < this.menuItems.length; i++) {
      if (cats.indexOf(this.menuItems[i].category) === -1) {
        cats.push(this.menuItems[i].category);
      }
    }
    return cats;
  }

  getItemsByCategory(category: any): any[] {
    var result = [];
    for (var i = 0; i < this.menuItems.length; i++) {
      if (this.menuItems[i].category == category) {
        result.push(this.menuItems[i]);
      }
    }
    return result;
  }

  searchItems(query: any): any[] {
    if (!query || query == '') return this.menuItems;
    var lowerQuery = query.toLowerCase();
    var result = [];
    for (var i = 0; i < this.menuItems.length; i++) {
      if (this.menuItems[i].name.toLowerCase().indexOf(lowerQuery) !== -1 ||
          this.menuItems[i].description.toLowerCase().indexOf(lowerQuery) !== -1) {
        result.push(this.menuItems[i]);
      }
    }
    return result;
  }
}
