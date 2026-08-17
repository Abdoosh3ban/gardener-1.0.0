import type { ReactNode } from 'react';

interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => ReactNode;
}

interface TableProps<T extends { id: string }> {
  columns: Column<T>[];
  data: T[];
}

export function Table<T extends { id: string }>({ columns, data }: TableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-border text-left text-sm">
        <thead className="bg-background">
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)} scope="col" className="px-4 py-3 font-semibold text-muted">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-white">
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={String(column.key)} className="px-4 py-4 text-text">
                  {column.render ? column.render(row) : String(row[column.key as keyof T])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
