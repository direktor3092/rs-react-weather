export interface FixtureProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const TRANSPARENT_IMG =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export const mockBackpack: FixtureProduct = {
  id: 1,
  title: 'Fjallraven Backpack',
  price: 109.95,
  description: 'Your perfect pack',
  category: "men's clothing",
  image: TRANSPARENT_IMG,
};

export const mockShirt: FixtureProduct = {
  id: 2,
  title: 'Mens Casual T-Shirt',
  price: 22.3,
  description: 'Slim-fitting',
  category: "men's clothing",
  image: TRANSPARENT_IMG,
};

export const PRODUCTS_ROUTE = /fakestoreapi\.com\/products/u;
