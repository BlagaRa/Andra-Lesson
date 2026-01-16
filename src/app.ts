type User = {
  id: number;
  name: string;
  username: string;
  email: string;
};

type Post = {
  userId:number,
  id: number;
  title: string;
  body: string;
};

type UserWithPosts = {
  id: number;
  name: string;
  username: string;
  email: string;
  posts: Post[];


};
class ReportGenerator{
  async fetchData<T>(url:string){
    try {
      const data=await fetch(url);

      return data.json();
    } catch (error) {
      console.log(error);
    }
  }

  combineUserWithPosts(users:User[],posts:Post[]){
    const userWithPosts=users.map((user)=>{
      const postsForUser=posts.filter(post=>post.userId===user.id)
      return{
        id:user.id,
        name:user.name,
        username:user.username,
        email:user.email,

        posts:postsForUser
      }
    })
    return userWithPosts;
  }

  async main(){
    try {
      const users:User[]=await this.fetchData("https://jsonplaceholder.typicode.com/users");
      const posts:Post[]=await this.fetchData("https://jsonplaceholder.typicode.com/posts");
      
      const usersWithPosts:UserWithPosts[]=this.combineUserWithPosts(users,posts);
      console.log(usersWithPosts);

    } catch (error) {
      
    }
  }

}

const report=new ReportGenerator();

report.main();



// fetchData('https://jsonplaceholder.typicode.com/users').then((data) => {
//   console.log(data);
// });

// fetchData('https://jsonplaceholder.typicode.com/posts').then((data) => {
//   console.log(data);
// });





