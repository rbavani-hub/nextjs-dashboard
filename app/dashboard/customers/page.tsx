import type { Metadata } from 'next';
import { fetchCustomers } from '@/app/lib/data';

export const metadata: Metadata = {
  title: 'Customers',
};

export default async function CustomersPage() {
  const customers = await fetchCustomers();

  return (
    <main>
      <h1 className="mb-6 text-2xl font-semibold">Customers</h1>

      <div className="rounded-lg bg-gray-50 p-6">
        {customers.length === 0 ? (
          <p className="text-gray-500">No customers found.</p>
        ) : (
          <div className="space-y-4">
            {customers.map((customer) => (
              <div
                key={customer.id}
                className="rounded-lg bg-white p-4 shadow-sm"
              >
                <h2 className="font-semibold">{customer.name}</h2>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}