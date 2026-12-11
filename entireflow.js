
import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = 'https://fakestoreapi.com';

const USER = {
  username: 'johnd',
  password: 'm38rmF$',
};

export const options = {
  vus: 1,
  iterations: 1,
};

export default function () {

  // 1. LOGIN
  console.log('========== LOGIN ==========');
  console.log(`Incercam sa logam userul: ${USER.username}`);

  const loginResponse = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify(USER),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  const loginOk = check(loginResponse, {
    'Login status 201': (r) => r.status === 201,
    'Token primit': (r) => !!r.json('token'),
  });

  if (!loginOk) {
    console.error(`LOGIN FAILED! Status: ${loginResponse.status}`);
    return;
  }

  console.log(`Login realizat cu succes pentru ${USER.username}!`);
  console.log(`Login status: ${loginResponse.status}`);

  // 2. EXTRAGEM TOKENUL
  const token = loginResponse.json('token');

  console.log('Am primit tokenul de autentificare!');
  console.log(`Token: ${token}`);

  const params = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  };

  console.log('Token pregatit pentru urmatoarele request-uri.');

  // 3. ADD PRODUCT
  console.log('========== ADD PRODUCT ==========');
  console.log('Incercam sa adaugam un produs nou...');

  const newProduct = {
    title: 'Test Product',
    price: 99.99,
    description: 'Product created using k6',
    image: 'https://i.pravatar.cc',
    category: 'electronics',
  };

  console.log(`Titlu produs: ${newProduct.title}`);
  console.log(`Pret produs: ${newProduct.price}`);

  const addResponse = http.post(
    `${BASE_URL}/products`,
    JSON.stringify(newProduct),
    params
  );

  const addOk = check(addResponse, {
    'Add product status 201': (r) => r.status === 201,
    'Product ID received': (r) => !!r.json('id'),
  });

  if (!addOk) {
    console.error(`ADD PRODUCT FAILED! Status: ${addResponse.status}`);
    return;
  }

  const productId = addResponse.json('id');

  console.log('Produs adaugat cu succes!');
  console.log(`Add product status: ${addResponse.status}`);
  console.log('Am primit ID-ul produsului!');
  console.log(`Product ID: ${productId}`);
  console.log(`Product title: ${addResponse.json('title')}`);

  // 4. UPDATE PRODUCT
  console.log('========== UPDATE PRODUCT ==========');
  console.log(`Incercam sa actualizam produsul cu ID-ul: ${productId}`);

  const updatedProduct = {
    title: 'Updated Test Product',
    price: 149.99,
    description: 'Product updated using k6',
    image: 'https://i.pravatar.cc',
    category: 'electronics',
  };

  console.log(`Noul titlu: ${updatedProduct.title}`);
  console.log(`Noul pret: ${updatedProduct.price}`);

  const updateResponse = http.put(
    `${BASE_URL}/products/${productId}`,
    JSON.stringify(updatedProduct),
    params
  );

  const updateOk = check(updateResponse, {
    'Update product status 200': (r) => r.status === 200,
    'Product title updated': (r) =>
      r.json('title') === 'Updated Test Product',
    'Product price updated': (r) =>
      Number(r.json('price')) === 149.99,
  });

  if (!updateOk) {
    console.error(`UPDATE FAILED! Status: ${updateResponse.status}`);
    return;
  }

  console.log('Produs actualizat cu succes!');
  console.log(`Update status: ${updateResponse.status}`);
  console.log(`New title: ${updateResponse.json('title')}`);
  console.log(`New price: ${updateResponse.json('price')}`);

  // 5. GET UPDATED PRODUCT
  console.log('========== GET PRODUCT ==========');
  console.log(`Incercam sa obtinem produsul cu ID-ul: ${productId}`);

  const getResponse = http.get(
    `${BASE_URL}/products/${productId}`,
    params
  );

  console.log(`GET Status: ${getResponse.status}`);
  console.log(`ID solicitat: ${productId}`);
  console.log('Raspuns GET:');
  console.log(JSON.stringify(getResponse.json(), null, 2));

  check(getResponse, {
    'GET product status 200': (r) => r.status === 200,
  });

  if (Number(getResponse.json('id')) === Number(productId)) {
    console.log('GET ID verificat cu succes!');
  } else {
    console.error('GET ID diferit! Produsul nu a fost persistat.');
  }

  console.log('========== TEST COMPLETED ==========');
  console.log('Executia testului s-a incheiat!');
}
