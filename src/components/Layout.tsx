import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-white shadow-md">
        <div className="p-4 text-2xl font-bold">JPM-OS</div>
        <nav className="mt-4">
          <ul>
            <li className="px-4 py-2 hover:bg-gray-200">Customers</li>
            <li className="px-4 py-2 hover:bg-gray-200">Pawn</li>
            <li className="px-4 py-2 hover:bg-gray-200">Inventory</li>
            <li className="px-4 py-2 hover:bg-gray-200">Schemes</li>
            <li className="px-4 py-2 hover:bg-gray-200">Billing</li>
          </ul>
        </nav>
      </div>
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
};

export default Layout;
