'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import fs from 'fs';
import path from 'path';

export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // Read users from db.json
  const dbPath = path.join(process.cwd(), 'db.json');
  const dbData = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  const user = dbData.users.find((u: any) => u.email === email && u.password === password);

  if (!user) {
    return { error: 'Email ou mot de passe incorrect' };
  }

  const cookieStore = await cookies();
  cookieStore.set(
    'session',
    JSON.stringify({
      email: user.email,
      name: user.name,
      role: 'admin',
    }),
    {
      httpOnly: true,
      secure: false,
      maxAge: 3600,
      path: '/',
    }
  );

  redirect('/dashboard');
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  redirect('/login');
}
