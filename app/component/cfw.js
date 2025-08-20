'use client';

import { useUser } from '@clerk/nextjs';
import ChatForums from './ChatForums';

export default function cfw({ slug }) {
  const { user } = useUser();

  if (!user || !user.publicMetadata.token) {
    return <div>Loading user...</div>;
  }

  return (
    <ChatForums
      slug={slug}
      clerkUser={{
        id: user.id,
        name: user.firstName,
        token: user.publicMetadata.token,
      }}
    />
  );
}
