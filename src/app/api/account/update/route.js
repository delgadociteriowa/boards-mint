import connectDB from '@/config/database';
import User from '@/models/User';
import { authOptions } from '@/utils/authOptions';
import { getServerSession } from 'next-auth';

export async function PATCH(req) {
  await connectDB();

  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { firstName, lastName } = await req.json();

  const updated = await User.findByIdAndUpdate(
    session.user.id,
    {
      ...(firstName !== undefined && { firstName }),
      ...(lastName !== undefined && { lastName }),
    },
    { new: true },
  );

  return Response.json({
    firstName: updated.firstName,
    lastName: updated.lastName,
  });
}
