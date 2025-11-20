// app/transaction/create/page.jsx
import CreateForm from './CreateForm';

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Create Transaction</h1>
            <p className="mt-1 text-sm text-gray-600">
              Add a new transaction to your account.
            </p>
          </div>
          {/* optional breadcrumb/button area — keep consistent with your header */}
        </div>

        <section className="bg-white shadow-sm rounded-lg p-6">
          <CreateForm />
        </section>
      </div>
    </main>
  );
}
