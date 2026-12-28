export function getProduct(productId){
  let matchingProduct;

  products.forEach((product) =>{
    if(product.id === productId){
      matchingProduct = product;
    }
  });
  return matchingProduct;
}

export const products = [
  {
    id: '00001',
    image: 'images/shoe1.jpg',
    name: 'Men Pams',
    price: 15000,
  },
  {
    id: '00002',
    image: 'images/shoe2.jpg',
    name: 'Men Pams',
    price: 15000,
  },
  {
    id: '00003',
    image: 'images/shoe3.jpg',
    name: 'Green Pam',
    price: 15000,
  },
  {
    id: '00004',
    image: 'images/shoe4.jpg',
    name: 'Green Slippers',
    price: 15000
  }, {
    id: '00005',
    image: 'images/shoe5.jpg',
    name: 'Men Pams',
    price: 15000,
  },
  {
    id: '00006',
    image: 'images/shoe6.jpg',
    name: 'Ladies Pams',
    price: 15000,
  },
  {
    id: '00007',
    image: 'images/shoe7.jpg',
    name: 'Swed Pam',
    price: 15000,
  },
  {
    id: '00008',
    image: 'images/shoe8.jpg',
    name: 'Black Pams',
    price: 15000
  }, {
    id: '00009',
    image: 'images/shoe9.jpg',
    name: 'Men Pams',
    price: 15000,
  },
  {
    id: '00010',
    image: 'images/shoe10.jpg',
    name: 'Men Pams',
    price: 15000,
  },
  {
    id: '00011',
    image: 'images/shoe11.jpg',
    name: 'Men Shoe',
    price: 15000,
  },
  {
    id: '00012',
    image: 'images/shoe12.jpg',
    name: 'Skin Loafers',
    price: 15000
  }
]
