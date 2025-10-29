import PostList from "@/components/PostList";
import { getAllDataPost } from "@/lib/api";

async function page() {
  const posts = await getAllDataPost();
  return (
    <>
      <div className="main-heading">
        <h2>Daftar Tulisa</h2>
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

export default page;
