  import { clerkClient } from "@clerk/nextjs/dist/types/server";
import { StreamChat } from "stream-chat";

const api_key = "uy488phdgybw";
const api_secret = "gayv5hq2qxefdfgbq695u63zcymanfg9q6ky6mud3ek4kha73gft5un27asexrxt";
const user_id = "user_2yXlBmomHeeCJG4q0imJv9j8XoL";

export async function POST(request) {
  const serverClient = StreamChat.getInstance(api_key, api_secret);

  const user =await request.json()
  
  // Create User Token
  const token = serverClient.createToken(user.data.id)
  console.log("created",token)
  const client=await clerkClient()
  await client.users.updateUserMetadata(user.data.id,{
    publicMetadata:{
        token:token
    },
  })
  
  const slugs=["javascript","react"]
  slugs.forEach(async (item)=>{
    const channel=serverClient.channel('messaging',item,{
         image: 'https://getstream.io/random_png/?name=react',
        name: item.toUpperCase()+" Discussion",
        created_by_id
:user.data.id    })

await channel.create()
channel.addMembers([user.data.id])

  })

  return Response.json({ message: 'Hello World' });
}
