/* =========================================================================
   KRIDHA FOOD SERVICE — DAY-WISE MENU DATA
   =========================================================================
   HOW TO UPDATE THE MENU (no coding knowledge needed):
   1. Find the day you want to change below (MONDAY, TUESDAY, etc).
   2. Edit the text inside the quotes " " for breakfast, dinner, or special.
   3. Add a new item by copying a line and changing the text.
   4. Remove an item by deleting its whole line.
   5. Save this file and re-upload it — the website updates automatically.
      You do NOT need to touch index.html or the styling at all.
   ========================================================================= */

const KRIDHA_MENU = {

  MONDAY: {
    breakfast: ["Aloo Paratha", "Curd", "Pickle", "Chai"],
    dinner: ["Roti", "Dal Tadka", "Rice", "Salad", "Pickle"],
    special: "Sattu Paratha Special"
  },

  TUESDAY: {
    breakfast: ["Puri", "Chola", "Halwa"],
    dinner: ["Roti", "Paneer", "Rice", "Raita", "Salad"],
    special: "Paneer Tuesday"
  },

  WEDNESDAY: {
    breakfast: ["Sattu Paratha", "Curd", "Pickle", "Chai"],
    dinner: ["Roti", "Chana", "Rice", "Kheer", "Salad"],
    special: "Kheer Wednesday"
  },

  THURSDAY: {
    breakfast: ["Aloo Paratha", "Chai", "Pickle"],
    dinner: ["Roti", "Dal Makhni", "Fried Rice", "Raita"],
    special: "Dal Makhni Thali"
  },

  FRIDAY: {
    breakfast: ["Puri", "Chola", "Curd"],
    dinner: ["Roti", "Dal Tadka", "Rice", "Paneer", "Salad"],
    special: "Friday Feast Thali"
  },

  SATURDAY: {
    breakfast: ["Sattu Paratha", "Pickle", "Chai"],
    dinner: ["Roti", "Chana", "Fried Rice", "Raita", "Salad"],
    special: "Weekend Special Thali"
  },

  SUNDAY: {
    breakfast: ["Aloo Paratha", "Curd", "Halwa", "Chai"],
    dinner: ["Roti", "Paneer", "Dal Makhni", "Rice", "Kheer", "Salad"],
    special: "Sunday Grand Thali"
  }

};

/* Full always-available menu list shown in the general menu section.
   Add or remove items the same way as above. */
const KRIDHA_GENERAL_MENU = [
  "Roti", "Dal Tadka", "Rice", "Salad", "Aloo Paratha", "Sattu Paratha",
  "Chola", "Puri", "Kheer", "Raita", "Fried Rice", "Paneer",
  "Chana", "Dal Makhni", "Pickle"
];
