import { getDataPost } from "@/lib/api";
import PostList from "@/components/PostList";

export default async function Home() {
  const posts = await getDataPost();
  return (
    <>
      <div className="main-heading">
        <h1>Selamat Datang di NextJS News</h1>
        <p className="subtitle">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deleniti
          iure repellendus eos inventore aperiam ad adipisci iusto commodi
          provident officia?
        </p>
      </div>
      <PostList posts={posts} />
    </>
  );
}
