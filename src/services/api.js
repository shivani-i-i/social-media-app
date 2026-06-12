const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function requestWithMeta(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return { data: null, total: 0 };
  }

  const data = await response.json();
  const total = Number(response.headers.get('X-Total-Count') || 0);
  return { data, total };
}

export async function getTweets() {
  return request('/tweets');
}

export async function getTweetsPage(page = 1, limit = 5) {
  const { data, total } = await requestWithMeta(`/tweets?_page=${page}&_limit=${limit}`);
  return {
    tweets: data || [],
    total,
  };
}

export async function createTweet(tweet) {
  return request('/tweets', {
    method: 'POST',
    body: JSON.stringify(tweet),
  });
}

export async function patchTweet(tweetId, updates) {
  return request(`/tweets/${tweetId}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

export async function deleteTweet(tweetId) {
  return request(`/tweets/${tweetId}`, {
    method: 'DELETE',
  });
}

export async function getProfile() {
  const data = await request('/profile');
  return Array.isArray(data) ? data[0] : data;
}