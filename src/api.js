/**
 * Data restoran diambil dari RESTful API:
 *  https://restaurant-api.dicoding.dev/
 *
 * Silakan baca dokumentasi untuk mengetahui-
 * cara penggunaannya.
 */

async function getRestaurants() {
  // TODO 1
  const response = await fetch('https://restaurant-api.dicoding.dev/list'); //ReadableStream
  const responseJson = await response.json();
  console.log(responseJson);
  return responseJson.restaurants;
}

async function getRestaurant(id) {
  // TODO 2
  const response = await fetch('https://restaurant-api.dicoding.dev/detail/${id}');
  const responseJson = await response.json();
  return responseJson.restaurant;
}

async function postRestaurantReview(id, name, review) {
  // TODO 3
}

export { getRestaurant, getRestaurants, postRestaurantReview };
