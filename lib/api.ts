import { Post } from "@/types/post";

export async function getAllDataPost(): Promise<Post[]> {
  const result = await fetch("https://jsonplaceholder.typicode.com/posts");
  const allPost = await result.json();
  return allPost;
}

export async function getDataPost(): Promise<Post[]> {
  const result = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );
  const posts = await result.json();
  return posts;
}

export async function getDataDetailPost(id: number): Promise<Post> {
  const result = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  const detailPost = await result.json();
  return detailPost;
}
