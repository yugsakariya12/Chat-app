"use client";

import { useState, useEffect } from "react";
import {
  useCreateChatClient,
  Chat,
  Channel,
  ChannelHeader,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";

import "stream-chat-react/dist/css/v2/index.css";

const ChatForums = ({ clerkUser, slug }) => {
  const apiKey = "uy488phdgybw";
  const userId = clerkUser.id;
  const userName = clerkUser.name;
  const userToken = clerkUser.token;

  const user = {
    id: userId,
    name: userName,
    image: `https://getstream.io/random_png/?name=${userName}`,
  };

  const [channel, setChannel] = useState(null);

  const client = useCreateChatClient({
    apiKey,
    tokenOrProvider: userToken,
    userData: user,
  });

 useEffect(() => {
  if (!client) return;

  const initChannel = async () => {
    try {
      const channel = client.channel("messaging", slug, {
        image: "https://getstream.io/random_png/?name=react",
        name: slug.toUpperCase() + " Discussion",
        members: [userId],
      });

      await channel.watch(); 

      setChannel(channel);
    } catch (error) {
      console.error("Error setting up channel:", error);
    }
  };

  initChannel();
}, [client]);


  if (!client || !channel)
    return <div>Setting up Stream Chat client & channel...</div>;

  return (
    <Chat client={client}>
      <Channel channel={channel}>
        <Window>
          <ChannelHeader />
          <MessageList />
          <MessageInput />
        </Window>
        <Thread />
      </Channel>
    </Chat>
  );
};

export default ChatForums;
