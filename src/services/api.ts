/**
 * API Service for Dog CEO API
 * Handles all network requests to fetch dog breeds and images
 */

const BASE_URL = 'https://dog.ceo/api';

// Response types
export interface BreedsResponse {
  message: string[];
  status: string;
}

export interface BreedImageResponse {
  message: string;
  status: string;
}

/**
 * Fetches all dog breeds from the API
 * @returns Promise with array of breed names
 */
export const getAllBreeds = async (): Promise<string[]> => {
  const response = await fetch(`${BASE_URL}/breeds/list`);

  if (!response.ok) {
    throw new Error(`Failed to fetch breeds: ${response.status}`);
  }

  const data: BreedsResponse = await response.json();

  if (data.status !== 'success') {
    throw new Error('API returned unsuccessful status');
  }

  return data.message;
};

/**
 * Fetches a random image for a specific breed
 * @param breed - The breed name to fetch an image for
 * @returns Promise with the image URL
 */
export const getBreedImage = async (breed: string): Promise<string> => {
  const response = await fetch(`${BASE_URL}/breed/${breed}/images/random`);

  if (!response.ok) {
    throw new Error(`Failed to fetch breed image: ${response.status}`);
  }

  const data: BreedImageResponse = await response.json();

  if (data.status !== 'success') {
    throw new Error('API returned unsuccessful status');
  }

  return data.message;
};
