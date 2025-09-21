import { test, expect, request, APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('Jsonplaceholder API tests', () => {
  let api: APIRequestContext;

  test.beforeAll(async () => {
    api = await request.newContext({ baseURL: BASE_URL });
  });

  test.afterAll(async () => {
    await api.dispose();
  });

  test('GET /posts', async () => {
    const response = await api.get('/posts');
    expect(response.ok()).toBeTruthy();

    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('id');
  });

  test('GET /posts/1', async () => {
    const response = await api.get('/posts/1');
    expect(response.ok()).toBeTruthy();

    const post = await response.json();
    expect(post).toHaveProperty('id', 1);
    expect(post).toHaveProperty('title');
    expect(post).toHaveProperty('body');
  });

  test('GET /posts/1/comments', async () => {
    const response = await api.get('/posts/1/comments');
    expect(response.ok()).toBeTruthy();

    const comments = await response.json();
    expect(Array.isArray(comments)).toBeTruthy();
    expect(comments.length).toBeGreaterThan(0);

    for (const comment of comments) {
      expect(comment.postId).toBe(1);
    }
  });

  test('GET /comments?postId=1', async () => {
    const response = await api.get('/comments', { params: { postId: '1' } });
    expect(response.ok()).toBeTruthy();

    const comments = await response.json();
    expect(Array.isArray(comments)).toBeTruthy();
    for (const comment of comments) {
      expect(comment.postId).toBe(1);
    }
  });

  test('POST /posts', async () => {
    const newPost = { title: 'New', body: 'something', userId: 1 };

    const response = await api.post('/posts', { data: newPost });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);

    const createdPost = await response.json();
    expect(createdPost).toMatchObject(newPost);
    expect(createdPost).toHaveProperty('id');
    expect(createdPost).toHaveProperty('userId');
    expect(typeof createdPost.title).toBe('string');
    expect(createdPost.title).toEqual('New');
    expect(typeof createdPost.body).toBe('string');
    expect(createdPost.body).toEqual('something');
  });

  // PUT /posts/1
  test('PUT /posts/1', async () => {
    const updatedPost = {
      id: 1,
      title: 'Updated',
      body: 'New body',
      userId: 1,
    };

    const response = await api.put('/posts/1', { data: updatedPost });
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(json).toMatchObject(updatedPost);
    expect(json).toHaveProperty('id');
    expect(json).toHaveProperty('userId', 1);
    expect(typeof json.title).toBe('string');
    expect(json.title).toEqual('Updated');
    expect(typeof json.body).toBe('string');
    expect(json.body).toEqual('New body');
  });

  test('PATCH /posts/1', async () => {
    const partUpdate = { title: 'Only new title' };

    const response = await api.patch('/posts/1', { data: partUpdate });
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(json).toMatchObject(partUpdate);
    expect(json).toHaveProperty('id');
    expect(json).toHaveProperty('userId');
    expect(typeof json.body).toBe('string');
    expect(json.title).toEqual('Only new title');
    expect(typeof json.body).toBe('string');
  });

  test('DELETE /posts/1', async () => {
    const response = await api.delete('/posts/1');
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(json).toEqual({});
    expect(Object.keys(json)).toHaveLength(0);
    expect(json).not.toHaveProperty('id');
    expect(json).not.toHaveProperty('userId');
    expect(json).not.toHaveProperty('title');
    expect(json).not.toHaveProperty('body');
  });
});
