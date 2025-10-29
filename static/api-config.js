// Frontend API Configuration
// Use this in your JavaScript files

const API_CONFIG = {
  baseURL: 'https://gapotravels.onrender.com',
  endpoints: {
    beaches: '/api/beaches',
    nature: '/api/nature',
    food: '/api/food',
    shopping: '/api/shopping',
    nightlife: '/api/nightlife',
    historical: '/api/historical',
    map: '/api/map',
    login: '/api/login',
    signup: '/api/signup',
    profile: '/api/profile',
  }
};

// Fetch helper function
async function fetchAPI(endpoint, options = {}) {
  const url = API_CONFIG.baseURL + API_CONFIG.endpoints[endpoint];
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      }
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error calling ${endpoint}:`, error);
    throw error;
  }
}
