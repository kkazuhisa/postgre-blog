import { login } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow">
        <h1 className="mb-6 text-center text-xl font-bold">管理者ログイン</h1>

        {error && <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">メールアドレスまたはパスワードが正しくありません。</p>}

        <form action={login} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              メールアドレス
            </label>
            <input id="email" name="email" type="email" required className="mt-1 w-full rounded border px-3 py-2" />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium">
              パスワード
            </label>
            <input id="password" name="password" type="password" required className="mt-1 w-full rounded border px-3 py-2" />
          </div>

          <button type="submit" className="w-full rounded bg-black py-2 text-white hover:bg-gray-800">
            ログイン
          </button>
        </form>
      </div>
    </div>
  );
}
